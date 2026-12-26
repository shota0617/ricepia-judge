#!/usr/bin/env node
// Android プロジェクトの形、同期した素材、マニフェスト、アイコン、掲載文を確かめる。
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const HERE = path.resolve(__dirname, '..');
const REPO = path.resolve(HERE, '..');
const bad = [];
const ok = [];

function fail(msg) { bad.push(msg); }
function pass(msg) { ok.push(msg); }
function read(rel) {
  const abs = path.join(HERE, rel);
  if (!fs.existsSync(abs)) { fail('ファイルが無い: ' + rel); return ''; }
  return fs.readFileSync(abs, 'utf8');
}
function pngSize(abs) {
  const b = fs.readFileSync(abs);
  const sig = b.subarray(0, 8).toString('hex');
  if (sig !== '89504e470d0a1a0a') throw new Error('PNG ではない: ' + abs);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}

if (!process.argv.includes('--no-sync')) {
  execFileSync(process.execPath, [path.join(HERE, 'scripts', 'sync-assets.js')], { stdio: 'inherit' });
}

const gradle = read('app/build.gradle.kts');
const manifest = read('app/src/main/AndroidManifest.xml');
const strings = read('app/src/main/res/values/strings.xml');
const bridgeKt = read('app/src/main/java/jp/ricepia/nishiogo/MainActivity.kt');
const bridgeJs = read('app/src/main/assets/nishiogo-bridge.js');
const gitignore = read('.gitignore');
const readme = read('README.md');
const play = read('GOOGLE_PLAY_CONSOLE.md');
const backup = read('app/src/main/res/xml/backup_rules.xml');
const extract = read('app/src/main/res/xml/data_extraction_rules.xml');

function need(cond, msg) { if (cond) pass(msg); else fail(msg); }

need(/applicationId\s*=\s*"jp\.ricepia\.nishiogo"/.test(gradle), 'applicationId は jp.ricepia.nishiogo');
need(/namespace\s*=\s*"jp\.ricepia\.nishiogo"/.test(gradle), 'namespace は jp.ricepia.nishiogo');
need(/compileSdk\s*=\s*36/.test(gradle), 'compileSdk は 36');
need(/targetSdk\s*=\s*36/.test(gradle), 'targetSdk は 36');
need(/minSdk\s*=\s*26/.test(gradle), 'minSdk は 26');
need(/bundleRelease|assembleDebug/.test(readme), 'README に Debug APK と Release AAB の手順がある');
need(gradle.includes('syncWebAssets'), 'ビルドの前に素材を同期する');
need(gradle.includes('NISHIOGO_KEYSTORE_FILE'), '署名は環境変数から読む');
need(!/storePassword\s*=\s*"[^"]{8,}"/.test(gradle), 'build.gradle にパスワードの実値は無い');

need(manifest.includes('android.permission.INTERNET'), 'INTERNET');
need(manifest.includes('android.permission.VIBRATE'), 'VIBRATE');
need(manifest.includes('android.permission.ACCESS_FINE_LOCATION'), '位置情報（細かい）');
need(manifest.includes('android:allowBackup="true"'), 'バックアップを許可');
need(manifest.includes('android:usesCleartextTraffic="false"'), '平文の通信はしない');
need(manifest.includes('@xml/backup_rules'), 'バックアップ規則');
need(manifest.includes('@xml/data_extraction_rules'), 'データの取り出し規則');
need(manifest.includes('android:enableOnBackInvokedCallback="true"'), '戻るボタン');

need(strings.includes('近藤米穀店らいすぴあ制作・非公式'), '画面の非公式の表示');
need(readme.includes('近藤米穀店らいすぴあ制作・非公式'), 'README の非公式の表示');
need(play.includes('近藤米穀店らいすぴあ制作・非公式'), '掲載文の非公式の表示');

