// 共通の pixel.js に、岡崎版の位置・名所・行き先を渡す。
(() => {
  'use strict';
  const { center, region } = window.NSG_EDITION;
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

  let readBtn = null;
  function selectGoal(id) {
    state.guide = spots.find(spot => spot.id === id) || null;
    destination.value = state.guide?.id ?? '';
    destination.disabled = !state.guide;
    status.textContent = state.guide ? `🏁 ${state.guide.name}へ ころがろう` : '名所を ぜんぶ めぐりました';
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
    stateKey: 'nsg_state_okazaki',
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
    onModeChange() { /* 岡崎版は操作モードのみ */ },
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
      // 名前＋説明（desc）＋出典リンクを、西尾の窓と同じ .popup の形で出す（2026-12-10 第2周）。
      // desc が空の spot では名前だけの現行表示に倒れる。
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
      if (!spot || spot.id !== id || state.visits[id] || dist(position, spot) > reach + ARRIVE_SLACK) return false;
      state.visits[id] = { t: Date.now() };
      destination.selectedOptions[0].disabled = true;
      const next = spots.filter(s => !state.visits[s.id]).sort((a, b) => dist(position, a) - dist(position, b))[0];
      selectGoal(next?.id);
      this.toast(`🏁 ${spot.name}に ついたよ`);
      return true;
    },
  };

  destination.addEventListener('change', () => selectGoal(destination.value));
  destination.disabled = true;
  // 行き先の説明を読むボタン（2026-12-10 第2周 O2-3）：押したときだけ #pxInfo を開く。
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
  fetch('okazaki-go/spots.json')
    .then(response => {
      if (!response.ok) throw new Error('spots.json');
      return response.json();
    })
    .then(data => {
      spots = data.spots.map(spot => ({
        ...spot, id: 'f-' + spot.id, kind: 'spot', area: 'okazaki', featured: true,
      }));
      for (const spot of spots) destination.add(new Option(spot.name, spot.id));
      selectGoal('f-okazaki-castle');
    })
    .catch(() => { status.textContent = '名所を 読みこめませんでした。ページを 開きなおしてください'; });
})();
