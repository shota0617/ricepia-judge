// 迷路を止めずに遊ぶ名所パズル。各市の photodots.json にある絵と出典を使う。
(() => {
  'use strict';
  const catalog = {
    nishio: [
      ["西尾城", "Ninomaru-Ushitora-Yagura-1_dot.png"],
      ["佐久島 東港", "Hamakaze_in_Sakushima_East_Port_ac_dot.png"],
      ["華蔵寺", "Kezouji1_dot.png"],
      ["一色さかな広場", "Isshiki-Sakana-Hiroba-001_dot.png"],
      ["愛知こどもの国", "C11-296-Aichi-Kodomo-no-kuni-001_dot.png"],
      ["金蓮寺弥陀堂", "Konren-Ji_Temple_Mida-Do_Kira-cho_Nishio_2015_dot.png"],
    ],
    okazaki: [
      ["岡崎城", "Keep_tower_of_Okazaki_Castle_dot.png"],
      ["岡崎公園", "okazaki-bdab2f31996f565efb72.webp"],
      ["八丁味噌の蔵", "okazaki-268d6ecf651d0631ecb5.webp"],
      ["大樹寺", "okazaki-f73ba8e40f644c0c7f61.webp"],
      ["龍城神社", "okazaki-18332c11bce994282b38.webp"],
      ["東岡崎駅", "commons-59353439_dot.webp"],
    ],
    anjo: [
      ["デンパーク", "Den_park3_dot.png"],
      ["三河安城駅", "Mikawa-Anjo_Station_dot.png"],
      ["安祥城址", "Anjo_Old_Castle_ac_2__dot.png"],
      ["丈山苑", "Aichi_Jozanen_s_dot.png"],
      ["堀内公園", "Ferris_wheel_in_Horiuchi_Park_dot.png"],
      ["本證寺", "Anjo-Honshoji-2_dot.png"],
    ],
    hekinan: [
      ["碧南海浜水族館", "Abudefduf_sexfasciatus_Hekinan_1_dot.png"],
      ["明石公園", "Akashi_Park_-_panoramio_-_kcomiida_dot.png"],
      ["西方寺", "Saiho-ji_sanmon_ac_4_dot.png"],
      ["碧南市臨海公園", "Hekinan-Rinkai-park-001_dot.png"],
      ["九重味淋", "Kokonoe1_dot.png"],
      ["碧南駅", "MT-Hekinan_Station-Building_6-3_dot.png"],
    ],
    gamagori: [
      ["蒲郡駅", "gamagori-station_dot.png"],
      ["竹島・八百富神社", "gamagori-takeshima_dot.png"],
      ["竹島水族館", "gamagori-aquarium_dot.png"],
    ],
    takahama: [
      ["高浜港駅", "takahama-minato-station_dot.png"],
      ["かわら美術館", "takahama-kawara-museum_dot.png"],
      ["大山緑地", "takahama-oyama_dot.png"],
      ["人形小路", "takahama-ningyo-koji_dot.png"],
    ],
    kota: [
      ["幸田駅", "kota-station_dot.png"],
      ["本光寺", "kota-honkoji_dot.png"],
      ["筆柿の里", "kota-michinoeki_dot.png"],
      ["幸田文化公園", "kota-bunka-hiroba_dot.png"],
    ],
  };
  const city = window.nsgAdventure?.state().city;
  const scenes = catalog[city];
  const header = document.querySelector('header.bar');
  if (!scenes || !header) return;
  const key = 'nsg_landmark_v1:' + city;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.id = 'lmToggle';
  toggle.hidden = true;
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-controls','lmPuzzle');
  toggle.innerHTML = '<span>名所パズル</span><small></small>';
  header.insertBefore(toggle, header.querySelector('.home-btn, #howtoOpen'));

  const panel = document.createElement('section');
  panel.hidden = true;
  panel.id = 'lmPuzzle';
  panel.setAttribute('aria-label','名所パズル');
  panel.innerHTML = `<div class="lm-board"></div>
    <div class="lm-info">
      <div class="lm-heading"><b></b><a target="_blank" rel="noopener">出典</a></div>
      <div class="lm-status" role="status"></div>
      <div class="lm-nav"><button id="lmPrev" aria-label="前の名所">‹</button><span></span>
        <button id="lmNext" aria-label="次の名所">›</button></div>
    </div>`;
  header.after(panel);
  const find = s => panel.querySelector(s);
  const board = find('.lm-board');
  const status = find('.lm-status');
  const credit = find('a');
  credit.href = city + '-go/photodots.html';
  const valid = new Set(scenes.map(([,file])=>file));
  let temporary = false;
  function read() {
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch { temporary = true; return {}; }
  }
  function cleared(data) {
    return Array.isArray(data.done) ? data.done.filter(f=>valid.has(f)) : [];
  }
  // 完成した名所と、途中の一問だけを保存。カードや来訪の記録とは別にする。
  let index, done, turns, cells, loaded = false;
  const current = () => scenes[index][1];
  const shuffle = () => Array.from({length:4},()=>1+Math.floor(Math.random()*3));
  function restore(data) {
    done = new Set(cleared(data));
    index = Math.max(0,scenes.findIndex(s=>s[1]===data.file));
    const resume = data.file === current() && Array.isArray(data.turns) && data.turns.length === 4 &&
      data.turns.every(t=>Number.isInteger(t) && t>=0 && t<=3) && (done.has(current()) || data.turns.some(Boolean));
    turns = resume ? data.turns : shuffle();
    cells = new Set(resume && Array.isArray(data.cells) ?
      data.cells.filter(k=>typeof k==='string' && /^-?\d+,-?\d+$/.test(k)).slice(0,9) : []);
  }
  function save() {
    for (const file of cleared(read())) done.add(file);
    try {
      localStorage.setItem(key,JSON.stringify({file:current(),done:[...done],turns,cells:[...cells]}));
      temporary = false;
    } catch { temporary = true; }
  }
  function counter() {
    toggle.querySelector('small').textContent = done.size + ' / ' + scenes.length;
    toggle.querySelector('span').textContent = panel.hidden ? '名所パズル' : 'とじる';
  }
  function paint() {
    counter();
    const left = turns.filter(Boolean).length;
    for (const [i,b] of [...board.children].entries()) {
      b.firstChild.style.transform = 'rotate(' + turns[i]*90 + 'deg)';
      b.disabled = turns[i] === 0;
      const pos = ['左上','右上','左下','右下'][i];
      b.setAttribute('aria-label',pos + (b.disabled ? ' 正解' : ' 右に90度回す。あと'+(4-turns[i])+'回'));
    }
    board.classList.toggle('lm-finish',left===0);
    status.textContent = left === 0 ? (done.size === scenes.length ? '全問完成！' : '完成！ 次の名所へ') + (temporary?'（保存不可）':'')
      : left === 1 ? 'あと1つ！ タップで回そう'
      : 'タップで回そう\n新しいマス あと'+(3-cells.size%3)+'つで1つ正解';
    find('.lm-nav span').textContent = (done.has(current()) ? '✓ ' : '') + (index+1)+' / '+scenes.length;
  }
  function turn(i,assist) {
    if (!loaded || !turns[i]) return;
    turns[i] = assist ? 0 : (turns[i]+1)%4;
    if (!turns.some(Boolean)) done.add(current());
    save();
    paint();
    if (!assist && !turns[i]) (board.querySelector('button:enabled') || find('#lmNext')).focus({preventScroll:true});
  }
  // 読み込み中に別の問題を選んだときは古い応答を捨てる。
  let request = 0;
  function load() {
    const token = ++request;
    loaded = false;
    board.replaceChildren();
    board.classList.remove('lm-finish');
    find('b').textContent = scenes[index][0];
    find('.lm-nav span').textContent = (index+1)+' / '+scenes.length;
    status.textContent = '読み込み中…';
    const image = new Image();
    image.onload = () => {
      if (token !== request) return;
      for (let i=0;i<4;i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'lm-tile';
        const tile = document.createElement('i');
        tile.style.backgroundImage = 'url("' + image.src + '")';
        tile.style.backgroundPosition = (i%2)*100+'% '+Math.floor(i/2)*100+'%';
        b.append(tile);
        b.onclick = () => turn(i,false);
        board.append(b);
      }
      loaded = true;
      paint();
    };
    image.onerror = () => {
      if (token !== request) return;
      status.textContent = '絵を読み込めませんでした';
      const retry = document.createElement('button');
      retry.textContent = '再読込';
      retry.onclick = load;
      board.append(retry);
    };
    // 西尾・岡崎は軽量版。ボタンを押すまでは画像を読まない。
    const small = city === 'nishio' || city === 'okazaki';
    image.src = city+'-go/' + (small?'photodots-s/':'photodots/') +
      encodeURIComponent(small ? current().replace(/\.\w+$/,'.webp') : current());
  }
  function change(delta) {
    index = (index+delta+scenes.length)%scenes.length;
    turns = shuffle();
    cells.clear();
    save();
    load();
  }
  find('#lmPrev').onclick = () => change(-1);
  find('#lmNext').onclick = () => change(1);
  toggle.onclick = () => {
    panel.hidden = !panel.hidden;
    toggle.hidden = panel.hidden;
    document.body.classList.toggle('lm-open',!panel.hidden);
    window.dispatchEvent(new Event('landmark-layout'));
    toggle.setAttribute('aria-expanded',String(!panel.hidden));
    counter();
    if (!panel.hidden && !loaded) load();
  };
  panel.addEventListener('keydown',e=>{
    if (e.key==='Escape' && !panel.hidden) { toggle.click(); toggle.focus(); }
  });
  function reset() {
    try { localStorage.removeItem(key); } catch { temporary = true; }
    restore({});
    loaded = false;
    request++;
    counter();
    if (!panel.hidden) load();
  }
  window.addEventListener('storage',e=>{
    if (e.key === null || e.key===key && e.newValue===null) {
      restore({});
      loaded = false;
      request++;
      if (!panel.hidden) load();
    } else if (e.key===key) {
      for(const file of cleared(read())) done.add(file);
    } else return;
    counter();
  });
  restore(read());
  counter();
  toggle.hidden = false;
  if (typeof location !== 'undefined' && location.hash === '#puzzle') toggle.click();
  window.nsgLandmarkPuzzle = {reset, step(cell) {
    if (panel.hidden || !loaded || cells.has(cell) || turns.filter(Boolean).length<=1) return;
    cells.add(cell);
    if (cells.size%3 === 0) turn(turns.findIndex(Boolean),true);
    else { save(); paint(); }
  }};
})();
