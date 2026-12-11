// リポジトリのルートで python3 -m http.server 8000 を起動してから実行する。
// node tests/okazaki_spot_routes.js
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { items } = require('../nishio-go/osm-spots.json');

const url = new URL(process.argv[2] || 'http://127.0.0.1:8000/okazaki-go.html');
const entranceNodes = {
  'f-okazaki-castle': 'n7087977591',
  'f-okazaki-park': 'n11021246057',
  'f-okazaki-kakukyu': 'n4607823909',
  'f-okazaki-iga-hachimangu': 'n7792541274',
  'f-okazaki-daijuji': 'n4582212648',
  'f-okazaki-rokusho-jinja': 'n7682725884',
  'f-okazaki-takisanji': 'n4597258714',
  'f-okazaki-fujikawa-shuku': 'n4615750590',
  'f-okazaki-higashi-okazaki-sta': 'n8108665365',
};

async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    // 地形と道はリポジトリに焼き込まれた地図を使う。
    await page.route('**/*', route =>
      new URL(route.request().url()).origin === url.origin ? route.continue() : route.abort());
    await page.goto(url.href);
    await page.waitForFunction(() => window.nishioPixel?.maze.playing() && window.nishioGo.spots.length);

    const spots = await page.evaluate(() => nishioGo.spots);
    assert.ok(spots.length <= 12);
    const failures = [];
    for (const spot of spots) {
      try {
        const entrance = items.find(item => item[0] === entranceNodes[spot.id]);
        assert.ok(entrance, `${spot.name} の入口の OSM ノード`);
        const [, , , lat, lng] = entrance;
        await page.selectOption('#destination', spot.id, { timeout: 5000 });
        await page.waitForFunction(id => nishioPixel.routeOf() === id, spot.id, { timeout: 25000 });
        const result = await page.evaluate(({ lat, lng }) => {
          const game = nishioGo;
          const pixel = nishioPixel;
          const maze = pixel.maze;
          const path = maze.routePath();
          const [endX, endY] = path.at(-1);
          const { x, y, vx, vy } = pixel.roll;
          const open = path.slice(1).every(([cx, cy], i) => {
            const [px, py] = path[i];
            return Math.abs(cx - px) + Math.abs(cy - py) === 1 && maze.open(px, py, cx - px, cy - py);
          });
          let arrival = false;
          try {
            // 終点の通路から、名所と入口の両方が到着半径に入るか確かめる。
            for (let dy = 0.125; dy < maze.K && !arrival; dy += 0.25) {
              for (let dx = 0.125; dx < maze.K && !arrival; dx += 0.25) {
                const tx = endX * maze.K + dx;
                const ty = endY * maze.K + dy;
                if (pixel.blockedAt(tx, ty)) continue;
                pixel.rollPut(tx, ty);
                const radius = game.reachOf(game.guide);
                arrival = game.dist(game.me, game.guide) <= radius
                  && game.dist(game.me, { lat, lng }) <= radius;
              }
            }
          } finally {
            pixel.rollPut(x, y, vx, vy);
          }
          return { steps: path.length - 1, open, arrival, inside: game.inPlay(lat, lng) };
        }, { lat, lng });
        assert.ok(result.steps > 0 && result.open && result.arrival && result.inside,
          `${spot.name} の経路: ${JSON.stringify(result)}`);
        assert.deepEqual([spot.lat, spot.lng], [lat, lng], `${spot.name} の入口座標`);
        console.log(`${spot.name}: ${result.steps} マス`);
      } catch (error) {
        failures.push(`${spot.name}: ${error.message}`);
      }
    }
    const missing = Object.keys(entranceNodes).filter(id => !spots.some(spot => spot.id === id));
    if (missing.length) failures.push(`行き先にない名所: ${missing.join(', ')}`);
    assert.deepEqual([...errors, ...failures], []);
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