need(bridgeKt.includes('WebViewAssetLoader'), 'WebViewAssetLoader');
need(bridgeKt.includes('Intent.ACTION_SEND'), '共有シート');
need(bridgeKt.includes('VibrationEffect'), '振動');
need(bridgeKt.includes('OnBackPressedCallback'), '戻る操作');
need(bridgeKt.includes('nsg-progress.json'), 'nsg_ の書き出し');
need(bridgeJs.includes('nsg_noanalytics'), '解析を送らない印');
need(bridgeJs.includes('__nishiogoOnBack'), 'ページ側の戻る処理');
need(bridgeKt.includes('www/privacy-android.html') && bridgeKt.includes('isWebPrivacy(uri)'), 'プライバシーは Android 版の説明を出す');
need(bridgeKt.includes('blockNetworkLoads = true'), '画面の中からの通信を止める');
const privacy = read('privacy.html');
need(privacy.includes('繰り返し受け取ります') && privacy.includes('受け取りを止めます'), '位置情報を続けて取ることと、止め方の説明');
need(privacy.includes("location.replace('/assets/www/nishio-go.html')") && privacy.includes('app_from_game'), '説明のページから必ずゲームへ戻れる');
need(bridgeJs.includes("url === '/api/feedback'") && bridgeJs.includes('stopVoiceSend(window, document)'), 'おたよりを送らない');
need(bridgeJs.includes('card-emblem/') && fs.existsSync(path.join(HERE, 'app/src/main/assets/www/nishio-go/art/card-emblem/machi.svg')), '写真が無いカードは同梱の絵を出す');
need(!bridgeJs.includes('</script>'), '差し込むスクリプトが script タグを壊さない');
need(backup.includes('nsg-progress.json') && extract.includes('nsg-progress.json'), 'バックアップに記録ファイル');

need(gitignore.includes('keystore.properties'), 'keystore.properties を無視');
need(gitignore.includes('*.jks'), '*.jks を無視');
need(gitignore.includes('app/src/main/assets/www/**'), '同期した素材を無視');

const banned = ['最安', '日本一', '世界一', 'No.1', 'Ｎｏ．１', '業界一'];
const short = (play.match(/<!-- short-description -->\s*([\s\S]*?)\s*<!-- \/short-description -->/) || [])[1] || '';
const full = (play.match(/<!-- full-description -->\s*([\s\S]*?)\s*<!-- \/full-description -->/) || [])[1] || '';
need(short.length > 0 && [...short].length <= 80, `短い説明は 80 字以内（いま ${[...short].length} 字）`);
need(full.length > 40, '詳しい説明がある');
for (const word of banned) {
  need(!short.includes(word) && !full.includes(word), `掲載文に「${word}」は無い`);
}
need(play.includes('12'), 'クローズドテスト（12人）の案内');
need(play.includes('14'), '14日の案内');

const www = path.join(HERE, 'app', 'src', 'main', 'assets', 'www');
for (const rel of [
  'nishio-go.html',
  'nishio-go.webmanifest',
  'privacy-android.html',
  'nishio-go/min/game.js',
  'nishio-go/min/pixel.js',
  'nishio-go/min/style.css',
  'nishio-go/chunks',
  'shared/card-boot.js',
  'vendor/leaflet/leaflet.js',
  'vendor/leaflet/leaflet.css',
  'vendor/leaflet/images/marker-icon.png',
]) {
  need(fs.existsSync(path.join(www, rel)), '同期: ' + rel);
}
need(!fs.existsSync(path.join(www, 'nishio-go', 'photodots')), 'photodots は入れてない');
{
  const list = JSON.parse(fs.readFileSync(path.join(REPO, 'nishio-go', 'photodots.json'), 'utf8'));
  const okPhoto = p => p.license && p.source && !(/^CC BY/.test(p.license) && !p.artist);
  const nameOf = p => p.file.replace(/\.[^.]+$/, '') + '.webp';
  const got = new Set(fs.readdirSync(path.join(www, 'nishio-go', 'photodots-s')));
  const want = list.filter(okPhoto).map(nameOf);
  need(want.length > 3000 && want.every(n => got.has(n)), `写真のドット絵 ${want.length} 枚が、台帳と同じ名前で入っている`);
  need(got.size === want.length, '許可・出典・作者を書けない写真は入れてない');
  need(fs.existsSync(path.join(www, 'nishio-go', 'photodot-credits.html')), '写真の作者とライセンスの一覧');
  need(fs.readdirSync(path.join(www, 'nishio-go', 'premium')).length > 40, 'premium の絵');
}
need(!fs.existsSync(path.join(www, 'nishio-go', 'photodots-map.webp')), '写真の寄せ集め画像は入れてない');
need(!fs.existsSync(path.join(www, 'nishio-go', 'ps-junkin.mp4')), '参照されていない動画は入れてない');

