// 共通の pixel.js に、碧南版の位置・名所・行き先を渡す。セリフは hekinan-go/lines.js（三河弁）から 出す。
(() => {
  'use strict';
  const { center, region } = window.NSG_EDITION;
  const LINES = window.HEKINAN_LINES;
  const [lat, lng] = center;
  let position = { lat, lng };
  let spots = [];
  const state = { visits: {}, guide: null };
  // さんぽの 記録（めぐった 名所・行き先・いた 場所）を 端末に 残す（nishio-go/edition-walk.js。無い ときは 今まで どおり 残さない）
  const WALK = window.nsgEditionWalk || null;
  // 行き先の しぼり・道のり・寄り道・きょうの 3か所（nishio-go/city-guide.js。無い ときは 今まで どおり）
  const GUIDE = window.nsgCityGuide || null;
  let store = null;
  try { store = window.localStorage || null; } catch { store = null; }
  const saved0 = WALK && store ? WALK.load('hekinan', store) : null;
  if (saved0 && saved0.pos && Number.isFinite(saved0.pos.lat) && Number.isFinite(saved0.pos.lng) && inPlay(saved0.pos.lat, saved0.pos.lng)) position = { lat: saved0.pos.lat, lng: saved0.pos.lng };   // 前に いた 場所から
  let posSavedAt = 0;
  function saveWalk() { if (WALK && store) WALK.save('hekinan', store, { visits: state.visits, guide: state.guide ? state.guide.id : '', pos: position }); }
  const destination = document.getElementById('destination');
  const status = document.getElementById('walkStatus');
  const toast = document.getElementById('toast');
  let toastTimer;
  // ゴール までの 残りの 距離の 札（案内の 文の うしろ。動いたら 0.5秒 ごとに 直す）
  const distEl = WALK && WALK.distBadge ? WALK.distBadge(document) : null;
  let distAt = 0;
  // はじめての 3か所：案内の 文の 右に「まず 3か所：1/3」（3か所めで 消えて もう 出ない。保存が 使えない 端末では 出さない。nishio-go/edition-walk.js の first3Badge）
  const first3 = WALK && WALK.first3Badge ? WALK.first3Badge(document, 'hekinan', store) : null;
  if (distEl) document.querySelector?.('label[for="destination"]')?.appendChild(distEl.el);   // 「行き先」の 字の 下（案内の 文を 2行に しない）
  // ぜんぶ めぐった あとの お祝い：着いた だけ では 開かない。「おいわいを 見る」を 押した とき だけ 開く
  const clearBtn = WALK && WALK.clearButton ? WALK.clearButton(document, status, '🎉 おいわいを 見る', () => WALK.clearCard(document, 'hekinan', { total: spots.length, text: LINES.done, game: document.title.split('｜')[0], tag: '#へきなんさんぽGO #碧南市', townsLabel: 'つぎは となりの まちへ いこまい' })) : null;
  // 行き先の 表の えらんで いる 行も、札と 同じ 時に 同じ 数へ 書き直す（2026-12-12 店主の 通し遊び：札は「あと 230m」なのに 表は「（250m）」の まま。
  // 矢印キーを 10回 押しても 表の 数が 変わらず、表を さわった とたん 250m → 280m に とんだ。表は 開く 前と 着いた あと しか 書き直して いなかった）。並びは さわらない
  // 表を 開いて えらんで いる 間（picking）は 書き直さない（スマホの えらぶ 画面は 行を 書き直すと 開き直す ことが ある）。閉じたら すぐ 追いつく
  let picking = false;
  function showGoalDist() { if (!picking && WALK && WALK.goalText) WALK.goalText(destination, spots, position, dist, state.visits); }
  function showDist() { if (distEl) distEl.set(state.guide ? dist(position, state.guide) : NaN); showGoalDist(); if (GUIDE) GUIDE.shown(state.guide ? dist(position, state.guide) : NaN); }   // 道のりの 札も 同じ 時・同じ 場所で 書き直す
  let distTimer = 0;   // 止まる 前の さいごの 1歩（0.5秒の 間引きで 落ちた ぶん）も、止まって から 書き直す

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
    if (GUIDE && state.guide) GUIDE.ensure(destination, state.guide.id);   // しぼりで 表から 外して ある 名所が 行き先に なった：その 行を もどして から えらぶ
    destination.value = state.guide?.id ?? '';
    destination.disabled = !spots.length;   // 全てめぐったあとも選べる（名所がまだ無い間だけ無効）
    status.textContent = state.guide ? LINES.goal(WALK && WALK.shortName ? WALK.shortName(state.guide.name, state.guide.short) : state.guide.name) : LINES.done;
    showDist();
    if (first3 && spots.length) first3.show(status, spots.filter(x => state.visits[x.id]).length);   // 案内の 文を 書いた あと（textContent が 札を 消す ので 付け直す）
    window.nsgCitySets?.goalBadge?.(status, state.guide ? state.guide.id : '');   // セットめぐり：行き先が 入って いる まだの セットの 進み 1つ（3か所 めぐって から・入らない ときは 出さない。nishio-go/city-sets.js。無ければ 何も しない）
    if (readBtn) readBtn.disabled = !state.guide;   // 行き先が 無い ときは 説明の ボタンも 押せない
    if (clearBtn) clearBtn.hidden = !(spots.length && !state.guide && spots.every(x => state.visits[x.id]));   // ぜんぶ めぐった 間 だけ「おいわいを 見る」
    if (spots.length) saveWalk();
  }

  const reach = 40;
  let nearPick = '';   // 表で えらんだ とき、もう 着いた あつかいの 中に あった 名所の id（下の change で 入れる）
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
    glowNear: [],   // 時限の 光る 寄り道は 無い（pixel.js が 名所の 印を かく たびに 回す。無いと「is not iterable」で 絵が 止まる）
    glowGoal: null,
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
      if (distEl && Date.now() - distAt > 500) { distAt = Date.now(); showDist(); }
      if (typeof setTimeout === 'function') { clearTimeout(distTimer); distTimer = setTimeout(showDist, 520); }
      if (nearPick && state.guide && dist(position, state.guide) > reach + ARRIVE_SLACK) nearPick = '';   // はなれて から 自分で 着いた ときは ふつうの 知らせ
      if (WALK && spots.length && Date.now() - posSavedAt > WALK.POS_GAP) { posSavedAt = Date.now(); saveWalk(); }   // spots.length：名所が 来る 前は 残さない（前の 記録を 空で 上書き しない）
      if (GUIDE) GUIDE.moved();   // 寄り道：道すじの そばの まだの 名所に 着いたか（着いて いれば 下の checkinDetour が 呼ばれる）
    },
    toast(message, ms = 2500) {
      clearTimeout(toastTimer);
      toast.textContent = message;
      toast.classList.add('show');
      toastTimer = setTimeout(() => toast.classList.remove('show'), ms);
    },
    popupHtml(spot) {
      // ページ内の固定データも HTML に直接連結しない（現行方針どおり textContent で組み立てる）。
      // 名前＋説明（desc）＋出典リンクを、西尾の窓と同じ .popup の形で出す（2026-12-10 第2周 H2-2）。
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
      const first = !state.visits[id];
      if (!state.visits[id]) {
        state.visits[id] = { t: Date.now() };
        // つぎは いちばん 近い まだの 名所。ただし 着いたかの 判定の 中（80m より 近い）の となりは とばす（続けて 着いて しまわない。実プレイ検証 #067・#074・#090）
        const nextNear = () => spots.filter(s => !state.visits[s.id]).sort((a, b) => dist(position, a) - dist(position, b))[0]?.id;
        // めいろの 道のりで いちばん 近い まだの 名所（まっすぐ 近くても めいろ では 大回り の ことが ある。碧南駅 → 藤井達吉現代美術館 は 道のり 840m で 約 60秒。nishio-go/edition-walk.js の routeGoal）。
        // めいろが 無い・読めて いない ときは 今まで どおり まっすぐ いちばん 近い 名所
        const PX = window.nishioPixel;
        selectGoal(WALK && WALK.NEXT_FAR ? (WALK.routeGoal ? WALK.routeGoal(spots, position, dist, state.visits, WALK.NEXT_FAR, PX && PX.maze, PX && PX.toTile, reach) : WALK.firstGoal(spots, position, dist, state.visits, WALK.NEXT_FAR)) : nextNear());
        // しぼって いる 間（駅・寺社 など）は、つぎの 行き先も その なかまの まだの 名所 から。なかまを ぜんぶ めぐったら 上の とおり ぜんぶ から
        const themed = GUIDE && WALK ? GUIDE.nextGoal(WALK, spots, position, dist, state.visits) : '';
        if (themed && (!state.guide || themed !== state.guide.id)) selectGoal(themed);
      }
      // めぐった名所へ戻ってきたときは記録を初回のままにして、行き先もそのまま
      // （自分で選んで戻ってきた人を勝手に次へ送らない）。知らせは今までどおり
      const doneN = spots.filter(s => state.visits[s.id]).length;
      // 表で えらんだ だけで 着いた とき：「すぐ そば だった」と、つぎの 行き先を 長めに 知らせる（知らせは 1回 だけ 書く）
      if (first && nearPick === id && WALK && WALK.nearNote) this.toast((LINES.arriveNear ? LINES.arriveNear(spot.name, WALK.distText(dist(position, spot))) : WALK.nearNote(spot.name, dist(position, spot))) + ' ' + WALK.arriveNote(doneN, spots.length, state.guide ? state.guide.name : ''), 6500);
      else this.toast(LINES.arrive(spot.name) + (WALK ? ' ' + WALK.arriveNote(doneN, spots.length, first && state.guide ? state.guide.name : '') : ''), WALK ? 4500 : 2500);
      nearPick = '';
      saveWalk();
      listGoals();
      if (first) window.nsgCitySets?.arrived?.(id);   // セットめぐり：この 名所で セットが そろったら、着いた 知らせが 消えた あとに 1行（nishio-go/city-sets.js。無ければ 何も しない）
      say(id);
      return true;
    },
    // 寄り道（nishio-go/city-guide.js が 呼ぶ）：行き先の とちゅうで、道すじの そばの まだの 名所に 着いた。めぐった ことに して 知らせる だけ（行き先は 変えない・窓も 音も 出さない）
    // slack：道すじの いちばん 近い 点に いる（行き先と 同じ ゆるめ ARRIVE_SLACK で 見る。道すじの そば 40m の 名所に 必ず 着ける ように）
    checkinDetour(id, slack) {
      const spot = spots.find(s => s.id === id);
      if (!spot || state.visits[id] || !state.guide || state.guide.id === id || dist(position, spot) > reach + (slack ? ARRIVE_SLACK : 0)) return false;
      state.visits[id] = { t: Date.now() };
      const doneN = spots.filter(s => state.visits[s.id]).length;
      if (doneN >= spots.length) selectGoal('');   // これで ぜんぶ めぐった（行き先は 前に めぐった 名所 だった）：「ぜんぶ めぐった」に する
      this.toast(LINES.arrive(spot.name) + (WALK ? ' ' + WALK.arriveNote(doneN, spots.length, '') : ''), WALK ? 4500 : 2500);
      saveWalk();
      listGoals();
      if (first3 && status) first3.show(status, doneN);   // 「まず 3か所」の 札も 寄り道で 進む
      const sets = window.nsgCitySets;   // セットめぐり：寄り道で セットが そろった ときも 知らせる（無ければ 何も しない）
      if (sets && sets.arrived) sets.arrived(id);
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

  // 表で えらんだ 名所が、もう 着いた あつかいの 中（40＋34m 以内）に ある とき：0.3秒で 着いた ことに なり、行き先が つぎへ 変わる。
  // だまって 変わると 押し まちがいに 見えた（2026-12-12 店主の 通し遊び：岡崎城の あと 龍城神社を えらんだ だけで つぎの 行き先に とんだ）。
  // 着いた ことに する のは そのまま（道すじの おわりに もう いる ので、ほかに 行く 所が 無い）。知らせで「すぐ そば だった」と 分かる ように する
  destination.addEventListener('change', () => {
    picking = false;
    if (WALK && destination.value === WALK.SEP) { destination.value = state.guide ? state.guide.id : ''; return; }   // 見出しの 行は 行き先に しない（ふつうは えらべない。念のため）
    selectGoal(destination.value);
    if (GUIDE && GUIDE.chosen) GUIDE.chosen();   // 遊ぶ 人が 自分で えらんだ 行き先（遠い とき の「とちゅうに …」は この とき だけ）
    const g = state.guide;
    nearPick = g && !state.visits[g.id] && dist(position, g) <= reach + ARRIVE_SLACK ? g.id : '';
  });
  // 行き先の 表を 近い 順に 並べ直す（開く 前・着いた あと）。あそびかた に カードの 行と ほかの まちへの 入口を 足す
  // 表を 開いて いる 間（えらぶ 所に 的が ある 間）は 並べ直さない。閉じた とき・つぎに 開く 前に 直す
  let goalsStale = false;
  const listGoals = ev => {
    if (!WALK || !WALK.sortGoals) return;
    if (!ev && document.activeElement === destination) { goalsStale = true; return; }
    goalsStale = false;
    if (GUIDE) GUIDE.unfilter(destination);   // しぼりで 外した 行を もどして から 並べ直す
    WALK.sortGoals(destination, spots, position, dist, state.visits);
    if (GUIDE) GUIDE.filter(destination, spots, state.visits);   // しぼって いる 間は その なかま だけ（いまの 行き先は のこす）
    if (WALK.goalSep) WALK.goalSep(destination, state.visits);   // まだの 名所（近い 順）と めぐった 名所（近い 順）の 間に 見出し（「距離の 順に なって いない」に 見えた）
  };
  for (const ev of ['pointerdown', 'focus']) destination.addEventListener(ev, listGoals);
  destination.addEventListener('blur', ev => { if (goalsStale) listGoals(ev); });
  // えらんで いる 間の しるし：表を 押したら 立て、えらんだ・的が 外れた・表の 外を 押した とき に 下ろす（PC は えらんだ あとも 的が 残る ので、的 では 見ない）
  destination.addEventListener('pointerdown', () => { picking = true; });
  destination.addEventListener('blur', () => { if (picking) { picking = false; showGoalDist(); } });
  if (document.addEventListener) document.addEventListener('pointerdown', ev => { if (picking && ev.target !== destination && !(destination.contains && destination.contains(ev.target))) { picking = false; showGoalDist(); } }, true);
  // キーで 開く とき（Space・Enter・Alt＋↑↓）は pointerdown も focus も 来ない ので、開く 前に 並べ直す
  destination.addEventListener('keydown', ev => { if (ev && (ev.key === ' ' || ev.key === 'Enter' || (ev.altKey && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp')))) listGoals(ev); });
  if (WALK && WALK.howtoExtras) WALK.howtoExtras(document, 'hekinan', '写真の しるしに ふれると ご当地カードが もらえるでね。🃏 で 見りん', 'ほかの まちも あるでね', 'iPhone は はじめの タップで「許可」を えらびん。かたむけて あそべるでね');
  if (WALK && WALK.aboutExtras) { WALK.aboutExtras(document, 'hekinan', store); WALK.footerPrivacy(document); }
  destination.disabled = true;
  // 行き先の 説明を 読む ボタン（安城・岡崎と 同じ。指摘 #087）：押した とき だけ 窓を 開く。えらんだ だけ・着いた だけ では 開かない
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
  // 安城版と同じ静かな再試行（2026-12-10 第2周 H2-6）：1回失敗した・応答が来ないだけで
  // 行き先を失わないよう、6秒で打ち切って間隔を空け、合計3回まで静かに取り直す。
  // 取り直しの間は読み込み文のままで、新しい文字やボタンは出さない。全部だめなときだけ今までの失敗文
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
    fetch('hekinan-go/spots.json', opts)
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
          ...spot, id: 'f-' + spot.id, kind: 'spot', area: 'hekinan', featured: true,
        }));
        for (const spot of spots) destination.add(new Option(spot.name, spot.id));
        if (WALK) {   // 前の つづき から。はじめて なら、出発点から 少し はなれた いちばん 近い 名所へ（出発点と 同じ 名所だと 何も しないで 着いて いた）
          const back = WALK.restore(saved0, spots, inPlay);
          if (WALK.resumeGuide) back.guide = WALK.resumeGuide(back, spots);   // 残して あった 行き先が もう めぐった 名所なら 使わない（下で いまの 場所から 近い まだの 名所に なる）
          Object.assign(state.visits, back.visits);
          selectGoal(back.guide || WALK.firstGoal(spots, position, dist, state.visits) || (Object.keys(state.visits).length ? '' : 'f-hekinan-station'));   // ぜんぶ めぐった 人は「ぜんぶ まわった」の まま
        } else selectGoal('f-hekinan-station');
        listGoals();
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
