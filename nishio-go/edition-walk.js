// 碧南・岡崎・安城の 版で 共通に 使う、さんぽの 記録と 最初の 行き先（2026-12-11 通し遊びの 指摘 15・16・17・30）。
// ・再読みこみで めぐった 名所・行き先・いた 場所が 消えて いた（カード だけ 残った）→ 端末に 残す（保存が 使えない 端末では 今まで どおり 残らない だけ）
// ・出発点が 最初の 行き先と 同じ で、何も しないで「着いた」に なって いた → 最初の 行き先は 出発点から 少し はなれた いちばん 近い 名所
// 純粋な 関数 だけ（画面は さわらない）。各版の game.js が 呼ぶ。読みこめなかった ときは game.js が 今まで どおりに 動く
window.nsgEditionWalk = (() => {
  'use strict';
  const FAR = 150;        // これより 近い 名所は 最初の 行き先に しない（m。着いたかの 判定 40＋34m より 十分 遠い）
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
  // 最初の 行き先：まだの 名所の うち、いまの 場所から FAR より 遠くて いちばん 近い 所。みんな 近ければ いちばん 遠い 所。ぜんぶ めぐって いたら ''
  function firstGoal(spots, me, dist, visits, far = FAR) {
    const left = (spots || []).filter(s => !(visits && visits[s.id])).map(s => ({ s, d: dist(me, s) })).sort((a, b) => a.d - b.d);
    if (!left.length) return '';
    const pick = left.find(x => x.d > far) || left[left.length - 1];
    return pick.s.id;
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
  function goalOrder(spots, me, dist, visits) {
    return (spots || []).map(s => ({ s, d: dist(me, s), v: !!(visits && visits[s.id]) }))
      .sort((a, b) => (a.v - b.v) || (a.d - b.d));
  }
  // select の 中身を 並べ直す（えらんで いる 行き先は そのまま）。開いて いる 間は さわらない
  function sortGoals(select, spots, me, dist, visits) {
    if (!select || !spots || !spots.length) return false;
    const keep = select.value;
    const byId = new Map(Array.from(select.options).map(o => [o.value, o]));
    for (const { s, d, v } of goalOrder(spots, me, dist, visits)) {
      const o = byId.get(s.id);
      if (!o) continue;
      o.textContent = goalLabel(s.name, d, v);
      select.appendChild(o);   // 末尾へ 動かす ＝ 並べ直し
    }
    select.value = keep;
    return true;
  }
  // あそびかた に 足す（指摘 1・2）：カードの 1行と、ほかの まちへの 入口。文字は textContent、行き先は この サイトの 中の 決まった 4つ だけ
  const TOWNS = [['', '西尾', 'nishio-go.html'], ['hekinan', '碧南', 'hekinan-go.html'], ['okazaki', '岡崎', 'okazaki-go.html'], ['anjo', '安城', 'anjo-go.html']];
  function howtoExtras(doc, id, cardLine, townsLabel) {
    const box = doc && doc.querySelector('#howto .howto-box');
    if (!box || box.querySelector('.howto-towns')) return false;
    const list = box.querySelector('.howto-list');
    if (list && cardLine) {
      const li = doc.createElement('li'), sp = doc.createElement('span');
      sp.textContent = cardLine; li.appendChild(sp); list.appendChild(li);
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
  return { FAR, POS_GAP, key, load, save, restore, firstGoal, arriveNote, distText, goalLabel, goalOrder, sortGoals, howtoExtras, TOWNS };
})();
