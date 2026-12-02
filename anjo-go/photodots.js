// 西尾版の写真ドットと同じ座標変換で、安城版の名所に写真を重ねる。
(() => {
  'use strict';

  const normalize = name => name.replace(/[\s　]+/g, '').replace(/ヶ/g, 'ケ').replace(/ヵ/g, 'カ');
  const parenthetical = /（[^）]*）|\([^)]*\)/g;
  const directory = 'anjo-go/';

  const STACK_MAX = 4;
  const PHOTO_TILES = 6.8;   // 写真の 1枚の 大きさ（マス）。前は 3.4。「小さすぎるので 特大に 配置」（店主 2026-12-01）で 2倍に
  const dayNumber = () => Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);   // 日本時間の 日の 通し番号

  function matchPhotos(list, spots, inPlay, day = dayNumber()) {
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

    // 1か所に 何十枚も 積むと、道と まわりの 名所を かくして しまう（ほかの版で 1か所 98枚・33段に なった。店主「問題を修正」2026-12-01）。
    // 地図に 出すのは 1か所 STACK_MAX 枚（2列 × 2段）まで。写真は 特大（マス 6.8個分）。それより 多い 名所は、日ごとに 出す 写真を 1枚ずつ ずらして 順番に 回す。
    // 出さない 写真も 一覧（photodots.html）には 出る
    const seen = new Set();
    const groups = new Map();
    for (const photo of list) {
      if (!photo || typeof photo.name !== 'string' || typeof photo.file !== 'string'
          || !/^[\p{L}\p{N}_-][\p{L}\p{M}\p{N}_.-]*\.(png|webp|jpe?g|gif)$/iu.test(photo.file)
          || seen.has(photo.file)) continue;
      const name = normalize(photo.name).replace(/(?:（安城市）|\(安城市\))$/, '');
      const matches = places.get(name);
      if (!matches || matches.length !== 1) continue;
      const { lat, lng } = matches[0];
      if (!inPlay(lat, lng)) continue;
      seen.add(photo.file);
      const key = lat + ',' + lng;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ file: photo.file, lat, lng });
    }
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

  function startOverlay(base, pins) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.id = 'anjoPhotoDots';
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
      const width = tileSize * PHOTO_TILES * scaleX;
      const height = tileSize * PHOTO_TILES * scaleY;
      ctx.imageSmoothingEnabled = false;

      for (const pin of pins) {
        const tile = pin.tile ??= pixel.toTile(pin.lat, pin.lng);
        const x = tile.x + pin.dx;
        const y = tile.y + pin.dy;
        if ((x - roll.x) ** 2 + (y - roll.y) ** 2 > 80 ** 2) continue;
        const point = pixel.tileToClient(x - 0.5, y - 0.5);
        const left = (point.x - rect.left) * scaleX - width / 2;
        const top = (point.y - rect.top) * scaleY - height;
        const pad = width * 0.05;
        if (left > canvas.width || left + width < 0 || top > canvas.height || top + height < 0) continue;
        if (!pin.image) {
          pin.image = new Image();
          pin.image.src = directory + 'photodots/' + pin.file;
        }
        if (!pin.image.complete || !pin.image.naturalWidth) continue;
        ctx.fillStyle = '#fff';
        ctx.fillRect(left - pad, top - pad, width + 2 * pad, height + 2 * pad);
        ctx.drawImage(pin.image, left, top, width, height);
      }
    }
    requestAnimationFrame(frame);
  }

  async function init() {
    const base = document.getElementById('pxCanvas');
    const game = window.nishioGo;
    if (!base || window.NSG_EDITION?.id !== 'anjo' || !game?.inPlay) return;
    const read = async file => {
      const response = await fetch(directory + file);
      return response.ok ? response.json() : null;
    };
    const list = await read('photodots.json');
    if (!Array.isArray(list) || !list.length) return;
    const data = await read('spots.json');
    if (!Array.isArray(data?.spots)) return;
    const pins = matchPhotos(list, data.spots, game.inPlay);
    if (pins.length) startOverlay(base, pins);
  }

  init().catch(() => { /* 写真データを読めなくても、地図はそのまま使える。 */ });
})();
