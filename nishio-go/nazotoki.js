// まちの なぞとき（運営者の声「マップ上を歩いてヒントを集めて謎を解く。地元ならではの謎」「相当な謎を解かないといけない、結構なハードル」2026-12-17、
//   「西尾さんぽGOの謎の導入は、順次進めて」「景品は今のところなしで」2026-12-18）
// ・名所に 着く（チェックインで きろくに 入る）と、その 名所の ヒントの 札が 手に 入る。札は 次の 場所を 指す。
// ・指された 場所に 着くと、こたえを 書ける。こたえは 現地の 札や 展示で 見つかる もの（現地に 書いて あるかは 要確認の ものが ある）。
// ・4つの こたえの 1文字ずつを ならべかえて 合言葉。合言葉が わかると「なぞとき証」。そのあと 裏の なぞ 4問。
// ・景品は いまは なし。足す ときは PRIZE に 書くと、なぞとき証の 窓に 出る（受けとり方は 運営者が 決める）。
// ・ポイントは つけない。ほかの 人と くらべない（数は 自分の 進み だけ）。記録は localStorage（nsg_nazo_<版>）。
// ・町ごとに 順に 入れる：いまは 西尾（お店の版・西尾市版）だけ。安城・岡崎・碧南は TOWNS に 足して いく。
// ・西尾市版（?ed=city）は 店を 出さない きまり なので、なぞにも お店は 出さない。
(() => {
  'use strict';
  const PRIZE = null;   // 例：{ main: 'お米 2合', ura: '精米ファイター タオル', how: '…' }。null の あいだは 景品の 文を 出さない

  // 出典（事実の もと）。現地の 札・展示に こたえが 書いて あるかは、check に 書いた とおり 要確認
  const SRC = {
    castle: ['西尾城と旧近衛邸（Aichi Now）', 'https://aichinow.pref.aichi.jp/spots/detail/213/'],
    jisso: ['実相寺（旅する愛知）', 'https://tabi-mag.jp/ai0369'],
    kogane: ['黄金堤（旅する愛知）', 'https://tabi-mag.jp/ai0360/'],
    chochin: ['三河一色大提灯まつり（旅する愛知）', 'https://tabi-mag.jp/mikawaissiki-chochin/'],
    iwase: ['西尾市岩瀬文庫（インターネットミュージアム）', 'https://www.museum.or.jp/museum/11501'],
  };

  // 町の なぞ。from＝ヒントが 見つかる 名所、to＝こたえが 見つかる 名所（spots.json の id）。letter＝合言葉の 1文字、rule＝こたえの どこを とるか
  const TOWNS = {
    nishio: {
      name: '西尾', word: 'しんまい', shuf: ['い', 'ま', 'ん', 'し'],
      wordHint: 'お米の 農家さんが 一年で いちばん 待ちわびる もの。',
      quests: [
        { id: 'q1', part: 1, from: 'nishio-castle', to: 'jissoji', letter: 'し', rule: 'こたえの はじめの 文字', src: ['castle', 'jisso'],
          cards: ['本丸の すみに、鬼門を まもる 櫓が ある。その 名に 入る 2つの 動物を おぼえて おこう。',
            '牛と 虎か。西尾の 抹茶は、吉良氏が 建てた 古い 寺に 植えた 茶の 実が 始まりと 伝わる。次は その 寺だね。'],
          q: '境内の まんなかに 建つ、県の 文化財の お堂の 名前は？', a: ['しゃかどう', '釈迦堂'] },
        { id: 'q2', part: 1, from: 'iwase-bunko', to: 'nishio-castle', letter: 'ん', rule: 'こたえの おわりの 文字', src: ['iwase', 'castle'],
          cards: ['古い 本には、真鍮（しんちゅう）を「鍮石（ちゅうじゃく）」と よぶ 書き方が 出て くる。',
            'その よび名を もつ 門が、お城の 跡に 建って いるよ。二の丸の 表門さ。'],
          q: '二の丸の 表門の 名前は？（漢字3文字か ひらがなで）', a: ['ちゅうじゃくもん', '鍮石門'] },
        { id: 'q3', part: 1, from: 'isshiki-suwa', to: 'isshiki-manabi', letter: 'ま', rule: 'こたえの はじめの 文字', src: ['chochin'],
          cards: ['永禄の ころ、海の 魔物を 追いはらう ため、村人は かがり火を たいた。その 火は、やがて 大きな 灯りに かわった。',
            '祭りの 日で なくても、町の 学びの館で その すがたが 見られるよ。6つの 組の うち、いちばん 大きいのは どこだろう。'],
          q: 'いちばん 大きい 大提灯を もつ 組は？（ひらがなで）', a: ['まはまぐみ', '間浜組', 'まはま'] },
        { id: 'q4', part: 1, from: 'kogane-zutsumi', to: 'kogane-zutsumi', letter: 'い', rule: 'こたえの はじめの 文字', src: ['kogane'],
          cards: ['1686年、吉良上野介が 村を 洪水から まもる ため、自分の お金で 築いた 堤。名前の 色を よく 見て。',
            'この 堤の おかげで、まわりの 田んぼは その 色に 実るように なったと 伝わる。'],
          q: '堤が できてから、黄金色に 実るように なった ものは？', a: ['いなほ', '稲穂', 'いね', '稲'] },
        { id: 'u1', part: 2, from: 'iwase-bunko', to: 'iwase-bunko', src: ['iwase'],
          cards: ['明治41年、古い 本を だれでも 無料で 読めるように した 人が いる。', '館の 中で、始めた 人の 名前を さがして ごらん。'],
          q: 'この 文庫を 始めた 人の 名前は？（ひらがな、名字と 名前）', a: ['いわせやすけ', '岩瀬弥助'] },
        { id: 'u2', part: 2, from: 'kogane-zutsumi', to: 'kogane-zutsumi', src: ['kogane'],
          cards: ['黄金堤は 高さ およそ 4メートル。瀬戸山と 岡山の あいだを むすぶ。', '歩いて みると、思ったより 長いよ。'],
          q: '黄金堤の 長さは、およそ 何メートル？（数字で）', a: ['180'] },
        { id: 'u3', part: 2, from: 'isshiki-manabi', to: 'isshiki-manabi', src: ['chochin'],
          cards: ['いちばん 大きい 大提灯は、胴まわりの 直径が 5.6メートル。', '長さの ほうも、展示で たしかめて ごらん。'],
          q: 'いちばん 大きい 大提灯の 長さは 何メートル？（数字で）', a: ['10'] },
        { id: 'u4', part: 2, from: 'konoe-tei', to: 'konoe-tei', src: ['castle'],
          cards: ['歴史公園には、数寄屋風の 屋敷と、京風の 庭が ある。', '抹茶が 飲める ほうの 屋敷は、ある 公家の 名前が ついて いるよ。'],
          q: '抹茶が 飲める、数寄屋風の 屋敷の 名前は？', a: ['きゅうこのえてい', '旧近衛邸', 'このえてい', '近衛邸'] },
      ],
      // あちこちに ちらした ひとこと（その 名所に 着くと ふえる）
      tips: [
        { spot: 'nishio-station', t: 'お城の 跡は、この 駅から 歩いて 15分ほど。' },
        { spot: 'konoe-tei', t: 'この 屋敷では 西尾の 抹茶が 飲める。抹茶の 始まりの 話は、北の ほうの 古い 寺に 伝わる。' },
        { spot: 'jissoji', t: 'この 寺は 1271年に 吉良満氏が 建てた。吉良氏の 名は、東の 吉良町にも 残る。' },
        { spot: 'isshiki-manabi', t: '一色の 大提灯は、いちばん 大きい もので 長さ 10メートル。' },
        { spot: 'nishio-station', t: '合言葉は ひらがな 4文字。お米の 農家さんが 一年で いちばん 待ちわびる もの。' },
      ],
    },
  };

  window.NSG_NAZO_TOWNS = TOWNS;   // プレイテスト（tools/playtest.js の nazotoki）が 中身を 確かめる
  const ED = window.NSG_EDITION || { id: 'shop' };
  const townId = ED.id === 'shop' || ED.id === 'city' ? 'nishio' : ED.id;
  const Z = TOWNS[townId];
  if (!Z) return;   // まだ なぞの ない 町では 何も しない

  const KEY = 'nsg_nazo_' + (ED.id || 'shop');
  const load = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
  let S = load();
  S.solved = S.solved && typeof S.solved === 'object' ? S.solved : {};
  S.seen = Array.isArray(S.seen) ? S.seen : null;   // null：まだ 一度も 見て いない（はじめは 知らせない）
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  // こたえの くらべ方：空白・句読点を ぬき、カタカナ→ひらがな、全角数字→半角、おわりの 単位を ぬく
  const norm = s => String(s || '').trim().replace(/[\s\u3000・、。]/g, '').replace(/[ァ-ン]/g, c => String.fromCharCode(c.charCodeAt(0) - 96))
    .replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/．/g, '.').toLowerCase()
    .replace(/(メートル|めーとる|ｍ|m|キロ|きろ|km|年|分|種類|種)$/, '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const G = () => window.nishioGo;
  const visits = () => { try { return (G() && G().state && G().state.visits) || {}; } catch (e) { return {}; } };
  const been = id => !!visits()['f-' + id];
  const spotName = id => { try { const s = G().spots.find(x => x.id === 'f-' + id); return s ? s.name : id; } catch (e) { return id; } };

  const part1 = () => Z.quests.filter(q => q.part === 1);
  const part2 = () => Z.quests.filter(q => q.part === 2);
  const live = q => q.part === 1 || !!S.word;
  const gotHint = q => live(q) && been(q.from);
  const canAnswer = q => gotHint(q) && been(q.to);
  const allPart1 = () => part1().every(q => S.solved[q.id]);
  const items = () => [...Z.quests.filter(gotHint).map(q => 'q:' + q.id), ...Z.tips.map((t, i) => been(t.spot) ? 't:' + i : '').filter(Boolean)];

  // 見た 目（ゲームの 色に 合わせ、文字は 大きめ・少なめ）
  const css = document.createElement('style');
  css.textContent = `.nazo-win{position:fixed;inset:0;z-index:4000;background:rgba(20,16,8,.55);display:flex;align-items:flex-end;justify-content:center}
.nazo-win[hidden]{display:none}
.nazo-box{background:var(--card,#fffaf0);color:var(--ink,#3a2e1f);width:min(560px,100%);max-height:88vh;overflow:auto;border-radius:16px 16px 0 0;padding:14px 14px 22px;box-shadow:0 -4px 20px rgba(0,0,0,.25)}
.nazo-box h2{font-size:1.15em;margin:0 0 8px;display:flex;justify-content:space-between;align-items:center}
.nazo-word{display:flex;gap:8px;justify-content:center;margin:6px 0 12px}
.nazo-word i{font-style:normal;width:2.2em;height:2.2em;border:2px solid #c9a75a;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:1.3em;background:#fff6dc}
.nazo-q{border:1px solid #e3d3a8;border-radius:10px;padding:10px;margin:8px 0;background:rgba(255,255,255,.6)}
.nazo-q.done{opacity:.8;background:#f2f7e8}
.nazo-q p{margin:4px 0;line-height:1.55}
.nazo-q .say{padding-left:.6em;border-left:3px solid #c9a75a}
.nazo-q form{display:flex;gap:6px;margin-top:6px}
.nazo-q input{flex:1;font-size:1em;padding:6px;border:1px solid #c9a75a;border-radius:6px;min-width:0}
.nazo-q small,.nazo-src{color:#7a6a50}
.nazo-src{font-size:.8em;margin-top:12px}
.nazo-src a{color:inherit}
.nazo-cert{text-align:center;border:3px double #c9a75a;border-radius:12px;padding:12px;margin:10px 0;background:#fff6dc}`;
  document.head.appendChild(css);

  const win = document.createElement('div');
  win.className = 'nazo-win'; win.id = 'nazoWin'; win.hidden = true; win.setAttribute('role', 'dialog'); win.setAttribute('aria-label', 'まちの なぞとき');
  win.innerHTML = '<div class="nazo-box" id="nazoBox"></div>';
  document.body.appendChild(win);
  const box = win.querySelector('#nazoBox');
  win.addEventListener('click', e => { if (e.target === win) close(); });

  function questHtml(q) {
    if (!gotHint(q)) return `<div class="nazo-q" data-q="${q.id}"><p>❓ <b>？？？</b></p><p><small>📍 ${esc(spotName(q.from))}に 着くと ヒントが 見つかる</small></p></div>`;
    const say = q.cards.map((t, i) => `<p class="${i ? 'say' : ''}">${i ? '🗣 ' : '🪧 '}${esc(t)}</p>`).join('');
    if (S.solved[q.id]) return `<div class="nazo-q done" data-q="${q.id}">${say}<p>✅ <b>${esc(q.a[0])}</b>${q.letter ? `　→「${esc(q.letter)}」` : ''}</p></div>`;
    const ask = `<p><b>${esc(q.q)}</b></p>`;
    if (!canAnswer(q)) return `<div class="nazo-q" data-q="${q.id}">${say}${ask}<p><small>📍 こたえの 場所に 着いたら 書ける${q.from === q.to ? '（この 名所で）' : ''}</small></p></div>`;
    return `<div class="nazo-q" data-q="${q.id}">${say}${ask}${q.rule ? `<p><small>合言葉には ${esc(q.rule)}を つかう</small></p>` : ''}<form data-ans="${q.id}"><input name="a" autocomplete="off" aria-label="こたえ"><button type="submit" class="btn">こたえる</button></form><p class="nazo-msg" aria-live="polite"></p></div>`;
  }

  function render() {
    const got = part1().filter(q => S.solved[q.id]).map(q => q.letter);
    const letters = Z.shuf.map(c => `<i>${got.includes(c) ? esc(c) : '？'}</i>`).join('');
    let h = `<h2><span>🔎 ${esc(Z.name)}の なぞとき</span><button type="button" class="btn mini" data-nazo-close>とじる</button></h2>`;
    h += `<div class="nazo-word" aria-label="合言葉の 文字">${letters}</div>`;
    if (allPart1() && !S.word) h += `<div class="nazo-q"><p><b>4つの 文字を ならべかえて、合言葉は？</b></p><p><small>${esc(Z.wordHint)}</small></p><form data-word="1"><input name="a" autocomplete="off" aria-label="合言葉"><button type="submit" class="btn">こたえる</button></form><p class="nazo-msg" aria-live="polite"></p></div>`;
    if (S.word) h += `<div class="nazo-cert"><p>📜 <b>${esc(Z.name)} なぞとき証</b></p><p>合言葉「${esc(Z.word)}」</p>${PRIZE && PRIZE.main ? `<p>🎁 ${esc(PRIZE.main)}</p>` : ''}</div>`;
    h += part1().map(questHtml).join('');
    if (S.word) {
      h += `<h2><span>🌙 裏の なぞ</span></h2>` + part2().map(questHtml).join('');
      if (part2().every(q => S.solved[q.id])) h += `<div class="nazo-cert"><p>🌕 <b>${esc(Z.name)} 裏の なぞとき証</b></p>${PRIZE && PRIZE.ura ? `<p>🎁 ${esc(PRIZE.ura)}</p>` : ''}</div>`;
    }
    const tips = Z.tips.filter(t => been(t.spot));
    if (tips.length) h += `<h2><span>📝 あつめた ひとこと</span></h2>` + tips.map(t => `<p class="nazo-q">💬 ${esc(t.t)}</p>`).join('');
    const used = [...new Set(Z.quests.filter(gotHint).flatMap(q => q.src || []))];
    if (used.length) h += `<p class="nazo-src">出典：${used.map(k => `<a href="${SRC[k][1]}" target="_blank" rel="noopener">${esc(SRC[k][0])}</a>`).join('・')}</p>`;
    box.innerHTML = h;
  }

  box.addEventListener('click', e => { if (e.target.closest('[data-nazo-close]')) close(); });
  box.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, inp = f.querySelector('input'), v = norm(inp && inp.value), msg = f.parentNode.querySelector('.nazo-msg');
    if (!v) return;
    if (f.dataset.word) {
      if (v === norm(Z.word)) { S.word = Date.now(); save(); render(); toast('📜 なぞとき証を もらった'); }
      else if (msg) msg.textContent = 'ちがうみたい。ならべかえて みりん';
      return;
    }
    const q = Z.quests.find(x => x.id === f.dataset.ans);
    if (!q || !canAnswer(q)) return;
    if (q.a.some(a => norm(a) === v)) { S.solved[q.id] = Date.now(); save(); render(); toast('✅ なぞが とけた'); }
    else if (msg) msg.textContent = 'ちがうみたい。もう一度 見て みりん';
  });

  const toast = t => { try { G().toast(t); } catch (e) {} };
  function open() { render(); win.hidden = false; markSeen(); }
  function close() { win.hidden = true; refreshCard(); }
  function markSeen() { S.seen = items(); save(); }

  // きろく の 画面に 入口の 札を 置く（モデルコースの 札の あと）
  let card = null;
  function refreshCard() {
    if (!card) return;
    const n = part1().filter(q => S.solved[q.id]).length;
    const note = card.querySelector('small');
    if (note) note.textContent = S.word ? '📜 なぞとき証' : `とけた なぞ ${n}/${part1().length}`;
  }
  function mount() {
    if (card || !document.getElementById('panel-log')) return;
    card = document.createElement('div');
    card.className = 'card jump-card nazo-card';
    card.innerHTML = '<p><b>🔎 まちの なぞとき</b><small></small></p><button type="button" class="btn" id="nazoBtn">ひらく</button>';
    const after = document.querySelector('#panel-log .course-card');
    if (after && after.parentNode) after.parentNode.insertBefore(card, after.nextSibling);
    else document.getElementById('panel-log').appendChild(card);
    card.querySelector('#nazoBtn').addEventListener('click', open);
    refreshCard();
  }

  // 名所に 着いて 新しい ヒントが ふえたら、小さく 知らせる（はじめて 読み込んだ ときは、もう ある ぶんを 知らせない）
  function watch() {
    if (!G() || !G().state) return;
    const now = items();
    if (!S.seen) { S.seen = now; save(); return; }
    const fresh = now.filter(k => !S.seen.includes(k));
    if (!fresh.length) return;
    S.seen = [...S.seen, ...fresh]; save();
    toast(fresh.some(k => k[0] === 'q') ? '🔎 なぞの ヒントを みつけた（きろく）' : '💬 なぞの ひとことを みつけた（きろく）');
    if (!win.hidden) render();
  }

  const start = () => { mount(); watch(); setInterval(watch, 3000); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();

  window.nsgNazo = { open, close, render, norm, get state() { return S; }, TOWNS, get town() { return townId; }, PRIZE };   // テスト用
})();
