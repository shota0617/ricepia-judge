// 遊んだ 人の 数（安城・碧南・岡崎さんぽGO・米づくり365。運営者 2026-12-05「プレイ人数計測」）
// トラクター・検査ゲームと 同じ 名前で 送る（nishio-go/analytics.js の window.nsgTrack。公開の ドメインで だけ 動く）：
//   play_open（開いた）・play_first_touch（最初に さわった 秒）・play_minute（見えて いる 時間の 合計が 60秒）・
//   play_end（ページを 離れる／かくれる：見えて いた 秒）。どれにも game:'<ゲームの 名前>'。1回ずつ（play_end は 同じ 中身を 2秒 以内に 2回 送らない）
// 送る のは 名前と 秒 だけ。現在地・名前・入力した 文字は 送らない。nsg_noanalytics＝1 なら 送らない
// ゲームの 動き・時間・絵・音は 変えない：さわった ことは 横で 聞く だけ（passive・止めない）。analytics.js が 来ない・おそい ときは 20件まで ためて、来たら 送る
// 使い方：<script defer src="nishio-go/play-count.js" data-game="anjo-go"></script>
(() => {
  const GAMES = ['anjo-go', 'hekinan-go', 'okazaki-go', 'kome365'], MAX_QUEUE = 20, MINUTE_MS = 60000, END_GAP_MS = 2000;
  const script = document.currentScript;
  const game = script && script.dataset ? script.dataset.game : '';
  if (!GAMES.includes(game) || window.nsgPlayCount) return;

  const now = () => performance.now();
  const t0 = now(), once = {}, queue = [], sent = [];
  let visibleMs = 0, visibleFrom = document.hidden ? null : t0, lastEnd = null, timer = 0;

  const off = () => { try { return window.localStorage.getItem('nsg_noanalytics') === '1'; } catch (error) { return false; } };
  const flush = () => {
    if (typeof window.nsgTrack !== 'function') return;
    let item;
    while ((item = queue.shift())) { try { window.nsgTrack(item[0], item[1]); } catch (error) { /* 送れなくても 遊びは 続く */ } }
  };
  const send = (name, params) => {
    if (off()) return;
    const item = [name, { game, ...(params || {}) }];
    sent.push(name);
    if (queue.length < MAX_QUEUE) queue.push(item);
    flush();
  };
  const one = (name, params) => { if (once[name]) return; once[name] = true; send(name, params); };
  const seen = () => visibleMs + (visibleFrom === null ? 0 : now() - visibleFrom);
  const secs = ms => Math.round(ms / 100) / 10;

  const armMinute = () => {
    if (once.play_minute || timer || visibleFrom === null) return;
    timer = setTimeout(() => {
      timer = 0;
      if (seen() >= MINUTE_MS - 50) one('play_minute'); else armMinute();
    }, Math.max(0, MINUTE_MS - seen()));
  };
  const end = () => {
    const params = { secs: Math.round(seen() / 1000), touched: once.play_first_touch ? 1 : 0, transport_type: 'beacon' };
    const key = params.secs + '|' + params.touched, at = Date.now();   // 2秒は 本物の 時計で（かくれて いる 間も 進む）
    if (lastEnd && lastEnd.key === key && at - lastEnd.at < END_GAP_MS) return;
    lastEnd = { key, at };
    send('play_end', params);
  };
  const onVisibility = () => {
    if (document.hidden) {
      if (visibleFrom !== null) { visibleMs += now() - visibleFrom; visibleFrom = null; }
      if (timer) { clearTimeout(timer); timer = 0; }
      end();
    } else if (visibleFrom === null) {
      visibleFrom = now();
      armMinute();
    }
  };
  const onTouch = event => {
    if (event && event.isTrusted === false) return;   // 自動の 手本・合成の クリックは 数えない
    one('play_first_touch', { secs: secs(now() - t0) });
    for (const type of ['pointerdown', 'keydown']) document.removeEventListener(type, onTouch, true);
  };

  for (const type of ['pointerdown', 'keydown']) document.addEventListener(type, onTouch, { capture: true, passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', end);
  window.addEventListener('load', flush);   // analytics.js が あとから 来た とき
  one('play_open');
  armMinute();

  window.nsgPlayCount = { game, GAMES, get sent() { return sent.slice(); }, get queued() { return queue.length; }, seen, flush };
})();
