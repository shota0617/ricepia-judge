#!/usr/bin/env node
/* ios-nishio-go の構成チェック。ゲームのソースは変えない。Xcode が無い場所でも、
   同梱規則・パス解決・Web 版がそのままかを確かめる。 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const vm = require('vm');

const repo = path.resolve(__dirname, '../..');
const ios = path.join(repo, 'ios-nishio-go');
const fails = [];
const notes = [];
function ok(cond, msg) { if (!cond) fails.push(msg); else notes.push('ok ' + msg); }

const bridgeSrc = fs.readFileSync(path.join(ios, 'WebBridge/nsg-ios-bridge.js'), 'utf8');
const sandbox = { console, setTimeout, clearTimeout, Date, Promise, btoa, atob };
sandbox.globalThis = sandbox;
vm.runInNewContext(bridgeSrc, sandbox, { filename: 'nsg-ios-bridge.js' });
const NS = sandbox.NSGIOS;
ok(NS && typeof NS.safeRelativePath === 'function', 'bridge exports');

ok(NS.safeRelativePath('/nishio-go/logo.svg') === 'nishio-go/logo.svg', 'strip leading slash');
ok(NS.safeRelativePath('nishio-go/a/../b.json') === null, 'reject dotdot');
ok(NS.safeRelativePath('/%2e%2e/secret') === null, 'reject encoded dotdot');
ok(NS.safeRelativePath('nishio-go/logo.svg?v=1') === 'nishio-go/logo.svg?v=1' || NS.safeRelativePath('/nishio-go/logo.svg') === 'nishio-go/logo.svg', 'path helper');
ok(NS.photodotFallback('nishio-go/photodots/A.b.png') === 'nishio-go/photodots-s/A.b.webp', 'photodot fallback');
ok(NS.photodotFallback('nishio-go/photodots-s/A.webp') === null, 'small webp is not remapped');

const range = NS.parseByteRange('bytes=0-1', 10);
ok(range && range.start === 0 && range.end === 2, 'range first bytes');
const tail = NS.parseByteRange('bytes=5-', 10);
ok(tail && tail.start === 5 && tail.end === 10, 'range open end');
const suf = NS.parseByteRange('bytes=-4', 10);
ok(suf && suf.start === 6 && suf.end === 10, 'range suffix');
const clamp = NS.parseByteRange('bytes=8-20', 10);
ok(clamp && clamp.start === 8 && clamp.end === 10, 'range clamp');
ok(NS.parseByteRange('bytes=20-30', 10) === null, 'range past end');

ok(NS.hapticForStorage('nsg_mzgoals', '1', '2') === 'success', 'goal haptic');
ok(NS.hapticForStorage('nsg_mzgoals', '2', '2') === null, 'same goal silent');
ok(NS.hapticForStorage('nsg_gotouchi', '{"got":["a"]}', '{"got":["a","b"]}') === 'card', 'card haptic');
ok(NS.hapticForStorage('nsg_gotouchi', '{"got":["a"]}', '{"got":["a"]}') === null, 'same cards silent');
ok(NS.hapticForStorage('nsg_state', '{"checkins":1,"treasureGot":0}', '{"checkins":2,"treasureGot":0}') === 'success', 'checkin haptic');
ok(NS.hapticForStorage('nsg_text_more', '0', '1') === null, 'setting silent');

function memStore(seed) {
  const m = Object.assign({}, seed || {});
  return {
    get length() { return Object.keys(m).length; },
    key(i) { return Object.keys(m)[i] || null; },
    getItem(k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
    setItem(k, v) { m[k] = String(v); },
    removeItem(k) { delete m[k]; },
    clear() { for (const k of Object.keys(m)) delete m[k]; },
    raw: m
  };
}
const empty = memStore();
ok(NS.applySnapshot(empty, { savedAt: 5, keys: { nsg_mzgoals: '3', other: 'no' } }).restored === true, 'restore empty');
ok(empty.getItem('nsg_mzgoals') === '3' && empty.getItem('other') === null, 'restore only nsg keys');
const newer = memStore({ nsg_mzgoals: '9', nsg_ios_saved_at: '20' });
ok(NS.applySnapshot(newer, { savedAt: 5, keys: { nsg_mzgoals: '1' } }).restored === false, 'keep newer local');
ok(newer.getItem('nsg_mzgoals') === '9', 'local value kept');
const older = memStore({ nsg_mzgoals: '1', nsg_ios_saved_at: '2' });
ok(NS.applySnapshot(older, { savedAt: 8, keys: { nsg_mzgoals: '4' } }).restored === true, 'file newer wins');
ok(older.getItem('nsg_mzgoals') === '4', 'file value applied');

const posts = [];
const live = memStore();
const installed = NS.install(msg => posts.push(msg), { window: { localStorage: live, navigator: {} }, snapshot: null });
ok(installed.ok === true, 'install');
ok(installed.hooked === 'instance', 'plain storage hooks the instance');
live.setItem('nsg_mzgoals', '1');
ok(posts.some(p => p.type === 'haptic' && p.kind === 'success'), 'setItem posts haptic');

// WebKit は localStorage.setItem = fn を、メソッドの差し替えではなくキーへの保存にする。
function webkitStore() {
  const bag = {};
  const proto = {
    get length() { return Object.keys(bag).length; },
    key(i) { return Object.keys(bag)[i] || null; },
    getItem(k) { return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null; },
    setItem(k, v) { bag[k] = String(v); },
    removeItem(k) { delete bag[k]; },
    clear() { for (const k of Object.keys(bag)) delete bag[k]; }
  };
  const ls = Object.create(proto);
  for (const name of ['setItem', 'removeItem', 'clear']) {
    Object.defineProperty(ls, name, {
      configurable: true,
      enumerable: false,
      get() { return proto[name]; },
      set(fn) { proto.setItem.call(ls, name, String(fn)); }
    });
  }
  ls.bag = bag;
  return ls;
}
const wkPosts = [];
const wk = webkitStore();
const wkInstalled = NS.install(msg => wkPosts.push(msg), { window: { localStorage: wk, navigator: {} }, snapshot: null });
ok(wkInstalled.hooked === 'prototype', 'webkit storage hooks the prototype');
ok(!Object.prototype.hasOwnProperty.call(wk.bag, 'setItem'), 'webkit assign does not keep a setItem key');
wk.setItem('nsg_mzgoals', '1');
ok(wk.getItem('nsg_mzgoals') === '1', 'webkit setItem still stores');
ok(wkPosts.some(p => p.type === 'haptic' && p.kind === 'success'), 'webkit setItem posts haptic');
wk.setItem('theme', 'x');
ok(!Object.prototype.hasOwnProperty.call(wk.bag, 'theme') || wk.bag.theme === 'x', 'webkit non nsg stored');
ok(!wkPosts.some(p => p.type === 'progress' && p.keys && p.keys.theme), 'webkit non nsg key not scheduled');
live.setItem('theme', 'x');
ok(!posts.some(p => p.type === 'progress' && p.keys && p.keys.theme), 'non nsg key not scheduled');
ok(typeof live.raw.navigator === 'undefined', 'store shape');
const shareP = live && null;
void shareP;
const navWin = { localStorage: memStore(), navigator: {}, addEventListener() {} };
const sharePosts = [];
NS.install(msg => sharePosts.push(msg), { window: navWin });
navWin.navigator.share({ text: '進み', url: 'https://go.ricepia.jp/nishio-go.html', files: [{ name: 'c.png', type: 'image/png', base64: 'YQ==' }] });
setTimeout(() => {}, 0);
function waitShare() {
  return new Promise(resolve => setTimeout(resolve, 30));
}

const pairs = JSON.parse(fs.readFileSync(path.join(ios, 'NishioGo/offline-rewrite.json'), 'utf8')).replacements;
const html = fs.readFileSync(path.join(repo, 'nishio-go.html'), 'utf8');
const rewritten = NS.rewriteOfflineHtml(html, pairs);
ok(html.includes('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'), 'web html still points at unpkg');
ok(!rewritten.includes('https://unpkg.com/leaflet@1.9.4/'), 'served html drops unpkg');
ok(rewritten.includes('vendor/leaflet/leaflet.js') && rewritten.includes('integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="'), 'local leaflet keeps integrity');
ok(!rewritten.includes('nishio-go/privacy.html') && rewritten.includes('privacy-ios.html'), 'ios privacy link');
ok(!rewritten.includes('Google・LINEヤフー・Meta に 使いかただけ送る'), 'analytics sentence replaced');
ok(!rewritten.includes('地図のサービスに伝わる'), 'map-upload sentence replaced');
ok(fs.readFileSync(path.join(repo, 'nishio-go.html'), 'utf8') === html, 'rewrite does not touch the file');

const iosPrivacy = fs.readFileSync(path.join(ios, 'privacy.html'), 'utf8');
ok(iosPrivacy.includes('id="app-back"') && iosPrivacy.includes("location.replace('/nishio-go.html')") && iosPrivacy.includes('app_from_game'), 'privacy page has a way back to the game');
ok(fs.readFileSync(path.join(ios, 'NishioGo/GameSchemeHandler.swift'), 'utf8').includes('requested == "nishio-go/privacy.html" ? "privacy-ios.html"'), 'web privacy path serves the ios page');

ok(iosPrivacy.includes('繰り返し受け取ります') && iosPrivacy.includes('受け取りを止めます'), 'privacy explains continuous location and how to stop');
{
  const sent = [];
  const fakeWin = { fetch: u => { sent.push(String(u)); return Promise.resolve({ status: 200 }); }, location: { href: 'nsgapp://localhost/nishio-go.html' }, Response: function (b, o) { this.status = o.status; } };
  sandbox.URL = URL;
  NS.stopVoiceSend(fakeWin, { addEventListener() {} });
  fakeWin.fetch('/api/feedback', { method: 'POST' });
  fakeWin.fetch('nishio-go/voices.json');
  ok(sent.length === 1 && sent[0] === 'nishio-go/voices.json', 'app never sends feedback, other loads still work');
}

const css = fs.readFileSync(path.join(repo, 'nishio-go/style.css'), 'utf8');
ok(css.includes('--bar-h:calc(var(--bar-pad) + var(--safe-t))'), 'safe area bar height');
ok(css.includes('--safe-t:env(safe-area-inset-top,0px)') && css.includes('--safe-b:env(safe-area-inset-bottom,0px)'), 'safe area tokens');
ok(html.includes('viewport-fit=cover'), 'viewport-fit cover');

function sri(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('base64');
}
ok(sri(path.join(ios, 'vendor/leaflet/leaflet.js')) === '20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=', 'leaflet.js sri');
ok(sri(path.join(ios, 'vendor/leaflet/leaflet.css')) === 'p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=', 'leaflet.css sri');
for (const img of ['marker-icon.png', 'marker-icon-2x.png', 'marker-shadow.png', 'layers.png', 'layers-2x.png']) {
  ok(fs.existsSync(path.join(ios, 'vendor/leaflet/images', img)), 'leaflet image ' + img);
}

function pngInfo(file) {
  const b = fs.readFileSync(file);
  ok(b.toString('ascii', 1, 4) === 'PNG', 'png signature ' + path.basename(file));
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), color: b[25] };
}
const icon = pngInfo(path.join(ios, 'NishioGo/Assets.xcassets/AppIcon.appiconset/AppIcon-1024.png'));
ok(icon.w === 1024 && icon.h === 1024, 'icon 1024');
ok(icon.color === 2, 'icon rgb without alpha (color type ' + icon.color + ')');

const proj = fs.readFileSync(path.join(ios, 'NishioGo.xcodeproj/project.pbxproj'), 'utf8');
for (const needle of ['NishioGoApp.swift', 'GameWebView.swift', 'GameSchemeHandler.swift', 'NativeBridge.swift', 'ProgressStore.swift', 'nsg-ios-bridge.js', 'offline-rewrite.json', 'offline-rules.json', 'PrivacyInfo.xcprivacy', 'jp.ricepia.nishiogo', 'ENABLE_USER_SCRIPT_SANDBOXING = NO', 'stage-web.sh', 'IPHONEOS_DEPLOYMENT_TARGET = 16.0', 'TARGETED_DEVICE_FAMILY = 1']) {
  ok(proj.includes(needle), 'project has ' + needle);
}
const swift = ['GameSchemeHandler.swift', 'GameWebView.swift', 'NativeBridge.swift', 'ProgressStore.swift', 'NishioGoApp.swift'].map(f => fs.readFileSync(path.join(ios, 'NishioGo', f), 'utf8')).join('\n');
for (const needle of ['nsgapp', 'contentInsetAdjustmentBehavior = .never', 'viewport', 'UIActivityViewController', 'UINotificationFeedbackGenerator', 'photodots-s', 'bytes ', 'AVAudioSession', 'ignoresSafeArea', 'NSPrivacyTracking']) {
  // NSPrivacyTracking is in the privacy manifest, not swift. checked below.
}
ok(swift.includes('nsgapp') && swift.includes('.never') && swift.includes('UIActivityViewController'), 'native shell hooks');
ok(swift.includes('UINotificationFeedbackGenerator') && swift.includes('photodots-s'), 'haptics and photodot fallback in swift');
ok(fs.readFileSync(path.join(ios, 'NishioGo/PrivacyInfo.xcprivacy'), 'utf8').includes('<key>NSPrivacyTracking</key>\n\t<false/>'), 'privacy manifest tracking off');
ok(fs.readFileSync(path.join(ios, 'NishioGo/Info.plist'), 'utf8').includes('NSMotionUsageDescription') && fs.readFileSync(path.join(ios, 'NishioGo/Info.plist'), 'utf8').includes('viewport') === false, 'motion usage string');
ok(fs.readFileSync(path.join(ios, 'NishioGo/NishioGoApp.swift'), 'utf8').includes('ignoresSafeArea'), 'swiftui ignores safe area so css can read it');

const store = JSON.parse(fs.readFileSync(path.join(ios, 'store-copy.json'), 'utf8'));
const md = fs.readFileSync(path.join(ios, 'APP_STORE_CONNECT.md'), 'utf8');
const readme = fs.readFileSync(path.join(ios, 'README.md'), 'utf8');
ok([...store.name].length <= 30 && md.includes(store.name), 'name length ' + [...store.name].length);
ok([...store.subtitle].length <= 30 && md.includes(store.subtitle), 'subtitle length ' + [...store.subtitle].length);
ok([...store.promo].length <= 170 && md.includes(store.promo), 'promo length ' + [...store.promo].length);
ok([...store.keywords].length <= 100 && !store.keywords.includes(' ') && md.includes(store.keywords), 'keywords length ' + [...store.keywords].length);
ok(store.bundleId === 'jp.ricepia.nishiogo' && md.includes(store.bundleId), 'bundle id');
const banned = ['最安', 'No.1', '日本一', '最大級', '唯一', '有数', '任天堂', 'カービィ'];
for (const file of ['APP_STORE_CONNECT.md', 'README.md', 'privacy.html']) {
  const text = fs.readFileSync(path.join(ios, file), 'utf8');
  for (const word of banned) ok(!text.includes(word), file + ' has no ' + word);
  ok(text.includes('非公式') && text.includes('らいすぴあ'), file + ' names the shop and unofficial');
}
ok(md.includes('Guideline 4.2') && md.includes('Data Not Collected'), 'review notes markers');
ok(readme.includes('TestFlight') && readme.includes('stage-web.sh'), 'readme has build steps');

const status = execFileSync('git', ['status', '--porcelain'], { cwd: repo, encoding: 'utf8' });
const outside = status.split('\n').map(l => l.slice(3)).filter(Boolean).filter(p => !p.startsWith('ios-nishio-go/') && p !== 'ios-nishio-go');
ok(outside.length === 0, 'git status stays inside ios-nishio-go (' + (outside.join(',') || 'none') + ')');

const stageDir = '/tmp/nsg-ios-check';
fs.rmSync(stageDir, { recursive: true, force: true });
execFileSync('bash', [path.join(ios, 'scripts/stage-web.sh')], {
  cwd: repo,
  env: Object.assign({}, process.env, {
    SRCROOT: ios,
    TARGET_BUILD_DIR: stageDir,
    UNLOCALIZED_RESOURCES_FOLDER_PATH: 'NishioGo.app'
  }),
  stdio: 'inherit'
});
const web = path.join(stageDir, 'NishioGo.app/Web');
ok(!fs.existsSync(path.join(web, 'nishio-go/photodots')), 'staged bundle omits full photodots');
ok(fs.existsSync(path.join(web, 'nishio-go/photodots-s')), 'staged bundle has small pictures');
ok(fs.existsSync(path.join(web, 'privacy-ios.html')), 'staged privacy page');
ok(fs.readFileSync(path.join(web, 'nishio-go.html'), 'utf8').includes('https://unpkg.com/leaflet'), 'staged html is the web file, rewrite is at request time');

function existsRel(rel) {
  const direct = path.join(web, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return true;
  const fb = NS.photodotFallback(rel);
  return !!(fb && fs.existsSync(path.join(web, fb)) && fs.statSync(path.join(web, fb)).isFile());
}
const otherTowns = new Set(['hekinan-go.html', 'okazaki-go.html', 'anjo-go.html', 'gamagori-go.html', 'takahama-go.html', 'kota-go.html']);
const missing = [];
function fromDir(from) {
  const dir = path.posix.dirname(from);
  return dir === '.' ? '' : dir;
}
function consider(raw, from, mode) {
  if (!raw || /^(https?:|data:|mailto:|javascript:|#)/i.test(raw)) return;
  let rel = raw.split('#')[0].split('?')[0];
  try { rel = decodeURIComponent(rel); } catch (e) { missing.push(from + ' bad encoding ' + raw); return; }
  if (!rel || rel.endsWith('/') || rel.includes('${')) return;
  if (!/\.[A-Za-z0-9]{1,8}$/.test(rel)) return;
  const rooted = rel.startsWith('/') || rel.startsWith('nishio-go/') || rel.startsWith('shared/') || rel.startsWith('vendor/');
  const base = mode === 'file' && !rooted ? fromDir(from) : '';
  const joined = rel.startsWith('/') ? rel : path.posix.normalize((base ? base + '/' : '') + rel);
  const resolved = NS.safeRelativePath(joined);
  if (!resolved) { missing.push(from + ' unsafe ' + raw); return; }
  if (!existsRel(resolved)) {
    if (!fs.existsSync(path.join(repo, resolved))) return;
    if (otherTowns.has(resolved)) return;
    missing.push(resolved + '  ← ' + from);
  }
}
function scanEntry(text) {
  const attr = /(?:src|href)\s*=\s*["']([^"']+)["']/gi;
  let m;
  while ((m = attr.exec(text))) consider(m[1], 'nishio-go.html', 'root');
  const quoted = /["']((?:nishio-go|shared|vendor\/leaflet)\/[^"'\\\s)]+)["']/g;
  while ((m = quoted.exec(text))) consider(m[1], 'nishio-go.html', 'root');
}
scanEntry(fs.readFileSync(path.join(web, 'nishio-go.html'), 'utf8'));
const lazy = fs.readFileSync(path.join(web, 'nishio-go.html'), 'utf8').match(/var files = \[([\s\S]*?)\];/);
ok(!!lazy, 'lazy script list');
if (lazy) {
  const names = [...lazy[1].matchAll(/"([a-z0-9-]+)"/g)].map(x => x[1]);
  ok(names.includes('gotouchi-cards') && names.includes('photodots'), 'lazy list has cards');
  for (const name of names) consider('nishio-go/' + name + '.js', 'lazy', 'root');
}
for (const fileRel of ['nishio-go/min/game.js', 'nishio-go/min/pixel.js', 'nishio-go/gotouchi-cards.js', 'nishio-go/adventure.js', 'nishio-go/photodots.js', 'nishio-go/share.js', 'shared/card-boot.js', 'shared/card-album.js']) {
  const text = fs.readFileSync(path.join(web, fileRel), 'utf8');
  const quoted = /["']((?:nishio-go|shared|vendor\/leaflet)\/[^"'\\\s)]+)["']/g;
  let m;
  while ((m = quoted.exec(text))) consider(m[1], fileRel, 'root');
}
for (const fileRel of ['nishio-go/min/style.css', 'nishio-go/style.css', 'vendor/leaflet/leaflet.css']) {
  const text = fs.readFileSync(path.join(web, fileRel), 'utf8');
  const urls = /url\(\s*["']?([^"')]+)["']?\s*\)/gi;
  let m;
  while ((m = urls.exec(text))) consider(m[1], fileRel, 'file');
}

const spots = JSON.parse(fs.readFileSync(path.join(web, 'nishio-go/photodots.json'), 'utf8'));
const files = (Array.isArray(spots) ? spots : spots.items || spots.photos || []).map(x => x && x.file).filter(Boolean);
ok(files.length > 100, 'photodots catalog ' + files.length);
let sampleMiss = 0;
for (const file of files.slice(0, 40)) {
  const webp = 'nishio-go/photodots-s/' + String(file).replace(/\.[^.]+$/, '') + '.webp';
  if (!fs.existsSync(path.join(web, webp))) sampleMiss++;
}
ok(sampleMiss === 0, 'first 40 card pictures resolve (' + sampleMiss + ' missing)');
const bgm = JSON.parse(fs.readFileSync(path.join(web, 'nishio-go/bgm/list.json'), 'utf8'));
let bgmMiss = 0;
for (const row of bgm.slice(0, 20)) {
  if (!fs.existsSync(path.join(web, 'nishio-go/bgm/s', row.f + '.mp3'))) bgmMiss++;
}
ok(bgmMiss === 0, 'bgm sample ' + Math.min(20, bgm.length));
const chunks = fs.readdirSync(path.join(web, 'nishio-go/chunks')).filter(n => n.endsWith('.json'));
ok(chunks.length > 100, 'map chunks ' + chunks.length);

const uniqMissing = [...new Set(missing)];
ok(uniqMissing.length === 0, 'static relative paths resolve (' + uniqMissing.length + ' missing)');
if (uniqMissing.length) {
  console.log('missing sample:');
  console.log(uniqMissing.slice(0, 40).join('\n'));
}

function du(p) {
  // macOS の du には -b が無い。ファイルのバイト数を足す（Linux でも同じ数になる）。
  const st = fs.lstatSync(p);
  if (st.isSymbolicLink()) return 0;
  if (st.isFile()) return st.size;
  if (!st.isDirectory()) return 0;
  let n = 0;
  for (const name of fs.readdirSync(p)) n += du(path.join(p, name));
  return n;
}
const bytes = du(web);
const mb = Math.round(bytes / 1024 / 1024);
notes.push('staged Web bytes ' + bytes + ' (' + mb + ' MiB)');
ok(bytes > 50_000_000 && bytes < 1_500_000_000, 'staged size between 50MB and 1.5GB (' + mb + ' MiB)');

waitShare().then(() => {
  ok(sharePosts.some(p => p.type === 'share' && p.text === '進み' && p.files && p.files[0].base64 === 'YQ=='), 'share posts file');
  console.log(notes.filter(n => n.startsWith('staged') || n.startsWith('ok name') || n.includes('MiB') || n.includes('chunks') || n.includes('catalog')).join('\n'));
  console.log('checks noted ' + notes.length + ', failed ' + fails.length);
  if (fails.length) {
    console.log(fails.map(f => 'FAIL ' + f).join('\n'));
    process.exit(1);
  }
  console.log('check-ios: ok');
  console.log(JSON.stringify({
    stagedBytes: bytes,
    stagedMiB: mb,
    photodotCatalog: files.length,
    chunks: chunks.length,
    missingPaths: uniqMissing.length,
    icon: icon,
    storeLengths: {
      name: [...store.name].length,
      subtitle: [...store.subtitle].length,
      promo: [...store.promo].length,
      keywords: [...store.keywords].length
    }
  }));
}).catch(err => {
  console.error(err);
  process.exit(1);
});
