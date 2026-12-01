// あんじょうさんぽGO：写真ドットへの いいね（♡）
// ・ドット絵帳（photodots.js が足す「写真ドット」欄）と 写真ドット一覧（photodots.html）の 写真ドットの figure に ♡ボタンを足す追加モジュール
// ・押したかどうかは その人の端末にだけ おぼえる（localStorage）。ほかの人と比べない・順位は作らない
// ・数は /api/feedback（kind: dotlike）へ 静かに送って数えるだけ（送るのは ドット絵のファイル名だけ。個人を特定する情報は送らない）
// ・読み込みや送信に失敗しても、絵帳・一覧の従来の動きは何も変わらない
(() => {
  'use strict';
  const KEY = 'anjDotLikes';
  const started = Date.now();
  const st = document.createElement('style');
  st.textContent = '.dot-like{display:block;margin:6px auto 0;background:none;border:0;font-size:20px;line-height:1;cursor:pointer;color:#b8ab98;padding:2px 8px}.dot-like.on{color:#e5484d}';
  if (document.head) document.head.appendChild(st);
  const load = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '[]');
      return new Set(Array.isArray(v) ? v.filter(x => typeof x === 'string') : []);
    } catch (e) { return new Set(); }
  };
  const liked = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...liked])); } catch (e) { /* 保存できなくても押せる */ } };
  function send(file) {
    try {
      fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'dotlike', file, t: Date.now() - started, hp: '' }),
      }).catch(() => { /* 送れなくても ハートは残る */ });
    } catch (e) { /* 同上 */ }
  }
  function enhance(fig) {
    if (!fig || fig.dataset.likeReady) return;
    const img = fig.querySelector('img');
    if (!img) return;
    const m = (img.getAttribute('src') || '').match(/photodots\/([^/?#]+)$/);
    if (!m) return;   // 写真ドット以外の figure（従来のドット絵帳など）には付けない
    let file;
    try { file = decodeURIComponent(m[1]); } catch (e) { file = m[1]; }
    fig.dataset.likeReady = '1';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dot-like';
    btn.setAttribute('aria-label', 'いいね');
    const paint = () => {
      const on = liked.has(file);
      btn.textContent = on ? '♥' : '♡';
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    };
    btn.addEventListener('click', () => {
      if (liked.has(file)) { liked.delete(file); save(); paint(); }
      else { liked.add(file); save(); paint(); send(file); }
    });
    paint();
    fig.appendChild(btn);
  }
  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.tagName === 'FIGURE') enhance(root);
    root.querySelectorAll('figure').forEach(enhance);
  }
  scan(document);
  // ドット絵帳の写真ドット欄は photodots.js が あとから足すので、追加された figure も拾う
  if (document.body && typeof MutationObserver === 'function') {
    new MutationObserver(ms => {
      for (const mu of ms) for (const n of mu.addedNodes) if (n && n.nodeType === 1) scan(n);
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
