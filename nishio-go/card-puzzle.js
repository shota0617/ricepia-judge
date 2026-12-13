// アルバムで手に入れた絵を並べる。移動・来訪・お店のポイントには触れない。
(() => {
  'use strict';
  const marks = { nishio:'抹茶', okazaki:'お城', anjo:'梨', hekinan:'人参',
    gamagori:'深海魚', takahama:'鬼瓦', kota:'筆柿' };
  const key = city => 'nsg_puzzle_v1:' + city;
  const memory = new Map();
  let temporary = false;
  window.addEventListener('storage',e=>{
    if (e.key === null) memory.clear();
    else for (const city of memory.keys()) if (e.key === key(city) && e.newValue === null) memory.delete(city);
  });
  function records(city) {
    const done = memory.get(city) || new Set();
    try {
      const data = JSON.parse(window.localStorage.getItem(key(city)) || '[]');
      if (Array.isArray(data)) for (const f of data) if (typeof f === 'string') done.add(f);
    } catch { temporary = true; }
    memory.set(city,done);
    return done;
  }
  function award(city,file) {
    const done = records(city);
    done.add(file);
    try { window.localStorage.setItem(key(city),JSON.stringify([...done])); temporary = false; }
    catch { temporary = true; }
  }
  function reset(city) {
    memory.delete(city);
    try { window.localStorage.removeItem(key(city)); } catch { temporary = true; }
  }
  function shuffle(n) {
    // ひとつの輪に混ぜる。最初から正しい場所にあるピースはない。
    const pieces = Array.from({length:n*n},(_,i)=>i);
    for(let i=pieces.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*i);
      [pieces[i],pieces[j]] = [pieces[j],pieces[i]];
    }
    return pieces;
  }
  function play(panel,city,card) {
    panel.innerHTML = `<div class="trip-bar"><button data-puzzle-back>‹ もどる</button>
      <strong>絵パズル</strong><button class="gd-close">迷路へ</button></div>
      <div class="puz"><div class="puz-controls">
        <div class="puz-seal"></div><h2></h2>
        <div class="puz-tools"><button data-size="2" aria-pressed="true">4ピース</button>
        <button data-size="3" aria-pressed="false">9ピース</button>
        <button data-hint aria-pressed="false">ヒント</button></div>
        <p role="status"></p>
      </div><div class="puz-board" role="group" aria-label="絵を並べる"></div></div>`;
    const find = sel => panel.querySelector(sel);
    const board = find('.puz-board'), msg = find('[role=status]'), hint = find('[data-hint]');
    const seal = find('.puz-seal');
    let firstWin;
    const stamp = () => {
      const done = records(city);
      seal.textContent = marks[city]+'の印　'+done.size+'枚完成'+(done.has(card.file) ? '　✓ 獲得済み' : '');
    };
    stamp();
    find('h2').textContent = card.name;
    find('[data-puzzle-back]').focus({preventScroll:true});
    let n = 2, pieces, selected, solved, help, moves;
    const image = new Image();
    const sizes = [...panel.querySelectorAll('[data-size]')];
    function paint() {
      board.classList.toggle('finished',solved);
      for (const [i,b] of [...board.children].entries()) {
        const piece = pieces[i];
        b.dataset.piece = piece;
        b.style.backgroundPosition = (piece%n)*100/(n-1)+'% '+Math.floor(piece/n)*100/(n-1)+'%';
        b.setAttribute('aria-pressed',String(i===selected));
        b.setAttribute('aria-label', (Math.floor(i/n)+1)+'行'+(i%n+1)+'列、絵の'+(piece+1)+'番');
        b.textContent = help && !solved ? piece+1 : '';
        b.disabled = solved;
      }
      hint.setAttribute('aria-pressed',String(help && !solved));
      hint.disabled = solved;
      const correct = pieces.filter((piece,i)=>piece===i).length;
      msg.textContent = solved ? (firstWin ? `完成！ ${moves}手で ${marks[city]}の印をゲット。` : `もう一度完成！ 今回は${moves}手。`) + (temporary ? ' 記録はこの画面だけです。' : '')
        : selected !== -1 ? '入れ替えるもう1枚を選ぼう。同じ絵で解除。'
        : help ? '左上から右へ、番号順に並べよう。'
        : `2枚を選んで入れ替えよう　${correct} / ${pieces.length}`;
    }
    function start(size) {
      n = size; pieces = shuffle(n); selected = -1; solved = help = false; moves = 0;
      sizes.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.size===n)));
      board.replaceChildren();
      board.style.setProperty('--n',n);
      pieces.forEach((_,i)=>{
        const b = document.createElement('button');
        b.type = 'button';
        b.style.backgroundImage = 'url("' + image.src + '")';
        b.onclick = () => {
          if (solved) return;
          if (selected === -1) selected = i;
          else {
            if (selected !== i) {
              [pieces[selected],pieces[i]] = [pieces[i],pieces[selected]];
              moves++;
            }
            selected = -1;
            solved = pieces.every((piece,j)=>piece===j);
            if (solved) {
              firstWin = !records(city).has(card.file);
              award(city,card.file); stamp();
              sizes.forEach(btn=>{ if(+btn.dataset.size===n) btn.textContent = 'もう一度'; });
              sizes.find(btn=>+btn.dataset.size===n).focus({preventScroll:true});
            }
          }
          paint();
        };
        board.appendChild(b);
      });
      sizes.forEach(btn=>{ btn.textContent = (+btn.dataset.size)**2+'ピース'; });
      paint();
    }
    hint.onclick = () => { help = !help; paint(); };
    for (const b of sizes) b.onclick = () => {
      if (solved || +b.dataset.size !== n) start(+b.dataset.size);
    };
    function load() {
      msg.textContent = '絵を読み込んでいます…';
      sizes.concat(hint).forEach(b=>b.disabled=true);
      image.onload = () => {
        if (!board.isConnected) return;
        sizes.forEach(b=>b.disabled=false);
        start(2);
      };
      image.onerror = () => {
        if (!board.isConnected) return;
        msg.textContent = '絵を読み込めませんでした。';
        const retry = document.createElement('button');
        retry.textContent = 'もう一度読み込む';
        retry.onclick = load; msg.appendChild(retry);
      };
      image.src = city+'-go/photodots/'+encodeURIComponent(card.file);
    }
    load();
  }
  window.nsgCardPuzzle = { play, reset, count:city=>records(city).size, completed:city=>new Set(records(city)) };
})();
