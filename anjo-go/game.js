// 共通の pixel.js に、安城版の位置・名所・行き先を渡す。セリフは anjo-go/lines.js（三河弁）から 出す。
(() => {
  'use strict';
  const { center, region } = window.NSG_EDITION;
  const LINES = window.ANJO_LINES;
  const [lat, lng] = center;
  let position = { lat, lng };
  let spots = [];
  const STATE_KEY = 'nsg_state_anjo';
  const VISITS_KEY = STATE_KEY + '_visits';
  const state = { visits: {}, guide: null };

  function restoreVisits() {
    try {
      const saved = JSON.parse(localStorage.getItem(VISITS_KEY));
      if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return;
      for (const { id } of spots) {
        const t = saved[id]?.t;
        if (Number.isFinite(t) && t > 0) state.visits[id] = { t };
      }
    } catch { /* 壊れた記録・保存できない環境でも遊べる */ }
  }

  function saveVisits() {
    try { localStorage.setItem(VISITS_KEY, JSON.stringify(state.visits)); }
    catch { /* このページでは記録を使い続ける */ }
  }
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

  let readBtn = null;
  function selectGoal(id) {
    state.guide = spots.find(spot => spot.id === id) || null;
    destination.value = state.guide?.id ?? '';
    destination.disabled = !spots.length;   // ぜんぶ めぐった あとも 選びなおせる（碧南版と 同じ。名所が まだ 無い 間だけ 無効）
    status.textContent = state.guide ? LINES.goal(state.guide.name) : LINES.done;
    if (readBtn) readBtn.disabled = !state.guide;   // 行き先が無いときは説明ボタンも押せない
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
    stateKey: STATE_KEY,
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
    onModeChange() { /* 安城版は操作モードのみ */ },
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
      // ページ内の固定データも HTML に直接連結しない（現行方針どおり textContent で組み立てる）。
      // 名前＋説明（desc）＋出典リンクを、西尾の窓と同じ .popup の形で出す（2026-12-10 第2周 A2-1）。
      // desc・src が無い spot では、ある要素だけ出す（名前だけの現行表示に倒れる）。
      const wrap = document.createElement('div');
      wrap.className = 'popup';
      const name = document.createElement('h4');
      name.textContent = spot.name;
      wrap.appendChild(name);
      if (spot.desc) {
        const p = document.createElement('p');
        p.textContent = spot.desc;
        wrap.appendChild(p);
      }
      if (spot.src && spot.src.startsWith('https://')) {
        try {
          const p = document.createElement('p');
          const a = document.createElement('a');
          a.href = spot.src;
          a.target = '_blank';
          a.rel = 'noopener';
          a.textContent = '出典：' + new URL(spot.src).hostname;
          p.appendChild(a);
          wrap.appendChild(p);
        } catch { /* URL として読めない src はリンクにしない */ }
      }
      return wrap.outerHTML;
    },
    checkinSpot(id) {
      const spot = state.guide;
      if (!spot || spot.id !== id || dist(position, spot) > reach + ARRIVE_SLACK) return false;
      if (!state.visits[id]) {
        state.visits[id] = { t: Date.now() };
        saveVisits();
        const next = spots.filter(s => !state.visits[s.id]).sort((a, b) => dist(position, a) - dist(position, b))[0];
        selectGoal(next?.id);
      }
      // めぐった名所へ もどって きた ときは 記録は 初回の まま、行き先も そのまま（碧南版と 同じ）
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
  // 行き先の説明を読むボタン（2026-12-10 第2周 A2-4）：押したときだけ #pxInfo を開く。
  // 選んだだけ・着いただけでは絶対に開かない。行き先を変えても窓は開き直さない。
  readBtn = document.createElement('button');
  readBtn.type = 'button';
  readBtn.id = 'readGoal';
  readBtn.textContent = '📖';
  readBtn.setAttribute?.('aria-label', '行き先の説明を読む');
  readBtn.disabled = true;
  destination.after?.(readBtn);
  readBtn.addEventListener('click', () => {
    const spot = state.guide;
    if (!spot) return;
    document.getElementById('pxInfoBody').innerHTML = window.nishioGo.popupHtml(spot);
    document.getElementById('pxInfo').hidden = false;
  });
  // 1回失敗した・応答が来ないだけで行き先を失わないよう、6秒で打ち切って間隔を空け、
  // 合計3回まで静かに取り直す（2026-12-10）。取り直しの間は読み込み文のままで、
  // 新しい文字やボタンは出さない。全部だめなときだけ今までの失敗文
  // 全部 だめな ときだけ、その 場で 押せる「もう一度」ボタンを 出す（2026-12-11 第3周の 直し。
  // ページを 開きなおさせない。取り直しの 間は 今まで どおり 静か）
  const retryBtn = document.createElement('button');
  retryBtn.type = 'button';
  retryBtn.id = 'spotsRetry';
  retryBtn.textContent = LINES.retry;
  retryBtn.hidden = true;
  status.after?.(retryBtn);
  retryBtn.addEventListener('click', () => {
    retryBtn.hidden = true;
    status.textContent = LINES.loading;
    loadSpots(0);
  });
  let spotsDone = false;
  function loadSpots(attempt) {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl && setTimeout(() => ctrl.abort(), 6000);
    const opts = {};
    if (ctrl) opts.signal = ctrl.signal;
    if (attempt) opts.cache = 'reload';   // 壊れたキャッシュを掴み続けない
    fetch('anjo-go/spots.json', opts)
      .then(response => {
        if (!response.ok) throw new Error('spots.json');
        return response.json();
      })
      .then(data => {
        clearTimeout(timer);
        if (!data || !Array.isArray(data.spots) || !data.spots.length) throw new Error('spots.json');
        if (spotsDone) return;   // 成功処理は1回だけ（行き先を二重に足さない）
        spotsDone = true;
        spots = data.spots.map(spot => ({
          ...spot, id: 'f-' + spot.id, kind: 'spot', area: 'anjo', featured: true,
        }));
        restoreVisits();
        for (const spot of spots) destination.add(new Option(spot.name, spot.id));
        const preferred = spots.find(spot => spot.id === 'f-anjo-station' && !state.visits[spot.id]);
        const next = spots.filter(spot => !state.visits[spot.id]).sort((a, b) => dist(position, a) - dist(position, b))[0];
        selectGoal((preferred || next)?.id);
      })
      .catch(() => {
        clearTimeout(timer);
        if (spotsDone) return;
        if (attempt < 2) setTimeout(() => loadSpots(attempt + 1), attempt ? 2400 : 800);
        else { status.textContent = LINES.failed; retryBtn.hidden = false; }
      });
  }
  loadSpots(0);
})();
