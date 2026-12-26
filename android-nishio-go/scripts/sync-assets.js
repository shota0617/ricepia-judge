#!/usr/bin/env node
// ビルドの直前に、リポジトリの nishio-go/ と shared/ をアプリの assets へコピーする。
// コピー先は git に入れない。写真のドット絵は小さい版（photodots-s）と premium を入れる（店主決定 2026-12-26）。
// 原寸の photodots（約 4GB）と、許可・出典・作者を書けない写真は入れない。入れない絵は、橋が同梱のテーマの絵を出す。
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const HERE = path.resolve(__dirname, '..');
const REPO = path.resolve(HERE, '..');
const DEST = path.join(HERE, 'app', 'src', 'main', 'assets', 'www');
const STAMP = path.join(HERE, '.sync-stamp.json');
const LEAFLET_VER = '1.9.4';
const LEAFLET_JS_SRI = '20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
const LEAFLET_CSS_SRI = 'p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
// 原寸のドット絵は約 4GB あるので入れない。画面が読むのは photodots-s。
const SKIP_DIRS = new Set(['photodots', 'node_modules', '.git']);
// 写真の寄せ集めと、ゲームから参照されていない動画。外の写真・映像は同梱しない。
const SKIP_FILES = new Set(['photodots-map.webp', 'ps-junkin.mp4']);

function sha256b64(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('base64');
}

function walk(dir, rel, out) {
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isSymbolicLink()) continue;
    if (SKIP_DIRS.has(ent.name) || SKIP_FILES.has(ent.name) || ent.name.endsWith('.mp4')) continue;
    const abs = path.join(dir, ent.name);
    const next = rel ? path.join(rel, ent.name) : ent.name;
    if (ent.isDirectory()) walk(abs, next, out);
    else if (ent.isFile()) out.push({ rel: next.split(path.sep).join('/'), abs });
  }
}

// 許可・出典・作者（CC BY 系）がそろった写真だけを残す。
// Android の assets は名前を1バイトずつ見くらべるので、濁点などの書き方もゲームの台帳（NFC）にそろえる。
function photoRule() {
  const list = JSON.parse(fs.readFileSync(path.join(REPO, 'nishio-go', 'photodots.json'), 'utf8'));
  const allowed = new Set();
  for (const p of list) {
    if (!p.license || !p.source || (/^CC BY/.test(p.license) && !p.artist)) continue;
    const base = p.file.replace(/\.[^.]+$/, '');
    allowed.add('nishio-go/photodots-s/' + base.normalize('NFC') + '.webp');
    allowed.add('nishio-go/premium/' + base.replace(/[^A-Za-z0-9]+/g, '_') + '.jpg');
  }
  return allowed;
}

function pickPhotos(sources) {
  const allowed = photoRule();
  return sources.map(f => ({ rel: f.rel.normalize('NFC'), abs: f.abs }))
    .filter(f => !/^nishio-go\/(photodots-s|premium)\//.test(f.rel) || allowed.has(f.rel));
}

function ensureLeaflet() {
  const cache = path.join(os.homedir(), '.cache', 'nishiogo-android', `leaflet-${LEAFLET_VER}`);
  const dist = path.join(cache, 'package', 'dist');
  if (!fs.existsSync(path.join(dist, 'leaflet.js'))) {
    fs.mkdirSync(cache, { recursive: true });
    const packed = execFileSync('npm', [
      'pack', `leaflet@${LEAFLET_VER}`, '--ignore-scripts', '--silent', '--pack-destination', cache,
    ], { encoding: 'utf8' }).trim().split('\n').pop();
    execFileSync('tar', ['-xzf', path.join(cache, packed), '-C', cache]);
  }
  const js = path.join(dist, 'leaflet.js');
  const css = path.join(dist, 'leaflet.css');
  if (sha256b64(js) !== LEAFLET_JS_SRI || sha256b64(css) !== LEAFLET_CSS_SRI) {
    throw new Error('Leaflet の中身が、ページの integrity と一致しません。同期を止めました。');
  }
  return dist;
}

function signature(files) {
  let bytes = 0;
  let newest = 0;
  for (const f of files) {
    const st = fs.statSync(f.abs);
    bytes += st.size;
    if (st.mtimeMs > newest) newest = st.mtimeMs;
  }
  return { files: files.length, bytes, newest: Math.round(newest) };
}

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const st = fs.statSync(src);
  if (fs.existsSync(dest)) {
    const cur = fs.statSync(dest);
    if (cur.size === st.size && cur.mtimeMs >= st.mtimeMs) return false;
  }
  fs.copyFileSync(src, dest);
  fs.utimesSync(dest, st.atime, st.mtime);
  return true;
}

function prune(root, keep) {
  if (!fs.existsSync(root)) return;
  const entries = fs.readdirSync(root, { withFileTypes: true });
  for (const ent of entries) {
    const abs = path.join(root, ent.name);
    const rel = path.relative(DEST, abs).split(path.sep).join('/');
    if (ent.isDirectory()) {
      prune(abs, keep);
      if (fs.readdirSync(abs).length === 0) fs.rmdirSync(abs);
    } else if (rel !== '.gitkeep' && !keep.has(rel)) {
      fs.unlinkSync(abs);
    }
  }
}

function main() {
  let sources = [];
  for (const name of ['nishio-go.html', 'nishio-go.webmanifest']) {
    const abs = path.join(REPO, name);
    if (!fs.existsSync(abs)) throw new Error('見つかりません: ' + name);
    sources.push({ rel: name, abs });
  }
  sources.push({ rel: 'privacy-android.html', abs: path.join(HERE, 'privacy.html') });
  walk(path.join(REPO, 'nishio-go'), 'nishio-go', sources);
  walk(path.join(REPO, 'shared'), 'shared', sources);
  sources = pickPhotos(sources);
  const leaflet = ensureLeaflet();
  walk(leaflet, 'vendor/leaflet', sources);

  const sign = signature(sources);
  sign.leaflet = LEAFLET_JS_SRI;
  let previous = null;
  try { previous = JSON.parse(fs.readFileSync(STAMP, 'utf8')); } catch (e) { previous = null; }
  const same = previous && previous.files === sign.files && previous.bytes === sign.bytes &&
    previous.newest === sign.newest && previous.leaflet === sign.leaflet &&
    sources.every(f => fs.existsSync(path.join(DEST, f.rel)));
  if (same) {
    console.log(`assets は最新です（${sign.files} ファイル、${sign.bytes} バイト）`);
    return;
  }

  fs.mkdirSync(DEST, { recursive: true });
  const keep = new Set();
  let copied = 0;
  for (const f of sources) {
    keep.add(f.rel);
    if (copyFile(f.abs, path.join(DEST, f.rel))) copied++;
  }
  keep.add('.gitkeep');
  prune(DEST, keep);
  fs.writeFileSync(path.join(DEST, '.gitkeep'), '');
  fs.writeFileSync(STAMP, JSON.stringify(sign));
  console.log(`assets を同期しました（コピー ${copied}、合計 ${sign.files} ファイル、${sign.bytes} バイト）`);
  console.log('除いたディレクトリ: ' + [...SKIP_DIRS].filter(n => n !== 'node_modules' && n !== '.git').join(', '));
}

main();
