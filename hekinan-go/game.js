// 共通の pixel.js に、碧南版の位置・名所・行き先を渡す。セリフは hekinan-go/lines.js（三河弁）から 出す。
(() => {
  'use strict';
  const { center, region } = window.NSG_EDITION;
  const LINES = window.HEKINAN_LINES;
  const [lat, lng] = center;
  let position = { lat, lng };
  let spots = [];
  const state = { visits: {}, guide: null };
  const destination = document.getElementById('destination');
  const status = document.getElementById('walkStatus');
  const toast = document.getElementById('toast');
  let toastTimer;

  function inPlay(lat, lng) {
    return region.rings.some(ring => {
      let inside = false;
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [a, b] = ring[i], [c, d] = ring[j];
        if ((a > lat) !== (c > lat) && lng < b + (d - b) * (lat - a) / (c - a)) inside = !inside;
      }
      return inside;
    });
  }

  function dist(a, b) {
    const rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad;
    const dLng = (b.lng - a.lng) * rad;
    const h = Math.sin(dLat / 2) ** 2
      + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
    return 12742000 * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function selectGoal(id) {
    state.guide = spots.find(spot => spot.id === id) || null;
    destination.value = state.guide?.id ?? '';
    destination.disabled = !spots.length;   // 全てめぐったあとも選べる（名所がまだ無い間だけ無効）
    status.textContent = state.guide ? LINES.goal(state.guide.name) : LINES.done;
  }

  const reach = 40;
  // 道すじは「ゴールに 近い マス」で おわる。マスは 24m 四方 なので、マスの 中の お米は 40m より 少し 遠い ことが ある（岡崎城で 44m の まま 着かなかった）。着いたかの 判定 だけ マス 1つ ぶん（対角 34m）ゆるめる
  const ARRIVE_SLACK = 34;
  window.nishioGo = {
    CFG: {
      center, nishioBounds: region.bbox, home: { lat, lng, r: 0 },
      overpass: ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'],
    },
    REGION: [region],
    cityAt: (lat, lng) => inPlay(lat, lng) ? region : null,
    inPlay,
    stateKey: 'nsg_state_hekinan',
    state,
    get me() { return position; },
    get guide() { return state.guide; },
    get spots() { return spots; },
    get spotsVersion() { return spots.length; },
    areas: [],
    npcs: [],
    demo: true,
    dist,
    reachOf: () => reach,
    guideRadius: () => reach,
    guideKept: () => true,
    cooldownLeft: () => 0,
    liveChests: () => [],
    meetCritter: () => null,   // 生きもの 手帳は 無い（pixel.js が 歩く たびに 呼ぶ。無いと エラーで 止まる）
    ymd: () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' }),
    refreshNearby() { /* 位置に応じて変わる店舗・宝箱の案内はない */ },
    notePlayInput() { /* プレイ入力の計測は行わない */ },
    onModeChange() { /* 碧南版は操作モードのみ */ },
    sound: { scene() { /* 店舗版のBGMは読み込まない */ } },
    moveTo(lat, lng) {
      if (!inPlay(lat, lng)) return;
      position = { lat, lng };
    },
    toast(message) {
      clearTimeout(toastTimer);
      toast.textContent = message;
      toast.classList.add('show');
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
    },
    popupHtml(spot) {
      // ページ内の固定データも HTML に直接連結しない。
      const name = document.createElement('strong');
      name.textContent = spot.name;
      return name.outerHTML;
    },
    checkinSpot(id) {
      const spot = state.guide;
      if (!spot || spot.id !== id || dist(position, spot) > reach + ARRIVE_SLACK) return false;
      if (!state.visits[id]) {
        state.visits[id] = { t: Date.now() };
        const next = spots.filter(s => !state.visits[s.id]).sort((a, b) => dist(position, a) - dist(position, b))[0];
        selectGoal(next?.id);
      }
      // めぐった名所へ戻ってきたときは記録を初回のままにして、行き先もそのまま
      // （自分で選んで戻ってきた人を勝手に次へ送らない）。知らせは今までどおり
      this.toast(LINES.arrive(spot.name));
      say(id);
      return true;
    },
  };

  // こめつぶの ひとこと：着いた ときと、20秒ごとに 1つ 出す（動き・時間・音は 変えない）
  const talk = document.getElementById('komeTalk');
  let talkAt = -1;
  // おまつり：今月の ものは「今月は…」、ほかの 月は 時期を、ひとことの 回しに 1つずつ 足す（表は matsuri.js。出典つき）
  const MATSURI = window.NSG_MATSURI?.list || [];
  const month = +window.nishioGo.ymd().slice(5, 7);
  const said = [...LINES.idle, ...MATSURI.map(f => (f.months.includes(month) ? LINES.festivalNow(f.name) : LINES.festival(f.name, f.when)))];
  function say(spotId) {
    if (!talk) return;
    // 会場の 名所に 着いた ときは、その おまつりの ことを 言う
    const here = spotId && MATSURI.find(f => 'f-' + f.spot === spotId);
    if (here) { talk.textContent = LINES.festivalHere(here.name, here.when); return; }
    talkAt = (talkAt + 1) % said.length;
    talk.textContent = said[talkAt];
  }
  status.textContent = LINES.loading;
  document.querySelectorAll('#howto .howto-list span').forEach((line, i) => { if (LINES.howto[i]) line.textContent = LINES.howto[i]; });
  say();
  setInterval(() => { if (!document.hidden) say(); }, 20000);

  destination.addEventListener('change', () => selectGoal(destination.value));
  destination.disabled = true;
  fetch('hekinan-go/spots.json')
    .then(response => {
      if (!response.ok) throw new Error('spots.json');
      return response.json();
    })
    .then(data => {
      spots = data.spots.map(spot => ({
        ...spot, id: 'f-' + spot.id, kind: 'spot', area: 'hekinan', featured: true,
      }));
      for (const spot of spots) destination.add(new Option(spot.name, spot.id));
      selectGoal('f-hekinan-station');
    })
    .catch(() => { status.textContent = LINES.failed; });
})();