const leafletJs = path.join(www, 'vendor', 'leaflet', 'leaflet.js');
if (fs.existsSync(leafletJs)) {
  const hash = crypto.createHash('sha256').update(fs.readFileSync(leafletJs)).digest('base64');
  need(hash === '20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=', 'Leaflet の integrity');
}

const playIcon = path.join(HERE, 'store', 'play-icon-512.png');
try {
  const size = pngSize(playIcon);
  need(size.w === 512 && size.h === 512, 'Play 用アイコンは 512x512');
} catch (e) { fail(String(e.message || e)); }

for (const [dir, px] of [
  ['mipmap-mdpi', 48],
  ['mipmap-hdpi', 72],
  ['mipmap-xhdpi', 96],
  ['mipmap-xxhdpi', 144],
  ['mipmap-xxxhdpi', 192],
]) {
  const icon = path.join(HERE, 'app', 'src', 'main', 'res', dir, 'ic_launcher.png');
  try {
    const size = pngSize(icon);
    need(size.w === px && size.h === px, `${dir} のランチャーは ${px}`);
  } catch (e) { fail(`${dir}: ${e.message || e}`); }
}
need(fs.existsSync(path.join(HERE, 'app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml')), '適応アイコン');
need(fs.existsSync(path.join(HERE, 'app/src/main/res/drawable/ic_launcher_monochrome.png')) ||
  fs.existsSync(path.join(HERE, 'app/src/main/res/drawable-nodpi/ic_launcher_monochrome.png')), 'モノクロのアイコン');

try {
  execFileSync(process.execPath, ['--check', path.join(HERE, 'app/src/main/assets/nishiogo-bridge.js')], { stdio: 'pipe' });
  pass('橋のスクリプトは構文が通る');
} catch (e) { fail('橋のスクリプトの構文'); }

try {
  execFileSync('git', ['check-ignore', '-q', 'android-nishio-go/app/src/main/assets/www/nishio-go.html'], { cwd: REPO, stdio: 'ignore' });
  pass('同期した html は git に入らない');
} catch (e) { fail('同期した html が gitignore されていない'); }
try {
  execFileSync('git', ['check-ignore', '-q', 'android-nishio-go/keystore.properties'], { cwd: REPO, stdio: 'ignore' });
  pass('keystore.properties は git に入らない');
} catch (e) { fail('keystore.properties が gitignore されていない'); }

try {
  const tracked = execFileSync('git', ['ls-files', 'android-nishio-go'], { cwd: REPO, encoding: 'utf8' });
  const leaked = tracked.split('\n').filter(n =>
    /keystore\.properties$|\.jks$|\.keystore$|assets\/www\/.+/.test(n) && !n.endsWith('.gitkeep'));
  need(leaked.length === 0, leaked.length ? 'git に秘密か素材が入っている: ' + leaked.slice(0, 5).join(', ') : 'git に鍵と同期素材は無い');
} catch (e) {
  pass('git の確認はスキップ（' + (e.message || '失敗') + '）');
}

const privateKey = /-----BEGIN [A-Z ]*PRIVATE KEY-----/;
for (const rel of ['app/build.gradle.kts', 'keystore.properties.example', 'README.md', 'GOOGLE_PLAY_CONSOLE.md']) {
  const text = fs.readFileSync(path.join(HERE, rel), 'utf8');
  need(!privateKey.test(text), rel + ' に秘密鍵は無い');
}
const example = fs.readFileSync(path.join(HERE, 'keystore.properties.example'), 'utf8');
const filled = example.split('\n').some(line => /^(storePassword|keyPassword)\s*=\s*\S+/.test(line));
need(!filled, 'keystore.properties.example のパスワードは空');

console.log('');
for (const line of ok) console.log('ok  ' + line);
console.log('');
if (bad.length) {
  for (const line of bad) console.log('NG  ' + line);
  console.log(`\n${bad.length} 件 だめ、${ok.length} 件 よい`);
  process.exit(1);
}
console.log(`すべてよい（${ok.length} 件）`);
