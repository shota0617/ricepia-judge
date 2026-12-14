// さんぽGO の 版（安城・碧南・岡崎）の おまつり：会場の 名所の よこに おまつりの ドット絵を 置き、版ごとの BGM を 鳴らす。
// おまつりの 絵に 近づくと、BGM に たいこ・かね・ふえが 重なって にぎやかに なる（運営者 2026-12-03「祭りを入れる」「祭りのドット絵に近づくとbgmが盛り上がる」）。
// 版の ちがい（おまつりの 表・出典・曲）は <版>-go/matsuri.js の window.NSG_MATSURI に 置く。ここは しくみ だけ。
// 音は その場で 作る（歌詞や 録音は 使わない）。🔊／🔇 で 切れる。音で 時間・動き・あたり判定は 変えない。
// 曲の 速さは 近づいても 変えない（重なる 音と 大きさ だけ 変える）
(() => {
  'use strict';

  const NEAR = 80, FAR = 260;   // 会場から 80m までは いちばん にぎやか。260m より 遠いと ふだんの 曲 だけ
  // 音を 先に ならべて おく 長さ（秒）。前は 0.3秒：絵が 重い 画面（820×1180）で 0.1秒ごとの 見まわりが おくれると、刻みが ぬけた
  //（本番の 確かめで 2秒に 7 → 4 きざみ）。1秒ぶん 先に ならべて おけば、見まわりが 0.9秒 おくれても ぬけない。曲の 速さ・音の 中身は 変えない
  const AHEAD = 1;
  // いまの 時刻（now）から 先読みの 長さ ぶん、鳴らす 時刻を ならべる。おくれすぎて 時刻が すぎて いたら、すぐ 先（0.05秒後）から 続ける
  function planSteps(nextAt, now, len) {
    const at = [];
    if (!(len > 0)) return { at, nextAt };
    if (nextAt < now) nextAt = now + 0.05;
    while (nextAt < now + AHEAD) { at.push(nextAt); nextAt += len; }
    return { at, nextAt };
  }
  const STEPS = 32;             // 1節 32きざみ（8分音符 × 4小節）
  const ART_TILES = 2.6;        // 絵の 大きさ（マス）
  const ART_DX = -2.2, ART_DY = 2.2;   // 置き場：名所の 左下（写真ドットは 名所の 上に 出るので 重ならない）

  // 近さ → にぎやかさ（0〜1）
  function excitement(meters) {
    if (!Number.isFinite(meters)) return 0;
    if (meters <= NEAR) return 1;
    if (meters >= FAR) return 0;
    return (FAR - meters) / (FAR - NEAR);
  }
  const monthNow = () => +new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' }).slice(5, 7);
  const thisMonth = (list, month = monthNow()) => (list || []).filter(f => Array.isArray(f.months) && f.months.includes(month));
  // 名所（id は 'f-' つき でも 無し でも）で 行われる おまつり
  const atSpot = (list, id) => (list || []).filter(f => f.spot && (f.spot === id || 'f-' + f.spot === id));

  // おまつりの ドット絵（12×12。字・ロゴは かかない）。. は すきとおり
  const PAL = {
    g: '#2f8f3a', G: '#1f6a2b', r: '#e8455a', y: '#ffd84a', b: '#4aa8e8', p: '#f7a8c4', P: '#e97aa6', w: '#ffffff',
    t: '#7a5230', v: '#7b4fc0', V: '#5a3496', o: '#ff9a3a', k: '#3a2a2a',
  };
  const ART = {
    // 七夕の ささかざり（竹と 色の たんざく・吹き流し）
    tanabata: [
      '.....g......',
      '....gGg..g..',
      '..g.gG..gG..',
      '.gGg.G.gG.r.',
      '.r.G.GgG..r.',
      '.r..GG.y..r.',
      '.r.b.G.y....',
      '...b.G.y.p..',
      '...b.G...p..',
      '.....G...p..',
      '.....G......',
      '....tGt.....',
    ],
    // さくら
    sakura: [
      '....pPp.....',
      '..pPpppPp...',
      '.pppPpwppPp.',
      'pPpwpppPppp.',
      'pppPppwpppPp',
      '.pPpppPppwp.',
      '..ppwptpPp..',
      '...pptttp...',
      '.....tt.....',
      '.....tt.....',
      '.....tt.....',
      '....tttt....',
    ],
    // 花しょうぶ
    shobu: [
      '..v.....v...',
      '.vVv...vVv..',
      'vVyVv.vVyVv.',
      '.vVv...vVv..',
      '..g..v..g...',
      '..g.vVv.g...',
      '.gg.VyV.gg..',
      '.gg..g..gg..',
      '.gG..g..Gg..',
      '.gG.gg..Gg..',
      '.gG.gG..Gg..',
      '.GG.GG..GG..',
    ],
    // 花火
    hanabi: [
      '.....y......',
      '..r..y..b...',
      '...r.y.b....',
      '....ryb.....',
      '.yyyywyyyy..',
      '....boy.....',
      '...b.o.r....',
      '..b..o..r...',
      '.....o......',
      '............',
      '.....w......',
      '.....w......',
    ],
    // ちょうちん
    chochin: [
      '.....tt.....',
      '....kkkk....',
      '...rrrrrr...',
      '..rryrrrrr..',
      '..ryyrrrrr..',
      '..rryrrrrr..',
      '..rrrrrrrr..',
      '..rrrrrrrr..',
      '...rrrrrr...',
      '....kkkk....',
      '.....yy.....',
      '.....yy.....',
    ],
    // たいこ
    taiko: [
      '............',
      '..t......t..',
      '...t....t...',
      '...wwwwww...',
      '..wwwwwwww..',
      '..rrrrrrrr..',
      '..ryryryry..',
      '..rrrrrrrr..',
      '..wwwwwwww..',
      '...wwwwww...',
      '...t....t...',
      '..tt....tt..',
    ],
  };
  function drawArt(ctx, kind, left, top, size) {
    const rows = ART[kind];
    if (!rows) return false;
    const cell = size / rows.length;
    for (let y = 0; y < rows.length; y++) {
      for (let x = 0; x < rows[y].length; x++) {
        const color = PAL[rows[y][x]];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(left + x * cell), Math.round(top + y * cell), Math.ceil(cell), Math.ceil(cell));
      }
    }
    return true;
  }

  // 曲の 形が 正しいか（音の 高さは MIDI の 番号。0 は 休み）
  // まちの 音（店主 2026-12-08「ゆかりのあるBGM」）：曲の 上に、その まちに ゆかりの ある 物の 音を 少し だけ 重ねる（ふだんから 鳴る・小さい）。
  // hoshi：七夕の 星・かざりの すず の ような 高い 音（安城）／nami：海の 波の 音（碧南）／hanabi：遠くの 花火（岡崎）。
  const IRO = ['hoshi', 'nami', 'hanabi'];
  function validTune(tune) {
    const ok = a => Array.isArray(a) && a.length === STEPS && a.every(n => n === 0 || (Number.isInteger(n) && n >= 36 && n <= 96));
    return !!tune && Number.isFinite(tune.bpm) && tune.bpm >= 60 && tune.bpm <= 140 && ok(tune.lead) && ok(tune.bass)
      && (tune.more === undefined || (Array.isArray(tune.more) && tune.more.every(p => p && ok(p.lead) && ok(p.bass))))
      && ['triangle', 'sine', 'square'].includes(tune.wave)
      && (tune.iro === undefined || (IRO.includes(tune.iro.kind) && Array.isArray(tune.iro.at) && tune.iro.at.length <= 8 && tune.iro.at.every(n => Number.isInteger(n) && n >= 0 && n < STEPS)));
  }
  // 1きざみで 鳴らす 音の 表（にぎやかさ 0 でも 1 でも、きざみの 長さは 同じ）。
  // にぎやかな 重なり（fest: true）：たいこ（ドン・カッ）・かね（チャン チキ）・ふえ（しらべの 1オクターブ 上）
  const DON = [1, 0, 0, 0, 1, 0, 1, 0], KA = [0, 0, 1, 0, 0, 1, 0, 1], KANE = [1, 0, 1, 1, 0, 1, 1, 0];
  function stepEvents(tune, step) {
    const i = ((step % STEPS) + STEPS) % STEPS, out = [];
    if (tune.lead[i]) {
      // 次の音まで少し余韻を残す。長い休符は埋めない。
      let beats = 1;
      while (beats < 3 && i + beats < STEPS && !tune.lead[i + beats]) beats++;
      out.push({ voice: 'lead', note: tune.lead[i], beats, fest: false });
    }
    if (tune.bass[i]) out.push({ voice: 'bass', note: tune.bass[i], fest: false });
    if (tune.iro && tune.iro.at.includes(i)) out.push({ voice: tune.iro.kind, fest: false });
    if (tune.lead[i]) out.push({ voice: 'fue', note: tune.lead[i] + 12, fest: true });
    if (DON[i % 8]) out.push({ voice: 'don', fest: true });
    if (KA[i % 8]) out.push({ voice: 'ka', fest: true });
    if (KANE[i % 8]) out.push({ voice: 'kane', fest: true });
    return out;
  }
  // 32きざみの節を順番に演奏。祭りの拍子とまちの音は、全節で同じ位置に重ねる。
  function songEvents(tune, step) {
    const part = Math.floor(step / STEPS) % (1 + (tune.more || []).length);
    return stepEvents(part ? { ...tune.more[part - 1], iro: tune.iro } : tune, step);
  }
  const stepSeconds = tune => 60 / tune.bpm / 2;
  const hz = note => 440 * 2 ** ((note - 69) / 12);

  const state = { on: true, running: false, level: 0, steps: 0, nearest: '', art: [], id: '' };

  // 🔇 は その場で 作る 効果音（共通エンジンの コトン・ころころ・ぽよん・ちりん など）も 止める：
  // エンジンは <id>-go:nsg_bgm が 'false' の とき 鳴らさない（西尾の 🔊 と 同じ 形）。いままでは <id>-go:bgm だけ 書いて いた ので、🔇 でも 効果音が 鳴って いた。
  // 保存できない 端末の ために、同じ ことを window.NSG_SFX_OFF にも 持つ（音 だけ。時間・動きは 変えない）
  function syncSfx(id) {
    window.NSG_SFX_OFF = !state.on;
    const want = state.on ? 'true' : 'false';
    try { if (window.localStorage.getItem(id + '-go:nsg_bgm') !== want) window.localStorage.setItem(id + '-go:nsg_bgm', want); } catch (error) { /* 保存できなくても 上の 旗で 効く */ }
  }
  function startSound(config, festivals) {
    const tune = config.tune;
    const AC = window.AudioContext || window.webkitAudioContext;
    const key = config.id + '-go:bgm';
    // 保存が 無い・こわれて いる ときは、鳴らす（はじめの 形）で 始める
    try { state.on = window.localStorage.getItem(key) !== '0'; } catch (error) { state.on = true; }
    syncSfx(config.id);

    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'bgmToggle';
    if (tune && tune.title) button.title = 'BGM「' + tune.title + '」';
    // 置き場：地図の 右上の すみ（帯には ロゴと「あそびかた」で 入る すきまが 無い）。
    // 地図（#pxView）の 中には 入れない：中の ボタンは「タップ！」の 手本が よけるので、手本の 置き場が 変わって しまう。
    // 手本の 指・札に かぶる 間は、ボタンの ほうを かくす（手本を かくさない）
    button.style.cssText = 'position:fixed;z-index:3;width:40px;height:40px;padding:0;border:2px solid #fff;border-radius:8px;'
      + 'background:rgba(0,0,0,.6);color:#fff;font-size:18px;line-height:1';
    document.body.append(button);
    const place = () => {
      requestAnimationFrame(place);
      const view = document.getElementById('pxView')?.getBoundingClientRect();
      if (!view || !view.width) return;
      const left = view.right - 48, top = view.top + 8;
      button.style.left = left + 'px'; button.style.top = top + 'px';
      const shared = window.nsgEditionPhotoDots;
      const demo = shared?.demoBox ? shared.demoBox(document.getElementById('tapDemo')) : null;
      button.style.visibility = demo && shared.overlaps([left, top, left + 40, top + 40], demo) ? 'hidden' : '';
    };
    requestAnimationFrame(place);
    const paint = () => {
      button.textContent = state.on ? '🔊' : '🔇';
      button.setAttribute('aria-pressed', String(state.on));
      button.setAttribute('aria-label', state.on ? 'おとを けす' : 'おとを ならす');
    };
    paint();
    if (!AC || !validTune(tune)) { button.hidden = true; return; }

    let ctx = null, master = null, base = null, fest = null, noise = null, timer = 0, nextAt = 0;
    function build() {
      ctx = window.nishioPixel?.soundContext ? window.nishioPixel.soundContext() : new AC();
      if (!ctx) return;
      master = ctx.createGain(); master.gain.value = 0.16; master.connect(ctx.destination);
      base = ctx.createGain(); base.gain.value = 1; base.connect(master);
      fest = ctx.createGain(); fest.gain.value = 0; fest.connect(master);
      const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.2), ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      noise = buffer;
    }
    function tone(out, type, freq, at, length, peak, drop, hold) {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, at);
      if (drop) osc.frequency.exponentialRampToValueAtTime(drop, at + length);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(peak, at + 0.012);
      if (hold) gain.gain.exponentialRampToValueAtTime(peak * 0.42, at + length * 0.53);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
      osc.connect(gain); gain.connect(out);
      osc.start(at); osc.stop(at + length + 0.02);
    }
    function click(out, at, length, peak, cutoff) {
      const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
      source.buffer = noise;
      filter.type = 'highpass'; filter.frequency.value = cutoff;
      gain.gain.setValueAtTime(peak, at);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
      source.connect(filter); filter.connect(gain); gain.connect(out);
      source.start(at); source.stop(at + length + 0.02);
    }
    function play(event, at, len) {
      if (event.voice === 'lead') tone(base, tune.wave, hz(event.note), at, len * event.beats, 0.36, 0, true);
      else if (event.voice === 'bass') tone(base, 'sine', hz(event.note), at, len * 1.9, 0.45);
      else if (event.voice === 'fue') tone(fest, 'sine', hz(event.note), at, len * 1.5, 0.3);
      else if (event.voice === 'don') tone(fest, 'sine', 120, at, 0.22, 0.9, 48);
      else if (event.voice === 'ka') click(fest, at, 0.05, 0.35, 1800);
      else if (event.voice === 'kane') tone(fest, 'square', 2093, at, 0.07, 0.07);
      else if (event.voice === 'hoshi') { tone(base, 'sine', 2637, at, 0.5, 0.16); tone(base, 'sine', 3136, at + len * 0.5, 0.6, 0.12); }
      else if (event.voice === 'nami') click(base, at, len * 5, 0.22, 700);
      else if (event.voice === 'hanabi') { tone(base, 'sine', 95, at, 0.5, 0.5, 40); click(base, at + 0.12, 0.5, 0.1, 3200); }
    }
    function schedule() {
      if (!ctx || ctx.state !== 'running') return;
      const len = stepSeconds(tune);
      const plan = planSteps(nextAt, ctx.currentTime, len);
      for (const at of plan.at) {
        for (const event of songEvents(tune, state.steps)) play(event, at, len);
        state.steps++;
      }
      nextAt = plan.nextAt;
      // にぎやかさ：会場までの 近さで、重なる 音の 大きさ だけ ゆっくり 変える
      const game = window.nishioGo;
      let level = 0, nearest = '';
      if (game?.me && game.dist) {
        for (const f of festivals) {
          const k = excitement(game.dist(game.me, f));
          if (k > level) { level = k; nearest = f.id; }
        }
      }
      state.level = level; state.nearest = nearest;
      fest.gain.setTargetAtTime(level, ctx.currentTime, 0.5);
      master.gain.setTargetAtTime(0.16 * (1 + 0.25 * level), ctx.currentTime, 0.5);
    }
    function apply() {
      const want = state.on && !document.hidden;
      if (want) {
        if (!ctx) {
          try { build(); } catch { ctx = null; }
          if (!ctx) return;  // 音が使えなくてもタップで遊べる
        }
        ctx.resume().then(() => { state.running = ctx.state === 'running'; }).catch(() => { /* 鳴らせない 端末では 音なしで 遊べる */ });
        if (!timer) timer = setInterval(schedule, 100);
      } else {
        if (timer) { clearInterval(timer); timer = 0; }
        if (ctx) ctx.suspend().catch(() => { /* 止められなくても 遊びは 続く */ });
        state.running = false;
      }
    }
    button.addEventListener('click', () => {
      state.on = !state.on;
      try { window.localStorage.setItem(key, state.on ? '1' : '0'); } catch (error) { /* 保存できなくても 切りかえは 効く */ }
      syncSfx(config.id);
      paint();
      apply();
    });
    // 音は 人が さわってから 鳴らす（ブラウザの きまり）。さわった ことを 横で 聞く だけで、タップ・傾きの 許可は じゃましない
    const unlock = () => { if (state.on) apply(); };
    for (const type of ['pointerup', 'click', 'keydown']) document.addEventListener(type, unlock, { passive: true });
    document.addEventListener('visibilitychange', () => { if (ctx) apply(); });
  }

  function startArt(config, festivals) {
    const baseCanvas = document.getElementById('pxCanvas');
    if (!baseCanvas) return;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.id = config.id + 'Matsuri';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated';
    baseCanvas.after(canvas);
    const shared = window.nsgEditionPhotoDots;

    function frame() {
      requestAnimationFrame(frame);
      const pixel = window.nishioPixel;
      if (!pixel?.tileToClient || !pixel?.toTile || document.hidden) return;
      const rect = baseCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      if (canvas.width !== baseCanvas.width) canvas.width = baseCanvas.width;
      if (canvas.height !== baseCanvas.height) canvas.height = baseCanvas.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      state.art = [];
      if (pixel.worldMode) return;
      const tileSize = Math.abs(pixel.tileToClient(1, 0).x - pixel.tileToClient(0, 0).x);
      if (!(tileSize > 2)) return;
      const scaleX = canvas.width / rect.width, scaleY = canvas.height / rect.height;
      const size = Math.min(tileSize * ART_TILES * scaleX, tileSize * ART_TILES * scaleY);
      const demo = shared?.demoBox ? shared.demoBox(document.getElementById('tapDemo')) : null;
      const demoBox = demo && [(demo[0] - rect.left) * scaleX, (demo[1] - rect.top) * scaleY, (demo[2] - rect.left) * scaleX, (demo[3] - rect.top) * scaleY];
      for (const f of festivals) {
        f.tile ??= pixel.toTile(f.lat, f.lng);
        const point = pixel.tileToClient(f.tile.x + ART_DX, f.tile.y + ART_DY);
        const left = (point.x - rect.left) * scaleX - size / 2, top = (point.y - rect.top) * scaleY - size;
        if (left > canvas.width || left + size < 0 || top > canvas.height || top + size < 0) continue;
        // 手本の 指と「タップ！」の 札に かぶる 間は 出さない
        if (demoBox && shared.overlaps([left, top, left + size, top + size], demoBox)) continue;
        if (drawArt(ctx, f.art, left, top, size)) state.art.push({ id: f.id, left, top, size });
      }
    }
    requestAnimationFrame(frame);
  }

  // config：window.NSG_MATSURI（{ id, sources, list, tune }）。名所の 座標は <版>-go/spots.json から とる（表に 座標を 写さない）
  async function start(config) {
    if (!config || typeof config.id !== 'string' || !/^[a-z]+$/.test(config.id) || window.NSG_EDITION?.id !== config.id) return;
    state.id = config.id;
    // 前に 🔇 に した 人：名所の 読みこみ（下の fetch）を 待たずに、効果音も 切って おく（読みこみが おそい・来ない ときも）
    try { state.on = window.localStorage.getItem(config.id + '-go:bgm') !== '0'; } catch (error) { state.on = true; }
    syncSfx(config.id);
    let spots = [];
    try {
      const response = await fetch(config.id + '-go/spots.json');
      if (response.ok) spots = (await response.json()).spots || [];
    } catch (error) { /* 名所が 読めなくても、ふだんの 曲は 鳴らせる */ }
    const festivals = [];
    for (const f of config.list || []) {
      const spot = spots.find(s => s.id === f.spot);
      if (!spot || !ART[f.art] || !Number.isFinite(spot.lat) || !Number.isFinite(spot.lng)) continue;
      if (festivals.some(g => g.spot === f.spot)) continue;   // 1つの 名所に 絵は 1つ
      festivals.push({ id: f.id, spot: f.spot, art: f.art, lat: spot.lat, lng: spot.lng });
    }
    startArt(config, festivals);
    startSound(config, festivals);
  }

  window.nsgEditionMatsuri = {
    NEAR, FAR, AHEAD, STEPS, ART, PAL, excitement, planSteps, thisMonth, atSpot, validTune, stepEvents, songEvents, stepSeconds, drawArt,
    get state() { return { ...state, art: state.art.map(a => ({ ...a })) }; },
    start: config => start(config).catch(() => { /* おまつりが 出せなくても、地図は そのまま 使える */ }),
  };
  if (window.NSG_MATSURI) window.nsgEditionMatsuri.start(window.NSG_MATSURI);
})();
