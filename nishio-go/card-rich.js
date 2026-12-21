// にしおさんぽGO：カードと アルバムの 見た目を リッチに（運営者の声 2026-12-21「画像をもっとリッチに」「カードもリッチに」）
// ・紺の トレカ（運営者 2026-12-21「カードの形式や色はこれで」）の 形・色・字・大きさ・押す 所は 変えない。
//   足すのは 金属の ような 金の ふち（外の 金 ＋ 内の 細い 二重線）・写真の 内わく と うすい かげ・題字の かげ・
//   四すみの 小さな かざり・控えめな つや だけ。地図の カード・アルバムの ます・ひらいた カード・取った ときの 札・特大カード で 同じ。
// ・アルバムの 台紙は 和紙の ような 紙の 手ざわり、ポケットは 透明な 袋の つや。特大カード（card-xl.js）も 同じ 紺と 金に そろえる。
// ・CSS だけ（この 部品が する のは <style> を 1枚 足す こと だけ）。保存は 読まない・書かない。
//   動く もの（アニメ）は 足さない ので、「動きを へらす」設定でも 見た目は 同じ。重い 効果（filter・backdrop）は 使わない。
// ・読みこむ 順に よらず 効く ように、えらぶ 字（セレクタ）は 既存より 1つ 強く（html …）して いる。この 部品が 読めなくても 今までの 見た目の まま。
(() => {
  'use strict';
  if (document.getElementById('nsgCardRichCss')) return;
  // 金属の ような 金（うすい 金 → こい 金 を くり返す）。紺は gotouchi-cards.js と 同じ 3色
  const GOLD = 'linear-gradient(135deg,#f8e7a8 0%,#d4a93c 20%,#fff3c4 38%,#b8862b 56%,#f1d27c 76%,#c6943a 100%)';
  const GOLD_LINE = 'linear-gradient(90deg,rgba(243,220,154,0) 0%,#f3dc9a 18%,#f3dc9a 82%,rgba(243,220,154,0) 100%)';
  const NAVY = 'radial-gradient(circle at 20% 15%,#ffffff14 0 1px,transparent 1.5px) 0 0/7px 7px,linear-gradient(170deg,#3c5f87 0%,#183758 38%,#14304e 100%)';
  const NAVY_DEEP = 'radial-gradient(ellipse at 50% 35%,#214566 0%,#122a46 60%,#0c2034 100%)';
  // 和紙（紙の 目を 2方向に うすく）。アルバムの 台紙と カードの 裏
  const WASHI = 'repeating-linear-gradient(0deg,rgba(120,100,60,.035) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(120,100,60,.03) 0 1px,transparent 1px 4px)';
  // 四すみの 小さな かざり（金の 点）。字に かからない よう、ふちの すぐ 内がわ
  const CORNERS = ['left top', 'right top', 'left bottom', 'right bottom'].map(p => `radial-gradient(circle at ${p},#f3dc9a 0 2px,#a67c2a 2.5px,transparent 3.5px) ${p}/12px 12px no-repeat`).join(',');
  // 外の 金の ふち：ふちの 太さは 変えず、ふちの 色を 透明に して ふちの 下に 金を しく（padding-box と border-box）
  const FRAME = (navy, inset) => `border-color:transparent!important;background:${navy} padding-box,${GOLD} border-box!important;box-shadow:inset 0 0 0 ${inset}px #16304f,inset 0 0 0 ${inset + 1}px #f3dc9a,inset 0 0 0 ${inset + 2}px #8a6520,0 6px 16px rgba(6,16,32,.38),0 1px 0 rgba(255,255,255,.22)!important`;
  const PHOTO_FRAME = `border-color:transparent!important;background:#0c2034 padding-box,${GOLD} border-box!important;box-shadow:0 0 0 1px #6b4d14,0 3px 8px rgba(0,0,0,.45)!important`;
  const VIGNETTE = 'content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 18px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.16)';
  const TITLE_SHADOW = 'text-shadow:0 1px 0 #061427,0 2px 6px rgba(0,0,0,.45)';
  const MARK = 'background:radial-gradient(circle at 35% 30%,#ff6f5e 0%,#cf2b2b 55%,#9e1c1c 100%)!important;box-shadow:0 0 0 3px #fff,0 2px 5px rgba(0,0,0,.45)!important;text-shadow:0 1px 0 rgba(0,0,0,.35)';
  const css = `
/* ===== 地図の カード（ガムの おまけカード風）と、転がる 先の 大きな 1枚 ===== */
html .gc-mm.gc-gum .gr-card,html #gcSpot .gc-mm .gr-card{${FRAME(NAVY, 3)};isolation:isolate}
html .gc-mm.gc-gum .gr-card::before,html #gcSpot .gc-mm .gr-card::before{content:"";display:block;position:absolute;inset:7px;z-index:-1;pointer-events:none;border-radius:6px;background:${CORNERS}}
html .gc-mm.gc-gum.gc-mm-star .gr-card{box-shadow:inset 0 0 0 3px #16304f,inset 0 0 0 4px #f3dc9a,inset 0 0 0 5px #8a6520,0 0 0 5px #ffe090,0 6px 16px rgba(6,16,32,.38)!important}
html .gc-mm.gc-gum .gr-picture,html #gcSpot .gc-mm .gr-picture{${PHOTO_FRAME}}
html .gc-mm.gc-gum .gr-picture::after,html #gcSpot .gc-mm .gr-picture::after{${VIGNETTE}}
html .gc-mm.gc-gum .gr-title,html #gcSpot .gc-mm .gr-title{box-shadow:inset 0 -1px 0 rgba(243,220,154,.35)}
html .gc-mm.gc-gum .gr-title strong,html #gcSpot .gc-mm .gr-title strong{${TITLE_SHADOW}}
html .gc-mm.gc-gum .gr-code,html #gcSpot .gc-mm .gr-code{background:rgba(6,16,32,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
html .gc-mm.gc-gum .gr-mark,html #gcSpot .gc-mm .gr-mark{${MARK}}
html .gc-mm.gc-gum .gr-bottom,html #gcSpot .gc-mm .gr-bottom{border-top-color:transparent;border-image:${GOLD_LINE} 1}
/* ===== アルバムの ます・取った ときの 札（ふつうの カード） ===== */
html .gc-card:not(.gc-back){${FRAME(NAVY, 3)};isolation:isolate}
html .gc-card:not(.gc-back)::before{background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.26) 44%,rgba(180,230,255,.18) 50%,rgba(255,200,240,.14) 55%,transparent 66%),${CORNERS.replace(/ (left|right) (top|bottom)\/12px 12px/g, ' $1 7px $2 7px/12px 12px')}}
html .gc-card:not(.gc-back) .gc-photo{${PHOTO_FRAME}}
html .gc-card:not(.gc-back) .gc-photo::after{${VIGNETTE}}
html .gc-card:not(.gc-back) .gc-name{${TITLE_SHADOW}}
html .gc-card:not(.gc-back) .gc-code{background:rgba(6,16,32,.35)}
html .gc-card:not(.gc-back) .gc-mark{${MARK}}
html .gc-card.gc-locked .gc-photo{background:#0c2034 padding-box,${GOLD} border-box!important;box-shadow:0 0 0 1px #6b4d14,inset 0 0 14px rgba(0,0,0,.5)!important}
html .gc-card.gc-locked .gc-photo::after{display:none}
/* ===== アルバム：和紙の 台紙と、透明な 袋の ポケット ===== */
html #gcDex .gd-grid{background:radial-gradient(ellipse at 30% 10%,rgba(255,255,255,.55),transparent 60%),${WASHI},#ece6d8}
html #gcDex .gd-cell{background:linear-gradient(180deg,rgba(255,255,255,.6),rgba(255,255,255,0) 32%),linear-gradient(180deg,#dcd6c7,#cfc8b7)!important;box-shadow:inset 0 1px 3px rgba(0,0,0,.25),inset 0 0 0 1px rgba(255,255,255,.45),0 1px 0 #fff!important}
/* ===== アルバムで ひらいた カード（表と 裏） ===== */
html #gcDex .gd-rich-face .gr-card:not(.gr-back){${FRAME(NAVY, 3)};isolation:isolate}
html #gcDex .gd-rich-face .gr-card:not(.gr-back)::before{content:"";display:block;position:absolute;inset:7px;z-index:-1;pointer-events:none;border-radius:6px;background:${CORNERS}}
html #gcDex .gd-rich-face .gr-front{background:transparent}
html #gcDex .gr-picture{position:relative;${PHOTO_FRAME}}
html #gcDex .gr-picture::after{${VIGNETTE}}
html #gcDex .gr-title strong{${TITLE_SHADOW}}
html #gcDex .gr-code{background:rgba(6,16,32,.35)}
html #gcDex .gd-rich-face .gr-front .gr-bottom{border-top-color:transparent;border-image:${GOLD_LINE} 1}
html #gcDex .gd-rich-face .gr-back{border-color:transparent;background:${WASHI},linear-gradient(180deg,#fffdf5,#f7f1df) padding-box,${GOLD} border-box;box-shadow:inset 0 0 0 1px #8a6520,inset 0 0 0 2px #f3dc9a,0 6px 16px rgba(6,16,32,.28)}
html #gcDex .gr-backtop{border-bottom-color:transparent;border-image:linear-gradient(90deg,#8a6520,#f3dc9a 50%,#8a6520) 1}
html #gcDex .gr-meta{background:rgba(24,55,88,.07);box-shadow:inset 0 0 0 1px rgba(138,101,32,.25)}
html .gc-card.gc-back{background:${WASHI},linear-gradient(180deg,#fffdf5,#f7f1df) padding-box,${GOLD} border-box;border-color:transparent;box-shadow:inset 0 0 0 1px #8a6520,0 3px 9px rgba(36,48,28,.22)}
/* ===== 特大カード（card-xl.js）：紺の 額に 金の ふち。中の 字・ボタン・並びは 同じ ===== */
html #gcXl .xl-sheet{border:3px solid transparent;color:#fff;background:${NAVY} padding-box,${GOLD} border-box;box-shadow:inset 0 0 0 3px #16304f,inset 0 0 0 4px #f3dc9a,inset 0 0 0 5px #8a6520,0 12px 32px rgba(0,0,0,.45)}
html #gcXl .xl-sheet::before{display:none}
html #gcXl .xl-art{margin:14px 14px 0;border-radius:6px;background:${NAVY_DEEP};box-shadow:0 0 0 1px #6b4d14,0 0 0 3px #e4be6e,0 0 0 4px #8a6520,0 4px 12px rgba(0,0,0,.45)}
html #gcXl .xl-art::after{${VIGNETTE};border-radius:6px;box-shadow:inset 0 0 36px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.14)}
html #gcXl .xl-art .xl-wait{position:relative;z-index:1}
html #gcXl .xl-band{background:transparent;color:#fff}
html #gcXl .xl-band h2{color:#fff;${TITLE_SHADOW}}
html #gcXl .xl-chip{background:rgba(6,16,32,.38);color:#ffe090;box-shadow:inset 0 0 0 1px #e4be6e}
html #gcXl .xl-stars{color:#f3dc9a}
html #gcXl .xl-no{color:#ffe090}
html #gcXl .xl-unofficial{color:#d6deea}
html #gcXl .xl-flip,html #gcXl .xl-choice{border-color:#c4a15a;background:linear-gradient(180deg,#fffdf5,#f1e8cf);color:#1e3a24;box-shadow:0 2px 5px rgba(0,0,0,.3)}
html #gcXl .xl-x,html #gcXl .xl-nav{border-color:#c4a15a;background:linear-gradient(180deg,#fffdf5,#f1e8cf);box-shadow:0 2px 6px rgba(0,0,0,.35)}
html #gcXl .xl-back{margin:12px;border-radius:12px;background:${WASHI},linear-gradient(180deg,#fffdf5,#f7f1df);color:#172c40;box-shadow:inset 0 0 0 1px #8a6520,inset 0 0 0 2px #f3dc9a}
html #gcXl .xl-back h2{color:#183758;background:linear-gradient(90deg,#8a6520,#f3dc9a 50%,#8a6520) left bottom/100% 2px no-repeat}
html #gcXl .xl-row{background:rgba(24,55,88,.06);box-shadow:inset 3px 0 0 #c4a15a}
html #gcXl .xl-back .xl-unofficial{color:#6a5428}
`;
  const s = document.createElement('style');
  s.id = 'nsgCardRichCss';
  s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
})();
