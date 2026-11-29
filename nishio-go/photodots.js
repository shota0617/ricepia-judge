// にしおさんぽGO：写真ドット（西尾の写真から作ったドット絵）
// ・photodots.json（写真→ドット絵の変換ループが作る一覧）を読み、ドット絵帳の下に「写真ドット」欄を足すだけの追加モジュール
// ・既存のドット絵帳（dots.js の番号・セーブ・配布）には一切触らない。json が読めなければ何もしない
(() => {
  'use strict';
  const grid = document.getElementById('dotGrid');
  if (!grid || document.getElementById('photoDots')) return;
  fetch('nishio-go/photodots.json').then(r => (r.ok ? r.json() : null)).then(list => {
    if (!Array.isArray(list) || !list.length) return;
    const h = document.createElement('h3');
    h.id = 'photoDots';
    h.textContent = '📷 写真ドット ';
    const sm = document.createElement('small');
    sm.textContent = list.length + '枚';
    h.appendChild(sm);
    const note = document.createElement('p');
    note.className = 'note';
    note.textContent = '西尾の写真から作ったドット絵。これから ふえていく';
    const box = document.createElement('div');
    box.className = 'dot-grid';
    for (const it of list) {
      if (!it || !it.file) continue;
      const fig = document.createElement('figure');
      const img = document.createElement('img');
      img.src = 'nishio-go/photodots/' + it.file;
      img.alt = it.name || '';
      img.width = 96; img.height = 96; img.loading = 'lazy';
      const cap = document.createElement('figcaption');
      cap.textContent = it.name || it.caption || '';
      fig.appendChild(img); fig.appendChild(cap);
      box.appendChild(fig);
    }
    grid.after(h, note, box);
  }).catch(() => { /* 読めなければ何もしない */ });
})();
