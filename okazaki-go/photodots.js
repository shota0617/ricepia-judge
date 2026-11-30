// 西尾版の写真ドットと同じ座標変換で、岡崎版の名所に写真を重ねる。
(() => {
  'use strict';

  const normalize = name => name.replace(/[\s　]+/g, '').replace(/ヶ/g, 'ケ').replace(/ヵ/g, 'カ');
  const parenthetical = /（[^）]*）|\([^)]*\)/g;
  const directory = 'okazaki-go/';

  function matchPhotos(list, spots, inPlay) {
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

    const pins = new Map();
    const counts = new Map();
    for (const photo of list) {
      if (!photo || typeof photo.name !== 'string' || typeof photo.file !== 'string'
          || !/^[a-z0-9_-][a-z0-9_.-]*\.(png|webp|jpe?g|gif)$/i.test(photo.file)
          || pins.has(photo.file)) continue;
      const name = normalize(photo.name).replace(/(?:（岡崎市）|\(岡崎市\))$/, '');
      const matches = places.get(name);
      if (!matches || matches.length !== 1) continue;
      const { lat, lng } = matches[0];
      if (!inPlay(lat, lng)) continue;

      const key = lat + ',' + lng;
      const index = counts.get(key) || 0;
      counts.set(key, index + 1);
      pins.set(photo.file, { file: photo.file, lat, lng, dx: (index % 3) * 1.5, dy: -Math.floor(index / 3) * 1.6 });
    }
    return [...pins.values()];
  }

  function startOverlay(base, pins) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.id = 'okazakiPhotoDots';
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
      const width = tileSize * 3.4 * scaleX;
      const height = tileSize * 3.4 * scaleY;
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
    if (!base || window.NSG_EDITION?.id !== 'okazaki' || !game?.inPlay) return;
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
