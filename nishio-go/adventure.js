// さんぽの旅。お店のポイント・名所の位置・傾きの許可は変更しない。
(() => {
  'use strict';
  const names = { nishio: '西尾', okazaki: '岡崎', anjo: '安城', hekinan: '碧南', gamagori: '蒲郡', takahama: '高浜', kota: '幸田' };
  const cities = Object.keys(names);
  const edition = window.NSG_EDITION?.id;
  const city = cities.includes(edition) ? edition : 'nishio';
  const day = () => Math.floor((Date.now() + 9 * 3600000) / 86400000);
  const key = id => 'nsg_trip_v1:' + id;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const buddies = { kaeru: 'かえる', kani: 'かに', off: 'おやすみ' };
  let temporary = false;
  function read(id) {
    let v;
    try { v = JSON.parse(window.localStorage.getItem(key(id))); } catch (_) { temporary = true; }
    const today = v?.day === day();
    return {
      day: day(), coins: new Set(today && Array.isArray(v.coins) ? v.coins.filter(s => typeof s === 'string' && /^-?\d+,-?\d+$/.test(s)) : []),
      chest: today && v.chest === true, stamp: v?.stamp === true,
      menu: (v?.menu | 0) & 3, buddy: typeof v?.buddy === 'string' && Object.prototype.hasOwnProperty.call(buddies, v.buddy) ? v.buddy : 'kaeru'
    };
  }
  let log = read(city);
  function reset(remove = true) {
    if (remove) {
      window.nsgCardPuzzle?.reset(city);
      window.nsgLandmarkPuzzle?.reset();
      window.nsgMazePuzzle?.reset();
      try { window.localStorage.removeItem(key(city)); temporary = false; } catch (_) { temporary = true; }
    }
    log = read(city);
    prevX = prevY = null;
    target = route = tail = null;
    line = [];
  }
  function merge(v) {
    if (log.day !== v.day) {
      log.day = v.day; log.coins.clear(); log.chest = false;
      target = route = null; line = [];
    }
    for (const c of v.coins) log.coins.add(c);
    log.chest ||= v.chest;
    log.stamp ||= v.stamp;
    log.menu |= v.menu;
    if (log.coins.size >= 3) log.menu |= 1;
  }
  function save() {
    merge(read(city));
    try {
      window.localStorage.setItem(key(city), JSON.stringify({ ...log, coins: [...log.coins] }));
      temporary = false;
    } catch (_) { temporary = true; }
  }
  window.addEventListener('storage', e => {
    if (e.key === null || (e.key === key(city) && e.newValue === null)) return reset(false);
    if (e.key === key(city)) {
      const other = read(city);
      merge(other);
      log.buddy = other.buddy;
    }
  });

  // 1. 道すじが変わったときだけ、先の5マスにまだ拾っていないコインを置く。
  const cell = (x, y) => x + ',' + y;
  let prevX = null, prevY = null, line = [], target = null, route = null;
  function plan(path) {
    route = path;
    line = [];
    if (!path) return;
    for (const [x, y] of path.slice(1, 6)) {
      const id = cell(x, y);
      if (!log.coins.has(id)) line.push({ id, x, y });
    }
  }
  function coin(ctx, x, y, u) {
    ctx.fillStyle = '#78441b';
    ctx.fillRect(x - 3*u, y - 4*u, 6*u, 8*u);
    ctx.fillRect(x - 4*u, y - 3*u, 8*u, 6*u);
    ctx.fillStyle = '#ffbc2e';
    ctx.fillRect(x - 3*u, y - 2*u, 6*u, 4*u);
    ctx.fillRect(x - 2*u, y - 3*u, 4*u, 6*u);
    ctx.fillStyle = '#fffac3';
    ctx.fillRect(x - 2*u, y - 2*u, u, 2*u);
    ctx.fillRect(x, y - 2*u, u, 4*u);
  }

  // 2. 金の宝箱。列の3〜5マス目。道を外れても次の行き先で探せる。
  function checkDay() {
    if (log.day === day()) return;
    merge(read(city));
  }
  function placeChest(path) {
    if (log.chest) { target = null; return; }
    if (!path || path.length < 2) { target = null; return; }
    if (target && path.slice(0, 8).some(([x, y]) => target.id === cell(x, y))) return;
    const [x, y] = path[Math.min(path.length - 1, 3 + (log.day + cities.indexOf(city)) % 3)];
    target = { id: cell(x, y), x, y };
  }
  function chest(ctx, x, y, u) {
    const rect = (color, a, b, w, h) => {
      ctx.fillStyle = color;
      ctx.fillRect(x + a*u, y + b*u, w*u, h*u);
    };
    rect('#572e1f', -7, -4, 14, 10);
    rect('#572e1f', -6, -6, 12, 3);
    rect('#ffc041', -6, -3, 12, 8);
    rect('#ffe884', -5, -5, 10, 4);
    rect('#bc6218', -4, 1, 8, 3);
    rect('#572e1f', -6, -1, 12, 1);
    rect('#fffac3', -2, -2, 4, 4);
    rect('#a53622', -1, -1, 2, 2);
    rect('#fffac3', 5, -9, 1, 5);
    rect('#fffac3', 3, -7, 5, 1);
  }
  function step(rx, ry, K, path, say) {
    if (rx === null || ry === null) { prevX = prevY = null; return; }
    checkDay();
    const cx = Math.floor(rx/K), cy = Math.floor(ry/K);
    if (prevX === cx && prevY === cy && route === path) return;
    const here = cell(cx, cy);
    if (prevX !== null && Math.max(Math.abs(cx-prevX), Math.abs(cy-prevY)) === 1) {
      window.nsgLandmarkPuzzle?.step(here);
      const gold = target?.id === here && !log.chest;
      const found = !gold && line.some(p => p.id === here) && !log.coins.has(here);
      if (found || gold || !log.stamp) {
        log.stamp = true;
        if (found) log.coins.add(here);
        if (gold) log.chest = true;
        const gift = taste(gold);
        save();
        if (gold) say('金の宝箱！ ' + (gift || '旅コイン +5'));
        else if (gift) say(gift + ' を発見！');
        else if (found && (log.coins.size === 1 || log.coins.size % 10 === 0)) say('旅コイン ' + count() + '枚');
      }
    }
    prevX = cx; prevY = cy;
    if (route !== path) { plan(path); placeChest(path); }
  }
  const count = () => log.coins.size + (log.chest ? 5 : 0);
  function draw(ctx, ox, oy, T, K, snap, rx, ry, sprites, calm, now) {
    if (rx === null) return;
    ctx.save();
    const u = Math.max(1, Math.round(T / 16));
    const at = (p, paint) => {
      const [x, y] = snap((p.x + .5)*K, (p.y + .5)*K);
      paint(ctx, Math.round(ox + x*T), Math.round(oy + y*T), u);
    };
    for (const p of line) {
      if (p.id !== target?.id && !log.coins.has(p.id)) at(p, coin);
    }
    if (target && !log.chest) at(target, chest);
    companion(ctx, ox, oy, T, rx, ry, sprites, calm, now);
    ctx.restore();
  }

  // 3. 番号や登録順が変わっても同じ絵は同じランク。入手条件は変えない。
  const ranks = ['ノーマル', 'レア', 'スーパーレア', 'レジェンド'];
  function rank(file) {
    let hash = 2166136261;
    for (const c of file) hash = Math.imul(hash ^ c.codePointAt(0), 16777619);
    const n = (hash >>> 0) % 100;
    return n < 2 ? 3 : n < 10 ? 2 : n < 35 ? 1 : 0;
  }
  function badge(c) {
    const n = rank(c.file);
    return `<span class="trip-rank tr-${n}">${['●','◆','✦','♛'][n]} ${ranks[n]}</span>`;
  }

  // 4. せかいちずに載る名所を約1kmごとの区画にまとめ、1か所訪ねたら雲を晴らす。
  function regions(G, toTile) {
    const areas = new Map();
    for (const s of G.spots) {
      if (!s.featured || !Number.isFinite(s.lat) || !Number.isFinite(s.lng)) continue;
      const p = toTile(s.lat, s.lng);
      const id = cell(Math.floor(p.x/128), Math.floor(p.y/128));
      if (!areas.has(id)) areas.set(id, { spot: s, visited: false });
      if (G.state.visits[s.id]) areas.get(id).visited = true;
    }
    return [...areas.values()];
  }
  function clouds(ctx, G, toTile, llToW, ox, oy, T, size) {
    ctx.save();
    ctx.fillStyle = '#fffef3';
    ctx.strokeStyle = '#638697';
    for (const a of regions(G, toTile)) {
      if (a.visited) continue;
      const p = llToW(a.spot.lat, a.spot.lng);
      const x = Math.round(ox + p.x*T - size*.38), y = Math.round(oy + p.y*T - size*.48);
      const u = Math.max(1, Math.round(size/15));
      if (x < -10*u || y < -10*u || x > ctx.canvas.width+10*u || y > ctx.canvas.height+10*u) continue;
      ctx.lineWidth = u*1.6;
      ctx.beginPath();
      ctx.moveTo(x-7*u, y+2*u);
      for (const [dx,dy] of [[-7,-1],[-5,-1],[-5,-3],[-3,-3],[-3,-5],[1,-5],[1,-3],[4,-3],[4,-1],[6,-1],[6,2]]) {
        ctx.lineTo(x+dx*u,y+dy*u);
      }
      ctx.closePath(); ctx.stroke(); ctx.fill();
    }
    ctx.restore();
  }

  // 5. 地図の許可処理とは独立。アルバムを開いている間だけ、既に届く傾きと指を使う。
  function shine(dex) {
    const light = x => {
      if (!motion.matches && !dex.hidden) dex.style.setProperty('--trip-shine', Math.round(50 + 38*Math.max(-1, Math.min(1, x))) + '%');
    };
    const tilt = e => {
      const angle = window.screen.orientation?.angle || window.orientation || 0;
      const rad = angle * Math.PI/180;
      light((e.gamma*Math.cos(rad) + e.beta*Math.sin(rad))/30);
    };
    dex.addEventListener('pointermove', e => {
      if (!e.isPrimary) return;
      const card = e.target.closest('.gc-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      light((e.clientX - r.left)*2/r.width - 1);
    }, { passive: true });
    const sync = () => {
      window.removeEventListener('deviceorientation', tilt);
      if (!dex.hidden && !motion.matches) window.addEventListener('deviceorientation', tilt, { passive: true });
    };
    new MutationObserver(sync).observe(dex, { attributes: true, attributeFilter: ['hidden'] });
    sync();
  }

  // 6. 町のおともが来た間は道を譲る。地図の絵の位置を使い、ワープ時には追いかけない。
  let tail = null;
  function companion(ctx, ox, oy, T, x, y, sprites, calm, now) {
    const sprite = sprites[log.buddy];
    if (!sprite) { tail = null; return; }
    if (!tail || Math.hypot(tail.x-x, tail.y-y) > 5) tail = { x: x-.9, y: y+.45 };
    const d = Math.hypot(tail.x-x, tail.y-y);
    if (d > 1.15) {
      tail.x = x + (tail.x-x)*1.15/d;
      tail.y = y + (tail.y-y)*1.15/d;
    }
    const size = Math.round(T*.94), hop = calm ? 0 : Math.max(0, Math.sin(now/300)) * T*.08;
    ctx.drawImage(sprite, Math.round(ox + tail.x*T-size/2), Math.round(oy + tail.y*T-size/2-hop), size, size);
  }

  // 7. 出典は meibutsu.js（安城の2品目は安城梨の品種「甘水」）。
  const food = {
    nishio: ['🍵 抹茶', '🍱 一色のうなぎ'],
    okazaki: ['🍲 八丁味噌', '🍚 額田のお米'],
    anjo: ['🍐 安城梨', '🍐 甘水'],
    hekinan: ['🥕 碧南のにんじん', '🍶 本みりん'],
    // https://www.gamagori.jp/spot/739 ・ https://kankou-takahama.gr.jp/kankouoll/eat/ ・ https://www.town.kota.lg.jp/soshiki/13/764.html
    gamagori: ['🍊 蒲郡みかん', '🍜 ガマゴリうどん'],
    takahama: ['🍚 とりめし', '🥗 豆腐サラダ'],
    kota: ['🟠 筆柿', '🍆 なす']
  };
  function taste(gold) {
    const before = log.menu;
    if (log.coins.size >= 3) log.menu |= 1;
    if (gold) log.menu |= 2;
    return gold && !(before & 2) ? food[city][1] : (log.menu & ~before & 1) ? food[city][0] : '';
  }


  // 8. 取得したものだけを6枚ずつ。元の詳細・裏面・出典をそのまま使う。
  const perPage = 6;
  function binder(list, page, front) {
    const pages = Math.max(1, Math.ceil(list.length/perPage));
    const completed = window.nsgCardPuzzle?.completed(city);
    let pockets = '';
    for (let i = 0; i < perPage; i++) {
      const n = page*perPage+i, c = list[n];
      pockets += c ? `<button type="button" class="gd-cell" data-pocket="${n}">${front(c)}${badge(c)}${completed?.has(c.file) ? '<span class="puz-done">✓ 絵パズル完成</span>' : ''}</button>`
        : `<div class="trip-empty">${n+1}</div>`;
    }
    return `<div class="trip-nav"><button data-page="-1" ${page ? '' : 'disabled'}>← 前</button>
      <b aria-live="polite">${page+1} / ${pages} ページ</b>
      <button data-page="1" ${page+1 < pages ? '' : 'disabled'}>次 →</button></div>
      ${list.length && window.nsgCardPuzzle ? '<button class="trip-play" data-puzzle="">最新のカードで絵パズル</button>' : ''}
      ${list.length ? '' : '<p>地図のカードまで転がって、最初の1枚を集めよう。</p>'}
      ${window.nsgLandmarkPuzzle ? '<button class="trip-play" data-rotate-landmark>名所の絵を回して遊ぶ</button>' : ''}
      <div class="trip-sheet">${pockets}</div>`;
  }

  // 9. 7市町の保存を直接読む。別の市の記録には書き込まない。
  function passport() {
    checkDay();
    const data = cities.map(id => id === city ? log : read(id));
    const stamps = data.filter(v => v.stamp).length;
    const areas = window.nishioPixel ? regions(window.nishioGo, window.nishioPixel.toTile) : [];
    const visited = areas.filter(a => a.visited).length;
    const pct = areas.length ? Math.floor(100*visited/areas.length) : 0;
    const menu = cities.flatMap((id, i) => food[id].map((name,j) => {
      const has = data[i].menu & (1 << j);
      return `<li class="${has ? 'earned' : ''}"><small>${names[id]}</small>${has ? name : j ? '金の宝箱' : '道で3枚'}</li>`;
    }));
    const total = data.reduce((n,s) => n + (s.menu & 1) + (s.menu >> 1), 0);
    return `<div class="trip-book">
      <small>三河　／　さんぽGO</small><h2>旅のパスポート <small>${stamps} / ${cities.length}市町</small></h2>
      <div class="trip-seals">${cities.map((id,i) => `<b class="seal-${id} ${data[i].stamp ? 'earned' : ''}">${names[id]}<small>${data[i].stamp ? '散歩済' : '未踏'}</small></b>`).join('')}</div>
      <p>${stamps === cities.length ? '祝・七市町めぐり達成！' : data.slice(0,4).every(s=>s.stamp) ? '祝・四市めぐり達成！ 次は七市町へ。' : 'それぞれの迷路を1マス進むと、旅の印が押されます。'}</p>
      <h3>${names[city]}の探索率　${pct}% <small>${visited} / ${areas.length}区画</small></h3>
      <progress max="100" value="${pct}"></progress>
      <p>せかいちずの雲は、その区画の名所を1か所訪ねると晴れます。</p>
      ${window.nsgMazePuzzle ? '<h3>迷路の宝箱　'+window.nsgMazePuzzle.state().treasures+'個</h3><p>道でピースを拾い、同じ形の穴に転がろう。3つはめたら、金の点をたどって秘密の門の先へ！</p>' : ''}
      <h3>今日の旅コイン　${count()}枚</h3>
      <p>${log.chest ? '金の宝箱を開けたよ！ ＋5枚' : '道の金の宝箱を探そう。各市町で1日1回、＋5枚。'}<br>毎日0時にリセット。お店のポイントとは別です。</p>
      ${window.nsgCardPuzzle ? `<h3>${names[city]}の絵パズル　${window.nsgCardPuzzle.count(city)}枚完成</h3><p>アルバムで集めたカードを開いて「絵パズル」を選ぼう。</p>` : ''}
      <h3>おともを選ぶ</h3>
      <div class="trip-buddies">${Object.entries(buddies).map(([id,label]) => `<button data-buddy="${id}" aria-pressed="${id===log.buddy}">${label}</button>`).join('')}</div>
      <h3>ご当地グルメ　${total} / ${menu.length}品</h3><ul>${menu.join('')}</ul>
      <p>各市町で同じ日に道のコインを3枚集めると1品、金の宝箱でもう1品。集めた料理や食材は翌日も残ります。</p>
      ${temporary ? '<p role="status">保存を確認できません。画面を離れると記録が消えることがあります。</p>' : ''}
      </div>`;
  }

  // 10. 実在路線や現在地とは無関係な、ゲーム内の7市町間の移動。
  function station() {
    checkDay();
    return `<div class="trip-book"><small>さんぽGO　／　ゲーム内の列車</small><h2>${names[city]}発　さんぽ鉄道</h2>
      <p>行き先を選ぶと、そのまちのゲームに移ります。</p>
      ${temporary ? '<p role="alert">今の記録を保存できないため、移動すると失うことがあります。</p>' : ''}
      ${cities.filter(id => id !== city).map(id => `<a class="trip-ticket seal-${id}" href="./${id}-go.html"><small>片道<br>無料</small><strong>${names[city]} → ${names[id]}</strong><span>乗る ›</span></a>`).join('')}
      <div class="trip-track" aria-hidden="true">🚃</div></div>`;
  }
  function mount(dex, owned, front, detail) {
    shine(dex);
    const footer = dex.querySelector('footer');
    const buttons = '<button data-trip="file">ファイル</button><button data-trip="pass">パスポート</button><button data-trip="train">鉄道</button>';
    footer.insertAdjacentHTML('afterbegin', buttons);
    const panel = document.createElement('section');
    panel.className = 'trip-panel';
    panel.hidden = true;
    dex.appendChild(panel);
    let tab = '', page = 0, list = [], fromFile = false;
    function hide() {
      panel.hidden = true;
      dex.classList.remove('trip-open');
      tab = '';
    }
    function show(id, keep = false) {
      tab = id;
      const top = keep ? panel.scrollTop : 0;
      panel.hidden = false;
      dex.classList.add('trip-open');
      if (id === 'file') {
        list = owned();
        page = Math.max(0, Math.min(Math.ceil(list.length/perPage)-1, page));
      }
      panel.innerHTML = `<div class="trip-bar"><button data-trip="album">一覧</button>${buttons}<button class="gd-close">閉じる</button></div>` +
        (id === 'file' ? binder(list,page,front) : id === 'pass' ? passport() : station());
      const selected = panel.querySelector('[data-trip="'+id+'"]');
      selected.setAttribute('aria-current','page');
      if (!keep) selected.focus({ preventScroll: true });
      panel.scrollTop = top;
    }
    let puzzleFromFile = false, savedTop = 0;
    function turn(delta) {
      if (page+delta < 0 || (page+delta)*perPage >= list.length) return;
      page += delta;
      show('file');
    }
    let start = null;
    panel.addEventListener('touchstart', e => {
      start = e.touches.length === 1 && e.target.closest('.trip-sheet') ? e.touches[0] : null;
    }, { passive:true });
    panel.addEventListener('touchcancel', () => { start = null; });
    panel.addEventListener('touchend', e => {
      if (!start) return;
      const end = e.changedTouches[0], dx = end.clientX-start.clientX, dy = end.clientY-start.clientY;
      start = null;
      if (tab === 'file' && Math.abs(dx) > Math.max(55, 2*Math.abs(dy))) turn(dx < 0 ? 1 : -1);
    }, { passive:true });
    dex.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const d = b.dataset;
      if (d.rotateLandmark !== undefined) {
        window.nishioGotouchiCards.close();
        const toggle = document.getElementById('lmToggle');
        if (toggle?.hidden) toggle.click();
        toggle?.focus();
        return;
      }
      if (d.puzzle !== undefined && window.nsgCardPuzzle) {
        const cards = owned();
        const card = d.puzzle ? cards.find(c=>c.file === d.puzzle) : cards[0];
        if (!card) return;
        puzzleFromFile = tab === 'file';
        savedTop = panel.scrollTop;
        tab = 'puzzle';
        panel.hidden = false;
        dex.classList.add('trip-open');
        window.nsgCardPuzzle.play(panel,city,card);
        panel.scrollTop = 0;
        return;
      }
      if (d.puzzleBack !== undefined) {
        if (puzzleFromFile) {
          show('file');
          panel.scrollTop = savedTop;
          panel.querySelector('[data-puzzle]')?.focus({ preventScroll:true });
        } else {
          hide();
          dex.querySelector('.gd-actions [data-puzzle]')?.focus({ preventScroll:true });
        }
        return;
      }
      if (tab === 'puzzle') return;
      if (d.trip === 'album') { hide(); footer.querySelector('[data-trip="file"]').focus(); }
      else if (d.trip) show(d.trip);
      else if (d.page) turn(Number(d.page));
      else if (d.pocket && list[d.pocket]) {
        hide(); fromFile = true;
        detail(list[d.pocket].file);
      } else if (d.buddy && Object.prototype.hasOwnProperty.call(buddies,d.buddy)) {
        log.buddy = d.buddy;
        save(); show('pass', true);
        panel.querySelector('[data-buddy="'+d.buddy+'"]').focus({ preventScroll: true });
      } else if (fromFile && b.classList.contains('gd-back')) {
        fromFile = false;
        show('file');
      } else if (!b.classList.contains('gd-flip')) fromFile = false;
    });
    return () => { hide(); fromFile = false; page = 0; };
  }
  window.nsgAdventure = { reset, step, draw, clouds, rank, badge, mount, regions,
    state: () => ({ city, coins: count(), chest: log.chest, menu: log.menu, stamp: log.stamp, buddy: log.buddy,
      line: line.map(p => p.id), target: target?.id || null }) };
})();
