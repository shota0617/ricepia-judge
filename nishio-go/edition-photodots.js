// さんぽGO の 版（安城・碧南・岡崎）の 写真ドット：西尾版と 同じ 座標変換で、版の 名所の 上に 写真を 重ねる。
// 前は 版ごとに 同じ 125行の 写しが 3本 あった（ちがいは 置き場・版の 名前・市の 名前 だけ）。ここ 1本に まとめ、
// 版の <版>-go/photodots.js は ちがい だけを start() に 渡す（2026-12-03 設計の 見直し 3番）。
// 置き場の 決め方は 2段（設計の 見直し 4番。西尾版と 同じ 順）：
//   ① 写真の 名前が 名所の 名前と ぴったり 同じ（かっこ書きを のぞいた 形も）で、名所 ちょうど 1つに 当たる
//   ② ①で 決まらなかった 写真 だけ、座標の 表（<版>-go/photodot-places.json。{ "ファイル名": [緯度, 経度] }）に ある 座標へ 置く
// 西尾版の あいまい照合（部分一致）は 入れない：同じ 名前の 施設が ほかの 市に ある とき、まちがった 所に 置かない ため。
// 1か所に 出す 枚数（STACK_MAX）・写真の 大きさ（PHOTO_TILES）・日ごとの 回し方は 西尾版（nishio-go/photodots.js）と 同じ。
// そろって いる ことは tests/test_edition_photodots_shared.py が 見はる
(() => {
  'use strict';

  const normalize = name => name.replace(/[\s　]+/g, '').replace(/ヶ/g, 'ケ').replace(/ヵ/g, 'カ');
  const parenthetical = /（[^）]*）|\([^)]*\)/g;

  const STACK_MAX = 4;
  const PHOTO_TILES = 8.5;   // 写真の 1枚の 大きさ（マス）。前は 6.8。「一目でわかるドット絵に・大きく」（店主 2026-12-02/03）で さらに拡大
  const dayNumber = () => Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);   // 日本時間の 日の 通し番号

  // 絵の ファイル名：フォルダを またぐ 名前（/ や \・先頭の 点）と 絵で ない ものは 使わない。
  // 前は 英数の 名前 だけ 通して いたので、ほかの 字の 名前（Anjō… など）の 写真は 登録されて いても だまって 地図に 出なかった
  const safeFile = file => typeof file === 'string' && !/[\/\\\u0000-\u001f]/.test(file) && !file.startsWith('.')
    && /\.(png|webp|jpe?g|gif)$/i.test(file) && file.length <= 200;
  const fileURL = (directory, file) => directory + 'photodots/' + encodeURIComponent(file);
  // 小さい 絵（photodots-s/<名前>.webp・長い 辺 480px）。もとの 絵が 大きい 版（岡崎：1枚 平均 250KB）だけ 使う。読めなければ もとの 絵
  const smallURL = (directory, file) => directory + 'photodots-s/' + encodeURIComponent(String(file).replace(/\.[^.]+$/, '')) + '.webp';

  // options：{ citySuffix: 名前の おわりの「（安城市）」などを 落とす 正規表現, places: 座標の 表 }
  function matchPhotos(list, spots, inPlay, day = dayNumber(), options = {}) {
    const citySuffix = options.citySuffix instanceof RegExp ? options.citySuffix : null;
    const table = options.places && typeof options.places === 'object' && !Array.isArray(options.places) ? options.places : null;
    const places = new Map();
    for (const spot of spots) {
      if (!spot || typeof spot.name !== 'string' || !Number.isFinite(spot.lat) || !Number.isFinite(spot.lng)) continue;
      const keys = new Set([normalize(spot.name), normalize(spot.name.replace(parenthetical, ''))]);
      for (const key of keys) {
        if (!key) continue;
        if (!places.has(key)) places.set(key, []);
        places.get(key).push(spot);
      }
    }

    // 1か所に 何十枚も 積むと、道と まわりの 名所を かくして しまう（岡崎城 98枚で 33段に なった。店主「問題を修正」2026-12-01）。
    // 地図に 出すのは 1か所 STACK_MAX 枚（2列 × 2段）まで。写真は 特大（マス 6.8個分）。それより 多い 名所は、日ごとに 出す 写真を 1枚ずつ ずらして 順番に 回す。
    // 出さない 写真も 一覧（photodots.html）には 出る
    const seen = new Set();
    const groups = new Map();
    for (const photo of list) {
      if (!photo || typeof photo.name !== 'string' || !safeFile(photo.file) || seen.has(photo.file)) continue;
      const full = normalize(photo.name);
      const name = citySuffix ? full.replace(citySuffix, '') : full;
      const matches = places.get(name);
      let lat, lng;
      if (matches && matches.length === 1) ({ lat, lng } = matches[0]);
      else {
        // 名前で 決まらない 写真 だけ、座標の 表を 見る（名前で 決まった 写真は 動かさない）
        const at = table && Object.prototype.hasOwnProperty.call(table, photo.file) ? table[photo.file] : null;
        if (!Array.isArray(at) || at.length !== 2 || !Number.isFinite(at[0]) || !Number.isFinite(at[1])) continue;
        [lat, lng] = at;
      }
      if (!inPlay(lat, lng)) continue;
      seen.add(photo.file);
      const key = lat + ',' + lng;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ file: photo.file, lat, lng, name: photo.name });
    }
    // ご当地カード（gotouchi-cards.js）用：all が 立って いれば、置けた 写真を ぜんぶ（かさねの ずれ なし・名前 つき）返す。地図に 出す 写真（下）は 変えない
    if (options.all === true) return [...groups.values()].flat().map(g => ({ file: g.file, lat: g.lat, lng: g.lng, name: g.name, dx: 0, dy: 0 }));
    const pins = [];
    for (const group of groups.values()) {
      const total = group.length;
      const start = total > STACK_MAX ? ((day % total) + total) % total : 0;
      for (let index = 0; index < Math.min(total, STACK_MAX); index++) {
        const { file, lat, lng } = group[(start + index) % total];
        pins.push({ file, lat, lng, dx: (index % 2) * 3.0, dy: -Math.floor(index / 2) * 3.2 });
      }
    }
    return pins;
  }

  // 同時に 画面へ 出す 写真は、いま いる 所から いちばん 近い 1枚 だけ（西尾版の 店主指示 2026-12-02 と 同じ：大きな 写真が 何枚も 重なって 地図を おおって いた。
  // 版では はじまりの 駅に 4枚 かたまって、はじめての 行き先の 絵と 輪・「タップ！」の 手本に かぶって いた。2026-12-03 設計の 見直し 8番）。
  // 積み重ねの ずれ（dx, dy）も 入れた 位置で 選ぶ。置き場（matchPhotos）は 変えない
  function nearestPin(pins, x, y) {
    let best = null, bestD2 = Infinity;
    for (const pin of pins || []) {
      if (!pin || !pin.tile) continue;
      const d2 = (pin.tile.x + (pin.dx || 0) - x) ** 2 + (pin.tile.y + (pin.dy || 0) - y) ** 2;
      if (d2 < bestD2) { bestD2 = d2; best = pin; }
    }
    return best;
  }
  // 写真の 描く 大きさ（canvas の px）。マス 6.8個分が 基本。画面を おおわない よう はば 45%・高さ 60% まで（西尾版と 同じ）。正方形の まま
  const PHOTO_MAX_W = 0.55, PHOTO_MAX_H = 0.68;   // 画面を 覆いすぎない 上限（幅 55%・高さ 68%）。スマホでも 写真の 大きさが 効くように 緩めた
  function photoPx(tileSize, scaleX, scaleY, canvasWidth, canvasHeight) {
    const size = Math.min(tileSize * PHOTO_TILES * scaleX, tileSize * PHOTO_TILES * scaleY, canvasWidth * PHOTO_MAX_W, canvasHeight * PHOTO_MAX_H);
    return { w: size, h: size };
  }
  // 手本の 指（#tapDemo）と「タップ！」の 札の しめる 四角（画面の 点）。出て いなければ null。
  // 札は CSS の ::after なので、大きさは nishio-go/style.css の #tapDemo.first（ふつう 96×32・大きい 形 146×58）から とる。押す 動きと 輪の ぶん 16px 広げる
  function demoBox(el) {
    if (!el || el.hidden) return null;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    const box = [r.left - 16, r.top - 16, r.right + 16, r.bottom + 16];
    const has = name => el.classList.contains(name);
    if (!has('first')) return box;
    const label = has('big') ? { w: 146, h: 58, gap: 8, below: 66 } : { w: 96, h: 32, gap: 4, below: 46 };
    const middle = (r.left + r.right) / 2;
    if (has('lr')) box[2] = Math.max(box[2], r.right + label.gap + label.w);
    else if (has('ll')) box[0] = Math.min(box[0], r.left - label.gap - label.w);
    else {
      box[0] = Math.min(box[0], middle - label.w / 2);
      box[2] = Math.max(box[2], middle + label.w / 2);
      if (has('dn')) box[1] = Math.min(box[1], r.bottom - label.below - label.h);
      else box[3] = Math.max(box[3], r.top + label.below + label.h);
    }
    return box;
  }
  const overlaps = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

  function startOverlay(base, pins, id, directory, small) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.id = id + 'PhotoDots';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated';
    base.after(canvas);

    function frame() {
      requestAnimationFrame(frame);
      const pixel = window.nishioPixel;
      if (!pixel?.tileToClient || !pixel?.toTile || document.hidden) return;
      const rect = base.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      if (canvas.width !== base.width) canvas.width = base.width;
      if (canvas.height !== base.height) canvas.height = base.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const roll = pixel.roll;
      if (pixel.worldMode || !roll || roll.x == null || roll.y == null) return;
      const tileSize = Math.abs(pixel.tileToClient(1, 0).x - pixel.tileToClient(0, 0).x);
      if (!(tileSize > 2)) return;
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const { w: width, h: height } = photoPx(tileSize, scaleX, scaleY, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = false;

      // 近くの 写真の 読みこみ だけ 先に すすめる（出すのは その 中の 1枚）
      const ready = [];
      for (const pin of pins) {
        if (window.nsgCardGot && window.nsgCardGot(pin.file)) continue;   // 取った カードの ドット絵は 出さない（店主 2026-12-08）
        pin.tile ??= pixel.toTile(pin.lat, pin.lng);
        if ((pin.tile.x + pin.dx - roll.x) ** 2 + (pin.tile.y + pin.dy - roll.y) ** 2 > 80 ** 2) continue;
        if (!pin.image) {
          pin.image = new Image();
          if (small) { const img = pin.image, full = fileURL(directory, pin.file); img.onerror = () => { img.onerror = null; img.src = full; }; img.src = smallURL(directory, pin.file); }
          else pin.image.src = fileURL(directory, pin.file);
        }
        if (pin.image.complete && pin.image.naturalWidth) ready.push(pin);
      }
      if (window.nsgCardsOn) return;   // ご当地カードの 印が 出て いる 間は 写真を 出さない（西尾の photodots.js と 同じ。店主 2026-12-10）
      const pin = nearestPin(ready, roll.x, roll.y);
      if (!pin) return;
      const point = pixel.tileToClient(pin.tile.x + pin.dx - 0.5, pin.tile.y + pin.dy - 0.5);
      const left = (point.x - rect.left) * scaleX - width / 2;
      const top = (point.y - rect.top) * scaleY - height;
      const pad = width * 0.05;
      if (left > canvas.width || left + width < 0 || top > canvas.height || top + height < 0) return;
      // 手本の 指と「タップ！」の 札に かぶる 間は 出さない（はじめての 人が 次に 何を するか を かくさない）
      const demo = demoBox(document.getElementById('tapDemo'));
      if (demo) {
        const box = [(demo[0] - rect.left) * scaleX, (demo[1] - rect.top) * scaleY, (demo[2] - rect.left) * scaleX, (demo[3] - rect.top) * scaleY];
        if (overlaps([left - pad, top - pad, left + width + pad, top + height + pad], box)) return;
      }
      ctx.fillStyle = '#fff';
      ctx.fillRect(left - pad, top - pad, width + 2 * pad, height + 2 * pad);
      ctx.drawImage(pin.image, left, top, width, height);
    }
    requestAnimationFrame(frame);
  }

  // 版の ちがい だけを 受けとって 始める。config：{ id: 版の 名前, directory: 置き場（'<版>-go/'）, citySuffix }
  async function start(config) {
    const { id, directory, citySuffix } = config || {}, small = !!(config && config.small === true);
    if (typeof id !== 'string' || !/^[a-z]+$/.test(id) || directory !== id + '-go/') return;
    window.nsgEditionPhotoDots.config = { id, directory, citySuffix };   // ご当地カード（gotouchi-cards.js）が 同じ 決め方で 置く ため
    window.nsgEditionPhotoDots.small = small;   // 小さい 絵（photodots-s）を 先に 読む 版か（カードも 同じ 絵を 使う）
    const base = document.getElementById('pxCanvas');
    const game = window.nishioGo;
    if (!base || window.NSG_EDITION?.id !== id || !game?.inPlay) return;
    const read = async file => {
      try {
        const response = await fetch(directory + file);
        return response.ok ? await response.json() : null;
      } catch (error) { return null; }
    };
    const list = await read('photodots.json');
    if (!Array.isArray(list) || !list.length) return;
    const data = await read('spots.json');
    if (!Array.isArray(data?.spots)) return;
    const places = await read('photodot-places.json');   // 無い・読めない ときは 名前 だけで 決める
    const pins = matchPhotos(list, data.spots, game.inPlay, dayNumber(), { citySuffix, places });
    if (pins.length) startOverlay(base, pins, id, directory, small);
  }

  window.nsgEditionPhotoDots = {
    matchPhotos, safeFile, fileURL, smallURL, normalize, STACK_MAX, PHOTO_TILES, nearestPin, photoPx, demoBox, overlaps,
    start: config => start(config).catch(() => { /* 写真データを読めなくても、地図はそのまま使える。 */ }),
  };
})();
