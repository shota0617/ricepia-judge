// 碧南・岡崎・安城の 版で 共通に 使う、さんぽの 記録と 最初の 行き先（2026-12-11 通し遊びの 指摘 15・16・17・30）。
// ・再読みこみで めぐった 名所・行き先・いた 場所が 消えて いた（カード だけ 残った）→ 端末に 残す（保存が 使えない 端末では 今まで どおり 残らない だけ）
// ・出発点が 最初の 行き先と 同じ で、何も しないで「着いた」に なって いた → 最初の 行き先は 出発点から 少し はなれた いちばん 近い 名所
// 純粋な 関数 だけ（画面は さわらない）。各版の game.js が 呼ぶ。読みこめなかった ときは game.js が 今まで どおりに 動く
window.nsgEditionWalk = (() => {
  'use strict';
  const FAR = 150;        // 「あと ◯m」の 札を 近い 色に する 近さ（m）
  const FIRST_FAR = 80;   // これより 近い 名所は 最初の 行き先に しない（m。着いたかの 判定 40＋34m の 外。NEXT_FAR と 同じ。碧南駅は 93m：1マス 8m ずれても 入る）。前は 150 で、はじまりの 駅・城（93〜104m）を とばし、安城は 1つめが 650m 先（着く まで 約 55秒）だった
  const NEXT_FAR = 80;    // 着いた あとの つぎの 行き先：これより 近い 名所は とばす（着いたかの 判定 40＋34m の すぐ 外。となりの 名所に 続けて 着いて しまわない・遠回りは させない）
  const POS_GAP = 3000;   // いた 場所を 残す 間隔（ms）
  const key = id => id + '-go:walk';
  function load(id, storage) {
    try {
      const o = JSON.parse(storage.getItem(key(id)) || 'null');
      return o && typeof o === 'object' && o.v === 1 ? o : null;
    } catch { return null; }
  }
  function save(id, storage, data) {
    try { storage.setItem(key(id), JSON.stringify({ v: 1, visits: data.visits || {}, guide: data.guide || '', pos: data.pos || null })); return true; } catch { return false; }
  }
  // 保存から もどす：今の 名所に ある id だけ・遊べる 所の 位置 だけ（古い・こわれた 保存で 止まらない）
  function restore(saved, spots, inPlay) {
    const out = { visits: {}, guide: '', pos: null };
    if (!saved) return out;
    const ids = new Set((spots || []).map(s => s.id));
    const v = saved.visits && typeof saved.visits === 'object' ? saved.visits : {};
    for (const id of Object.keys(v)) if (ids.has(id) && v[id] && Number.isFinite(v[id].t)) out.visits[id] = { t: v[id].t };
    if (typeof saved.guide === 'string' && ids.has(saved.guide)) out.guide = saved.guide;
    const p = saved.pos;
    if (p && Number.isFinite(p.lat) && Number.isFinite(p.lng) && (!inPlay || inPlay(p.lat, p.lng))) out.pos = { lat: p.lat, lng: p.lng };
    return out;
  }
  // 最初の 行き先：まだの 名所の うち、いまの 場所から FIRST_FAR より 遠くて いちばん 近い 所。みんな 近ければ いちばん 遠い 所。ぜんぶ めぐって いたら ''
  function firstGoal(spots, me, dist, visits, far = FIRST_FAR) {
    const left = (spots || []).filter(s => !(visits && visits[s.id])).map(s => ({ s, d: dist(me, s) })).sort((a, b) => a.d - b.d);
    if (!left.length) return '';
    const pick = left.find(x => x.d > far) || left[left.length - 1];
    return pick.s.id;
  }
  // 着いた あとの つぎの 行き先を、めいろの 道のりで えらぶ（2026-12-14 碧南・安城 の 2つめ・3つめ）。
  // まっすぐ いちばん 近い 名所 でも、めいろ では 大回り の ことが ある（碧南駅 → 藤井達吉現代美術館：まっすぐ 224m・道のり 840m、着く まで 約 60秒）。
  // まっすぐ 近い 順の ROUTE_N か所 まで、お米の いる マス から めいろを 1回 たどって（幅 優先）、道のりの いちばん 短い 名所に する。
  // めいろが 無い（車・せかいちず）・まだ 読めて いない 区域で いちばん 近い 名所に とどかない・どこにも とどかない ときは firstGoal と 同じ（まっすぐ いちばん 近い）。
  // 名所の 場所・数は 変えない（えらぶ 順 だけ）。maze：nishioPixel.maze（open・type・K）、toTile：nishioPixel.toTile
  const ROUTE_N = 6;        // くらべる 名所の 数（まっすぐ 近い 順）
  const ROUTE_TILE_M = 8;   // 地図の 1マスの 長さ（m。pixel.js の TILE_M と 同じ）
  const ROUTE_CAP = 60000;  // たどる マスの 上限（pixel.js の 道すじ さがしと 同じ）
  const ROUTE_STOP = [1.5, 4];   // いちばん 近い 名所に とどいたら、その 道のりの 1.5倍＋4マス より 先は たどらない（とどかない 名所が あっても 6万マス 回らない）
  function routeCells(maze, toTile, me, cands, reach = 40) {
    const K = maze && maze.K, near = reach * 0.8 / ROUTE_TILE_M;   // 着いたと みなす 近さ（マス。pixel.js の 道すじと 同じ はかり方）
    if (!K || typeof maze.open !== 'function' || typeof maze.type !== 'function' || typeof toTile !== 'function') return null;
    const m = toTile(me.lat, me.lng), a = Math.floor(m.x / K), b = Math.floor(m.y / K);
    const goals = cands.map(s => toTile(s.lat, s.lng));
    if (!goals.every(p => Number.isFinite(p.x) && Number.isFinite(p.y)) || !Number.isFinite(a) || !Number.isFinite(b)) return null;
    const PAD = 30;
    let x0 = a, y0 = b, x1 = a, y1 = b;
    for (const p of goals) { const c = Math.floor(p.x / K), r = Math.floor(p.y / K); x0 = Math.min(x0, c); y0 = Math.min(y0, r); x1 = Math.max(x1, c); y1 = Math.max(y1, r); }
    x0 -= PAD; y0 -= PAD; x1 += PAD; y1 += PAD;
    const W = x1 - x0 + 1, H = y1 - y0 + 1;
    if (W * H > 160000) return null;   // 遠すぎる：さがさない
    const dep = new Int32Array(W * H).fill(-1), out = goals.map(() => Infinity);
    const inReach = (x, y, p) => Math.hypot(Math.max(x * K - p.x, 0, p.x - (x + 1) * K), Math.max(y * K - p.y, 0, p.y - (y + 1) * K)) <= near;
    const q = [(b - y0) * W + (a - x0)];
    dep[q[0]] = 0;
    let left = goals.length, unk = false, stop = Infinity;
    for (let h = 0; h < q.length && left && h < ROUTE_CAP; h++) {
      const i = q[h], x = i % W + x0, y = (i / W | 0) + y0;
      if (dep[i] > stop) break;   // 幅 優先 なので、ここ から 先で とどく 名所は どれも stop より 遠い
      for (let k = 0; k < goals.length; k++) if (out[k] === Infinity && inReach(x, y, goals[k])) { out[k] = dep[i]; left--; if (stop === Infinity) stop = Math.ceil(dep[i] * ROUTE_STOP[0]) + ROUTE_STOP[1]; }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < x0 || nx > x1 || ny < y0 || ny > y1) continue;
        const j = (ny - y0) * W + nx - x0;
        if (dep[j] >= 0) continue;
        if (maze.type(nx, ny) < 0) { unk = true; continue; }
        if (!maze.open(x, y, dx, dy)) continue;
        dep[j] = dep[i] + 1; q.push(j);
      }
    }
    return { cells: out, unk, seen: q.length };
  }
  function routeGoal(spots, me, dist, visits, far = NEXT_FAR, maze = null, toTile = null, reach = 40) {
    const straight = firstGoal(spots, me, dist, visits, far);
    try {
      if (!straight || !maze || (typeof maze.on === 'function' && !maze.on())) return straight;
      const cands = (spots || []).filter(s => !(visits && visits[s.id])).map(s => ({ s, d: dist(me, s) }))
        .filter(x => x.d > far).sort((p, q) => p.d - q.d).slice(0, ROUTE_N);
      if (cands.length < 2) return straight;
      const r = routeCells(maze, toTile, me, cands.map(x => x.s), reach);
      if (!r) return straight;
      if (r.cells[0] === Infinity && r.unk) return straight;   // いちばん 近い 名所の あたりが まだ 読めて いない：くらべられない
      let best = -1;
      for (let k = 0; k < cands.length; k++) if (r.cells[k] < Infinity && (best < 0 || r.cells[k] < r.cells[best])) best = k;   // 同じ 道のりなら まっすぐ 近い ほう
      return best < 0 ? straight : cands[best].s.id;
    } catch (e) { return straight; }
  }
  // はじめての 3か所（2026-12-13 店主「最初の 1分」）：案内の 文の 右に 小さな 進み「まず 3か所：1/3」。3か所めに 着いたら 消えて、その 端末では もう 出さない。
  // 窓・始まりの 画面・着いた ときの カードは 足さない（字 だけ・音なし・動きなし）。保存が 無い・こわれて いる 端末では 出さない（出たり 消えたり しない）
  const FIRST3 = 3;
  const first3Key = id => id + '-go:walk3';
  function first3Open(id, storage) { try { return !!storage && storage.getItem(first3Key(id)) !== '1'; } catch { return false; } }
  function first3Close(id, storage) { try { storage.setItem(first3Key(id), '1'); return true; } catch { return false; } }
  function first3Text(done) { return Number.isFinite(done) && done >= 0 && done < FIRST3 ? `まず ${FIRST3}か所：${done}/${FIRST3}` : ''; }
  // game.js が 案内の 文を 書いた あと に 呼ぶ（status.textContent = … は 札を 消す ので、その たびに 付け直す）。done：めぐった 名所の 数
  function first3Badge(doc, id, storage) {
    let open = first3Open(id, storage), el = null;
    return {
      get open() { return open; },
      show(status, done) {
        if (!status) return '';
        if (open && done >= FIRST3) { open = false; first3Close(id, storage); }   // 3か所め：もう 出さない（前に 3か所 めぐった 人にも 出さない）
        const text = open ? first3Text(done) : '';
        if (status.classList) status.classList.toggle('has3', !!text);
        if (!text) { if (el && el.parentNode) el.parentNode.removeChild(el); return ''; }
        if (!el) { el = doc.createElement('span'); el.className = 'walk-first3'; }
        el.textContent = text;
        if (el.parentNode !== status) status.appendChild(el);
        return text;
      },
    };
  }
  // もどって きた 人の 行き先（前の つづき）：残して あった 行き先が もう めぐった 名所で、まだの 名所が 残って いる ときは 使わない（'' を 返す → game.js が いまの 場所から 近い まだの 名所を えらぶ）。
  // めぐった 名所を 表で えらんだ まま 閉じた 人が、開く たびに 着いた ことの ある 名所へ 案内 されて いた
  function resumeGuide(back, spots) {
    const g = back && typeof back.guide === 'string' ? back.guide : '';
    if (!g) return '';
    const v = (back && back.visits) || {};
    return v[g] && (spots || []).some(s => !v[s.id]) ? '' : g;
  }
  // 下の 案内の 1行に 入る 短い 名前：うしろの（…）を 外す（「デンパーク（安城産業文化公園）」で 案内が 2行に なり、地図が せまく なって いた。実プレイ検証 #082）
  // 名所の 表に short が あれば それを 使う（（…）を 外すと ほかの 名所と まぎれる もの：「八丁味噌の蔵（カクキュー）」と「まるや八丁味噌」）
  function shortName(name, short) {
    if (short && String(short).trim()) return String(short).trim();
    const n = String(name || '').trim();
    let cut = n.replace(/\s*[（(][^（()）]*[）)]$/, '').trim();
    if (cut.length < 2) return n;
    // 「・」で つないだ 長い 名前は 前の 名前 だけ（「碧南海浜水族館・碧南市青少年海の科学館」）
    const head = cut.split('・')[0];
    if (cut.length > 12 && head.length >= 4) cut = head;
    // 空白で 区切った 長い 名前は うしろの よび名 だけ（「碧南市農業活性化センター あおいパーク」）
    const tail = cut.split(/[ 　]/).pop();
    if (cut.length > 12 && tail !== cut && tail.length >= 4) cut = tail;
    return cut;
  }
  // 着いた ときの 知らせに 足す 文：めぐった 数と つぎの 行き先（着いた あと 行き先が だまって かわって いた）
  function arriveNote(done, total, nextName) {
    return `（${done}/${total}）` + (nextName ? ` つぎは ${nextName}` : done >= total ? ' ぜんぶ めぐったよ' : '');
  }
  // 行き先の 表（指摘 28・6・19）：まだの 名所を 近い 順に、めぐった 名所は ✓ を つけて 下へ。名前の うしろに いまの 場所からの 距離
  function distText(m) {
    if (!Number.isFinite(m)) return '';
    const r = Math.max(10, Math.round(m / 10) * 10);   // 先に 丸めて から 単位を えらぶ（997m が「1000m」に ならない）
    return r < 1000 ? r + 'm' : (Math.round(m / 100) / 10) + 'km';
  }
  function goalLabel(name, m, visited) {
    const d = distText(m);
    return (visited ? '✓ ' : '') + name + (d ? '（' + d + '）' : '');
  }
  // セットめぐり（nishio-go/city-sets.js）：あと 1つで セットが そろう 名所の 行の はじめに ★（おわりに 置くと、とじた 表の せまい 幅で 切れて 見えない）。しるしを 決める 関数は city-sets.js が 入れる。
  // 入って いない（西尾・セットの 無い 版・表が 来ない）ときは 何も 足さない ので、行の 字は 今までと 同じ
  let goalMark = null;
  function setGoalMark(f) { goalMark = typeof f === 'function' ? f : null; }
  // きょうの 3か所（nishio-go/city-guide.js）：その 日の 3か所の うち まだの 名所の 行に ☀（★ の うしろ・名前の 前）。
  // city-guide.js が 入って いない（西尾・ほかの まち）ときは 何も 足さない ので、行の 字は 今までと 同じ
  function sunned(label, id, visited) {
    try { const g = typeof window !== 'undefined' && window.nsgCityGuide; return !visited && g && typeof g.dayMark === 'function' && g.dayMark(id) ? '☀ ' + label : label; } catch { return label; }
  }
  function marked(label0, id, visited) {
    const label = sunned(label0, id, visited);
    try { return !visited && goalMark && goalMark(id) ? '★ ' + label : label; } catch { return label; }
  }
  function goalOrder(spots, me, dist, visits) {
    return (spots || []).map(s => ({ s, d: dist(me, s), v: !!(visits && visits[s.id]) }))
      .sort((a, b) => (a.v - b.v) || (a.d - b.d));
  }
  // えらんで いる 行き先の 行 だけ、いまの 場所からの 距離に 書き直す（並びは さわらない ので、開いて いる 間でも よい）。
  // 下の 札（distBadge）と 同じ 場所・同じ はかり方・同じ 丸め方（distText）なので、2つの 数は いつも 同じ（2026-12-12 店主の 通し遊び：家康館が 札 230m・表 250m）
  function goalText(select, spots, me, dist, visits) {
    if (!select || !select.value) return '';
    const s = (spots || []).find(x => x.id === select.value);
    const o = s && Array.from(select.options || []).find(x => x.value === s.id);
    if (!o) return '';
    const t = marked(goalLabel(s.name, dist(me, s), !!(visits && visits[s.id])), s.id, !!(visits && visits[s.id]));
    if (o.textContent !== t) o.textContent = t;
    return t;
  }
  // 表の「まだの 名所」と「めぐった 名所」の 間の 見出し（えらべない 1行）。まだの 名所も めぐった 名所も 近い 順 なので、
  // 見出しが 無いと 下の「✓ 碧南駅（70m）」が 順に なって いない ように 見えた。どちらかが 無い ときは 出さない
  const SEP = '-visited-';
  function goalSep(select, visits) {
    if (!select) return false;
    const all = Array.from(select.options || []);
    let sep = all.find(o => o.value === SEP);
    if (sep && sep.parentNode) sep.parentNode.removeChild(sep);
    const rows = all.filter(o => o.value && o.value !== SEP), first = rows.find(o => visits && visits[o.value]);
    if (!first || first === rows[0] || !select.insertBefore) return false;
    if (!sep) { if (!select.ownerDocument) return false; sep = select.ownerDocument.createElement('option'); }
    sep.value = SEP; sep.disabled = true; sep.textContent = '── ✓ めぐった 名所（近い 順）──';
    select.insertBefore(sep, first);
    return true;
  }
  // 表で えらんだ だけで 着いた とき（もう 着いた あつかいの 中に いた）の 知らせの はじめ。うしろに arriveNote を つなぐ
  function nearNote(name, m) {
    const d = distText(m);
    return `🏁 ${name}は すぐ そば${d ? '（' + d + '）' : ''}。もう ついて いたよ`;
  }
  // select の 中身を 並べ直す（えらんで いる 行き先は そのまま）。開いて いる 間は さわらない
  function sortGoals(select, spots, me, dist, visits) {
    if (!select || !spots || !spots.length) return false;
    const keep = select.value;
    for (const o of Array.from(select.options)) if (o.value === SEP && o.parentNode) o.parentNode.removeChild(o);   // 見出しは 並べ直しの 前に 外す（goalSep が 入れ直す）
    const byId = new Map(Array.from(select.options).map(o => [o.value, o]));
    for (const { s, d, v } of goalOrder(spots, me, dist, visits)) {
      const o = byId.get(s.id);
      if (!o) continue;
      o.textContent = marked(goalLabel(s.name, d, v), s.id, v);
      select.appendChild(o);   // 末尾へ 動かす ＝ 並べ直し
    }
    // ぜんぶ めぐって 行き先が 無い とき、えらぶ 所が 空白に ならない ように 1行 出す（指摘 #093）
    let done = byId.get('');
    if (!keep) {
      if (!done && select.ownerDocument) { done = select.ownerDocument.createElement('option'); done.value = ''; done.textContent = '✓ ぜんぶ めぐった'; }
      if (done) select.insertBefore(done, select.firstChild);
    } else if (done && done.parentNode) done.parentNode.removeChild(done);
    select.value = keep;
    return true;
  }
  // あそびかた に 足す（指摘 1・2）：カードの 1行と、ほかの まちへの 入口。文字は textContent、行き先は この サイトの 中の 決まった 7つ だけ
  const TOWNS = [['', '西尾', 'nishio-go.html'], ['hekinan', '碧南', 'hekinan-go.html'], ['okazaki', '岡崎', 'okazaki-go.html'], ['anjo', '安城', 'anjo-go.html'],
    ['gamagori', '蒲郡', 'gamagori-go.html'], ['takahama', '高浜', 'takahama-go.html'], ['kota', '幸田', 'kota-go.html']];
  // 許可は 最初の 本当の タップで 聞く（📱 を 押しても ことわった あとは 聞かない）ので、その とおりに 書く
  const TILT_LINE = 'iPhone は はじめの タップで「許可」を えらぶと、かたむけて あそべる';
  function howtoExtras(doc, id, cardLine, townsLabel, tiltLine) {
    const box = doc && doc.querySelector('#howto .howto-box');
    if (!box || box.querySelector('.howto-towns')) return false;
    const list = box.querySelector('.howto-list');
    if (list && cardLine) {
      const li = doc.createElement('li'), sp = doc.createElement('span');
      sp.textContent = cardLine; li.appendChild(sp); list.appendChild(li);
    }
    // iPhone は 許可を えらばないと 傾きが 使えない（許可の いる 端末 だけ）。
    // 行を ふやすと 小さい 画面で 窓が はみ出すので、キーボードの 行と 入れかえる（無ければ 足す）
    const DO = typeof DeviceOrientationEvent !== 'undefined' ? DeviceOrientationEvent : null;
    // 新しい Chrome にも requestPermission が ある（Android でも「iPhone は…」と 出て いた）ので、iPhone・iPad だけ に する。
    // iPad は Mac と 名のる ので、タッチの ある Mac を iPad と 見る（キーボードの Mac には 出さない）
    const nav = typeof navigator !== 'undefined' ? navigator : {}, ua = String(nav.userAgent || '');
    const touch = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1);
    if (list && DO && typeof DO.requestPermission === 'function' && touch && !box.querySelector('.howto-tilt')) {
      let li = null;
      // id の ある 行は ページ側が あとで 書きかえる（岡崎の #howtoKey）ので、入れかえない
      for (const k of list.children) if (/キーボード/.test(k.textContent || '') && !k.querySelector('[id]')) li = k;
      if (li) { const sp = li.querySelector('span') || li; sp.textContent = tiltLine || TILT_LINE; }
      else { li = doc.createElement('li'); const sp = doc.createElement('span'); sp.textContent = tiltLine || TILT_LINE; li.appendChild(sp); list.appendChild(li); }
      li.className = 'howto-tilt';
    }
    const p = doc.createElement('p');
    p.className = 'howto-towns';
    const lab = doc.createElement('span');
    lab.textContent = townsLabel || 'ほかの まち';
    p.appendChild(lab);
    for (const [tid, name, href] of TOWNS) {
      if (tid === id) continue;
      const a = doc.createElement('a');
      a.href = href; a.textContent = name;
      p.appendChild(a);
    }
    const ok = box.querySelector('#howtoOk');
    if (ok) box.insertBefore(p, ok); else box.appendChild(p);
    return true;
  }
  // ゴール までの 残りの 距離（指摘 #010）：案内の 文の うしろに 出す 小さな 札。読み上げは しない（動く たびに 読まれない ように）
  function distBadge(doc) {
    const el = doc.createElement('span');
    el.className = 'walk-dist';
    if (el.setAttribute) el.setAttribute('aria-hidden', 'true');
    return { el, set(m) { const d = distText(m); el.textContent = d ? 'あと ' + d : ''; el.hidden = !d; if (el.classList) el.classList.toggle('near', Number.isFinite(m) && m < FAR); } };
  }
  // 外へ 出る リンクは ここに ある 決まった 行き先 だけ（https）。文字は textContent
  const SITE = 'https://go.ricepia.jp/';
  const shopHref = () => 'https://ricepia.jp/';   // UTM は つけない（同じ 計測の 中の 行き来 なので、広告から 来た 人の 出どころを 上書き しない。数は shop_link の 記録で 見る）
  const pageHref = id => SITE + (id || 'nishio') + '-go.html';
  function shareLinks(id, text) {
    const url = pageHref(id);
    return {
      url,
      x: 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url),
      line: 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text),
    };
  }
  function link(doc, href, text, cls) {
    const a = doc.createElement('a');
    a.href = href; a.textContent = text;
    if (/^https:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
    if (cls) a.className = cls;
    return a;
  }
  // プライバシーの 説明は 別の タブで 開く（ゲームの 画面を 置きかえない）
  function privacyLink(doc) {
    const a = link(doc, 'nishio-go/privacy.html', 'プライバシー');
    a.target = '_blank'; a.rel = 'noopener';
    return a;
  }
  // アクセス解析を 止める 印（analytics.js が 読む）。まちの 版は edition.js が 保存の 名前に「<id>-go:」を つける
  const noAnalyticsKey = id => (id ? id + '-go:' : '') + 'nsg_noanalytics';
  function analyticsOff(id, storage) { try { return storage.getItem(noAnalyticsKey(id)) === '1'; } catch { return false; } }
  function setAnalyticsOff(id, storage, off) {
    try { if (off) storage.setItem(noAnalyticsKey(id), '1'); else storage.removeItem(noAnalyticsKey(id)); return true; } catch { return false; }
  }
  // あそびかた の 下に 足す（指摘 #001・#003）：つくった お米屋への 入口・プライバシーの 説明・アクセス解析を 止める スイッチ
  function aboutExtras(doc, id, storage) {
    const box = doc && doc.querySelector('#howto .howto-box');
    if (!box || box.querySelector('.howto-about')) return false;
    const p = doc.createElement('p');
    p.className = 'howto-about';
    p.appendChild(link(doc, shopHref(id), 'つくった お米屋さん らいすぴあ', 'shop-link'));
    p.appendChild(privacyLink(doc, id));
    const b = doc.createElement('button');
    b.type = 'button'; b.className = 'howto-analytics';
    const paint = () => { const off = analyticsOff(id, storage); b.textContent = 'アクセス解析：' + (off ? 'オフ' : 'オン'); if (b.setAttribute) b.setAttribute('aria-pressed', off ? 'false' : 'true'); };
    b.addEventListener('click', () => { if (setAnalyticsOff(id, storage, !analyticsOff(id, storage))) paint(); else b.textContent = 'この 端末では 切りかえられません'; });
    paint();
    p.appendChild(b);
    const note = doc.createElement('small');
    note.textContent = '使いかた だけを Google・LINEヤフー に 送ります（現在地は 送りません）。オフは この まちの 版 だけ・つぎに 開いた ときから';
    p.appendChild(note);
    box.appendChild(p);   // 「とじる」の 下（小さな 画面で「とじる」を 画面の 外へ 押し出さない）
    return true;
  }
  // 下の 出典の 行に、プライバシーの 説明への 入口を 足す（どの 画面でも 1タップで 行ける ように）
  function footerPrivacy(doc) {
    const f = doc && doc.querySelector('footer');
    if (!f || f.querySelector('.foot-privacy')) return false;
    f.appendChild(doc.createTextNode(' · '));
    const a = privacyLink(doc, ''); a.className = 'foot-privacy'; f.appendChild(a);
    return true;
  }
  // ぜんぶ めぐった ときの お祝い（指摘 #007・#004・#005・#041）：1枚の 窓に、数・シェア・ほかの まち・お米屋への 入口
  // お祝いを 開く ボタン（ぜんぶ めぐった 間 だけ 出す）。着いた だけ では 窓を 開かない（押した とき だけ）
  function clearButton(doc, after, label, open) {
    const b = doc.createElement('button');
    b.type = 'button'; b.id = 'walkClearOpen'; b.textContent = label || '🎉 おいわいを 見る'; b.hidden = true;
    b.addEventListener('click', open);
    if (after && after.after) after.after(b);
    return b;
  }
  function clearCard(doc, id, o) {
    if (!doc || !doc.body || doc.getElementById('walkClear')) return false;
    const wrap = doc.createElement('div');
    wrap.id = 'walkClear'; wrap.className = 'howto';
    wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-labelledby', 'walkClearT');
    const box = doc.createElement('div'); box.className = 'howto-box walk-clear';
    const h = doc.createElement('h2'); h.id = 'walkClearT'; h.textContent = '🎉 ' + (o.title || 'ぜんぶ めぐった！');
    const n = doc.createElement('p'); n.className = 'walk-clear-n'; n.textContent = o.total + ' / ' + o.total;
    const t = doc.createElement('p'); t.textContent = o.text || '';
    box.appendChild(h); box.appendChild(n); box.appendChild(t);
    const sh = shareLinks(id, (o.game || '') + 'で 名所 ' + o.total + 'か所を ぜんぶ めぐった！ ' + (o.tag || ''));
    const row = doc.createElement('p'); row.className = 'howto-towns';
    const lab = doc.createElement('span'); lab.textContent = 'みんなに 知らせる'; row.appendChild(lab);
    row.appendChild(link(doc, sh.x, 'X で ポスト')); row.appendChild(link(doc, sh.line, 'LINE で おくる'));
    box.appendChild(row);
    const towns = doc.createElement('p'); towns.className = 'howto-towns';
    const lab2 = doc.createElement('span'); lab2.textContent = o.townsLabel || 'つぎは となりの まちへ'; towns.appendChild(lab2);
    for (const [tid, name, href] of TOWNS) if (tid !== id) towns.appendChild(link(doc, href, name));
    box.appendChild(towns);
    const shop = doc.createElement('p'); shop.className = 'howto-about';
    shop.appendChild(link(doc, shopHref(id), 'つくった お米屋さん らいすぴあ', 'shop-link'));
    box.appendChild(shop);
    const ok = doc.createElement('button'); ok.type = 'button'; ok.className = 'btn big'; ok.textContent = 'とじる';
    const back = doc.activeElement || null;   // 閉じた あと、的を もとの 所へ もどす
    const close = () => { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); if (back && back.focus) back.focus(); };
    ok.addEventListener('click', close);
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
    // キーボード：Esc で 閉じる・Tab は 窓の 中で 回す
    wrap.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab' || !wrap.querySelectorAll) return;
      const f = Array.from(wrap.querySelectorAll('a[href],button')); if (!f.length) return;
      const i = f.indexOf(doc.activeElement), n = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i === f.length - 1 ? 0 : i + 1);
      e.preventDefault(); f[n].focus();
    });
    box.insertBefore(ok, box.firstChild ? box.firstChild.nextSibling : null);   // 「とじる」は 題の すぐ 下（横長の 画面でも 見える 所）
    wrap.appendChild(box); doc.body.appendChild(wrap);
    if (ok.focus) ok.focus();
    return true;
  }
  return { FAR, FIRST_FAR, NEXT_FAR, POS_GAP, key, load, save, restore, firstGoal, ROUTE_N, routeCells, routeGoal, FIRST3, first3Key, first3Open, first3Close, first3Text, first3Badge, resumeGuide, shortName, arriveNote, nearNote, distText, goalLabel, goalText, goalOrder, goalSep, SEP, sortGoals, howtoExtras, TILT_LINE, TOWNS, distBadge, shopHref, pageHref, shareLinks, noAnalyticsKey, analyticsOff, setAnalyticsOff, aboutExtras, footerPrivacy, clearCard, clearButton, setGoalMark };
})();
