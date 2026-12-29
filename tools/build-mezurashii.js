#!/usr/bin/env node
// めずらしい 話の カードを ゲーム用に 作り直す：node tools/build-mezurashii.js <物語の フォルダ>
//   カード.json と カード/NN_題.png → nishio-go/mezurashii.json・nishio-go/mezurashii/hNN.webp（読む 絵）・hNN-s.webp（地図の 小さい 絵）
//   場所は AT（ところの 名前 → 名所の id か 緯度・経度）。書いて いない ところの カードは 入れない（かってに 場所を 決めない）。webp は cwebp で 作る
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const R = path.resolve(__dirname, '..'), src = process.argv[2], out = R + '/nishio-go/mezurashii';
if (!src) { console.error('物語の フォルダを 書いて ください'); process.exit(1); }
const COLOR = { 言い伝え: '#8f7bd6', むかしの話: '#c98a3c', おまつり: '#e2604a', めずらしい場所: '#2f9fb0', たべもの: '#5b9f43' };
const AT = { 天竹神社: 'tenjiku-jinja', 八ツ面山: 'yatsuomote', 熱池八幡社: 'atsuike-hachiman', 鳥羽神明社: 'toba-shinmei', 黄金堤: 'kogane-zutsumi', 三河一色諏訪神社: 'isshiki-suwa', 三河工芸ガラス美術館: 'glass-museum', 岩瀬文庫: 'iwase-bunko', 一色町: 'isshiki-sakana' };
// 題で 決める もの：重吉さんは 佐久島の 生まれた 所の 碑（OpenStreetMap）・黒い かべの 家は 島の 西の 集落
const AT_TITLE = { '四百八十四日の うみ': [34.720629, 137.048304], 'うみの くろしんじゅ': 'kurokabe' };
const sj = JSON.parse(fs.readFileSync(R + '/nishio-go/spots.json')), spots = Array.isArray(sj) ? sj : sj.spots, cards = JSON.parse(fs.readFileSync(src + '/カード.json'));
const files = fs.readdirSync(src + '/カード').map(f => [f, f.normalize('NFC')]);
fs.mkdirSync(out, { recursive: true });
const used = {}, list = [];
cards.forEach((c, i) => {
  const n = String(i + 1).padStart(2, '0'), id = 'h' + n, at = AT_TITLE[c.題] || AT[c.所];
  const s = typeof at === 'string' ? spots.find(x => x.id === at) : null, ll = s ? [s.lat, s.lng] : Array.isArray(at) ? at : null;
  const f = files.find(x => x[1].startsWith(n + '_') && x[1].endsWith('.png'));
  if (!ll || !f) { console.warn('入れない（場所か 絵が ない）：', n, c.題, c.所); return; }
  const k = used[ll] = (used[ll] || 0) + 1;   // 同じ 所の 2枚めからは 80m ほど 東へ ずらす
  const png = src + '/カード/' + f[0], o = { id, title: c.題, place: c.所, text: c.文, color: COLOR[c.種] || '#8f7bd6', lat: ll[0], lng: +(ll[1] + (k - 1) * 0.0009).toFixed(6), src: c.元, srcName: c.元の名 };
  if (s) o.spot = s.id;
  execFileSync('cwebp', ['-quiet', '-q', '82', '-resize', '720', '0', png, '-o', `${out}/${id}.webp`]);
  execFileSync('cwebp', ['-quiet', '-q', '80', '-crop', '54', '54', '892', '700', '-resize', '200', '0', png, '-o', `${out}/${id}-s.webp`]);
  list.push(o);
});
const mae = JSON.parse(fs.readFileSync(R + '/nishio-go/mezurashii.json')).filter(x => !/^h/.test(x.id));   // g… は 別の 道具で 入れた カード（絵が そうぞうの もの）。のこす
fs.writeFileSync(R + '/nishio-go/mezurashii.json', JSON.stringify(list.concat(mae), null, 1) + '\n');
console.log(list.length + '枚');
