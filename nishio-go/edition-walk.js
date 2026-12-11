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
  return { FAR, POS_GAP, key, load, save, restore, firstGoal, arriveNote };
})();
