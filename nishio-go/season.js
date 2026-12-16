// にしおさんぽGO の「こよみ」：日付と季節で、まわりのようす（田んぼの色・見ごろ）と、みちしるべの行き先が変わる
// 時間帯の あいさつ文は 出さない（運営者の声「あいさつの文字も全て消して」2026-12-16）。時間帯の 名前（朝・昼・夕方・夜）だけ 残す
// ・季節は月で分ける（春3〜5月・夏6〜8月・秋9〜11月・冬12〜2月）
// ・二十四節気の日付は年によって1日ほどずれるので、おおよその日付で「〇〇のころ」と出す
// ・田んぼのようすは、ふつうの米づくりの1年（田おこし→田植え→青田→稲刈り→刈田）を月で分けたもの
// ・見ごろ（SPOTS）は、spots.json・events.js・npcs.js に出典つきで書いてある事実だけから作る。spot は spots.json の id
// game.js・pixel.js より先に読む
(function (root) {
'use strict';

const SEASONS = [
  { id: 'winter', name: '冬', icon: '⛄', months: [12, 1, 2] },
  { id: 'spring', name: '春', icon: '🌸', months: [3, 4, 5] },
  { id: 'summer', name: '夏', icon: '🌻', months: [6, 7, 8] },
  { id: 'autumn', name: '秋', icon: '🍁', months: [9, 10, 11] },
];
// [月, 日（おおよそ）, 名前]
const SEKKI = [
  [1, 5, '小寒'], [1, 20, '大寒'], [2, 4, '立春'], [2, 19, '雨水'],
  [3, 5, '啓蟄'], [3, 20, '春分'], [4, 4, '清明'], [4, 20, '穀雨'],
  [5, 5, '立夏'], [5, 21, '小満'], [6, 5, '芒種'], [6, 21, '夏至'],
  [7, 7, '小暑'], [7, 22, '大暑'], [8, 7, '立秋'], [8, 23, '処暑'],
  [9, 7, '白露'], [9, 22, '秋分'], [10, 8, '寒露'], [10, 23, '霜降'],
  [11, 7, '立冬'], [11, 22, '小雪'], [12, 7, '大雪'], [12, 21, '冬至'],
];
// 田んぼのようす（月ごと）。tile は pixel.js の田畑のマスの描き方
const PADDY = [
  { months: [1, 2, 3], id: 'karita', name: '冬の田んぼ', icon: '🟫', tile: 'stubble' },
  { months: [4], id: 'taokoshi', name: '田おこし', icon: '🚜', tile: 'soil' },
  { months: [5, 6], id: 'taue', name: '田植え', icon: '🌱', tile: 'flooded' },
  { months: [7, 8], id: 'aota', name: '青田', icon: '🌿', tile: 'green' },
  { months: [9, 10], id: 'inekari', name: '稲刈り', icon: '🌾', tile: 'gold' },
  { months: [11, 12], id: 'karita', name: '刈田', icon: '🟫', tile: 'stubble' },
];
// 季節の見ごろ。from / to は [月, 日]（年をまたぐときは from > to）
const SPOTS = [
  { id: 'carrot', from: [1, 1], to: [2, 28], spot: 'hekinan-aoi-park', name: '碧南のにんじん', icon: '🥕' },
  { id: 'ume', from: [2, 1], to: [3, 15], spot: 'okazaki-iwazu-tenmangu', name: '梅', icon: '🌸' },
  { id: 'sakura-nishio', from: [3, 25], to: [4, 10], spot: 'nishio-castle', name: '桜', icon: '🌸' },
  { id: 'sakura-kogane', from: [3, 25], to: [4, 10], spot: 'kogane-zutsumi', name: '桜', icon: '🌸' },
  { id: 'sakura-okazaki', from: [3, 25], to: [4, 10], spot: 'okazaki-castle', name: '桜', icon: '🌸' },
  { id: 'sakura-oyama', from: [3, 23], to: [4, 5], spot: 'takahama-oyama', name: '桜', icon: '🌸' },
  { id: 'shidare', from: [4, 1], to: [4, 15], spot: 'kota-bunka-hiroba', name: 'しだれ桜', icon: '🌸' },
  { id: 'chatsumi', from: [5, 1], to: [5, 31], spot: 'inariyama-chaen', name: '茶摘み', icon: '🍵' },
  { id: 'rose', from: [5, 15], to: [6, 15], spot: 'okazaki-okudono-jinya', name: 'バラ', icon: '🌹' },
  { id: 'ajisai-sangane', from: [6, 1], to: [6, 30], spot: 'sangane-kannon', name: 'あじさい', icon: '💠' },
  { id: 'ajisai-honkoji', from: [6, 1], to: [6, 30], spot: 'kota-honkoji', name: 'あじさい', icon: '💠' },
  { id: 'umi', from: [7, 1], to: [8, 31], spot: 'kira-waikiki', name: '海水浴', icon: '🏖️' },
  { id: 'fudegaki', from: [9, 15], to: [9, 30], spot: 'kota-michinoeki', name: '筆柿', icon: '🍊' },
  { id: 'koyo', from: [11, 15], to: [12, 10], spot: 'okazaki-kuragari', name: '紅葉', icon: '🍁' },
];

const md = d => (d.getMonth() + 1) * 100 + d.getDate();
const inRange = (d, from, to) => { const x = md(d), a = from[0] * 100 + from[1], b = to[0] * 100 + to[1]; return a <= b ? x >= a && x <= b : x >= a || x <= b; };
function season(d) { const m = d.getMonth() + 1; return SEASONS.find(s => s.months.includes(m)); }
function sekki(d) {   // いまの節気（その節気の日から次の節気の前の日まで）
  const x = md(d);
  let cur = SEKKI[SEKKI.length - 1];
  for (const s of SEKKI) if (x >= s[0] * 100 + s[1]) cur = s;
  return { name: cur[2] };
}
function paddy(d) { const m = d.getMonth() + 1; return PADDY.find(p => p.months.includes(m)); }
function daypart(d) {
  const h = d.getHours();
  if (h >= 5 && h < 10) return { id: 'morning', name: '朝' };
  if (h >= 10 && h < 16) return { id: 'day', name: '昼' };
  if (h >= 16 && h < 19) return { id: 'evening', name: '夕方' };
  return { id: 'night', name: '夜' };
}
// 夏の土用の丑の日：土用（立秋＝おおよそ8月7日の前の18〜19日間）のうち、十二支が丑の日。
// 丑の日は12日ごと（2025年7月19日が土用の丑の日）。立秋が1日ずれる年は、土用の始まりと終わりの日だけずれることがある
function doyoUshi(d) {
  const day = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5, ref = Date.UTC(2025, 6, 19) / 864e5;
  if (((day - ref) % 12 + 12) % 12 !== 0) return false;
  const risshu = Date.UTC(d.getFullYear(), 7, 7) / 864e5;
  return day >= risshu - 19 && day < risshu;
}
const seasonSpots = d => SPOTS.filter(s => inRange(d, s.from, s.to));
// 1行のこよみ：「10/17（土）🍁秋・寒露のころ・🌾稲刈り」
const WD = ['日', '月', '火', '水', '木', '金', '土'];
function line(d) {
  const s = season(d), k = sekki(d), p = paddy(d);
  return `${d.getMonth() + 1}/${d.getDate()}（${WD[d.getDay()]}）${s.icon}${s.name}・${k.name}のころ・${p.icon}${p.name}`;
}

root.NISHIO_SEASON = { SEASONS, SEKKI, PADDY, SPOTS, season, sekki, paddy, daypart, doyoUshi, seasonSpots, line, inRange };
if (typeof module !== 'undefined') module.exports = root.NISHIO_SEASON;
})(typeof window !== 'undefined' ? window : globalThis);
