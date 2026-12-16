// さんぽの あそび。名前は らいすぴあ の ものだけ。歩く 地図の 到着や 保存の 名前は 変えない。
// タイムさんぽは 迷路の あいだだけ。歩いて いる 間は 時計を 出さない。
(() => {
  'use strict';
  const LIST = [
    { id: 'pyon', name: 'ぴょん', group: 'あそび', blurb: 'お米が はねて、わら束を またぐ' },
    { id: 'time', name: 'タイムさんぽ', group: '迷路', blurb: '迷路の あいだだけ。のぼり旗で 時間が のびる' },
    { id: 'tsuya', name: 'つやつや', group: 'あそび', blurb: '続けて はねると、少しの あいだ 光って 通りぬける' },
    { id: 'lap', name: 'もう一周', group: 'カード', blurb: 'その まちの カードを ぜんぶ 集めると、同じ 道を もう 一周' },
    { id: 'soap', name: '米ぬか シャボン', group: 'あそび', blurb: 'シャボンで 目の 前の わら束を 消す' },
    { id: 'balloon', name: '風船つつき', group: 'あそび', blurb: '上に 来る 風船を つつく。端末を 起こすと 矢が ふえる' },
    { id: 'hurdle', name: 'あぜ道 ハードル', group: 'あそび', blurb: '自分の 前回の 記録と だけ くらべる。順位も 景品も ない' },
    { id: 'dance', name: '田植え おどり', group: 'あそび', blurb: '見せた 手順を おぼえて まねる' },
    { id: 'balls', name: '玉入れ', group: 'あそび', blurb: 'お米つぶを 穴へ 入れる' },
    { id: 'mill', name: 'ふって 精米', group: 'あそび', blurb: 'ふるほど 白く なり、遠くまで 転がる' },
    { id: 'bumper', name: 'はねる まる', group: 'しかけ', blurb: '当たると 反対へ はねる まる' },
    { id: 'hole', name: 'とび穴', group: 'しかけ', blurb: 'はいると 矢印の ほうへ はねる' },
    { id: 'square', name: '四角の とび穴', group: 'しかけ', blurb: '四角の 穴。出ると つやつやに なる' },
    { id: 'bounce', name: 'はねる 床', group: 'しかけ', blurb: '乗ると 小さく はねる 床' },
    { id: 'tramp', name: '大きく はねる 床', group: 'しかけ', blurb: '乗ると 大きく はねる 床' },
    { id: 'flag', name: 'のぼり旗', group: 'しかけ', blurb: '迷路の 途中の 旗。ここで 時間を 足し、再開の 場所に する' },
    { id: 'switch', name: '時間で もどる スイッチ', group: 'しかけ', blurb: '踏むと 動き、しばらく すると もどる' },
    { id: 'key', name: '鍵の 扉', group: 'しかけ', blurb: '鍵を 持って いると ひらく 扉' },
    { id: 'crumb', name: 'くずれる 床', group: 'しかけ', blurb: '乗って いると くずれる 床' },
    { id: 'raft', name: 'いかだ', group: 'しかけ', blurb: '水の 上を 進む 足場' },
    { id: 'cloud', name: 'のれる 雲', group: 'しかけ', blurb: '乗って 移動できる 雲' },
    { id: 'cannon', name: '打ち出し', group: 'しかけ', blurb: 'はいると 前へ 打ち出される' },
    { id: 'chest', name: 'たからばこ', group: 'しかけ', blurb: 'あけると 小さな しるしが 手に はいる。景品は ない' },
    { id: 'bonus', name: '時間の おまけ', group: 'しかけ', blurb: '迷路の 区切りで 時間を 足す' },
    { id: 'warp', name: 'ワープの 門', group: 'しかけ', blurb: '触れると 同じ 迷路の 別の 門へ 移る' },
    { id: 'gate', name: '色の 門', group: 'しかけ', blurb: '同じ 色の 門が ひらく' },
    { id: 'mesh', name: 'かくれる 金網', group: 'しかけ', blurb: 'うしろに かくれる 金網' },
  ];

  function anotherLap(got, total) {
    return typeof got === 'number' && typeof total === 'number' && total > 0 && got >= total;
  }
  function timeWalk(mazeOn, left, add) {
    if (!mazeOn) return null;
    const base = typeof left === 'number' && isFinite(left) ? left : 60;
    const plus = typeof add === 'number' && isFinite(add) ? add : 0;
    return Math.max(0, base + plus);
  }
  function glossy(jumps) {
    return typeof jumps === 'number' && jumps >= 3;
  }
  function millWhite(shakes) {
    const n = typeof shakes === 'number' && shakes > 0 ? shakes : 0;
    return { white: Math.max(0, Math.min(1, n / 12)), far: Math.round(n * 1.5) };
  }

  let panel = null;
  let jumps = 0;
  let ghost = null;
  let shakes = 0;
  let arrows = 1;
  let mazeLeft = 60;

  function mazeOn() {
    try {
      const P = window.nishioPixel;
      return !!(P && P.maze && typeof P.maze.on === 'function' && P.maze.on());
    } catch (e) { return false; }
  }
  function owned() {
    try {
      const G = window.nishioGotouchiCards;
      if (!G || !G.cityCards) return { got: 0, total: 0 };
      const list = G.cityCards.list();
      return { got: G.cityCards.got().length, total: list.length };
    } catch (e) { return { got: 0, total: 0 }; }
  }

  function field(html) {
    return `<div class="xm-field">${html}</div><p class="xm-msg" role="status"></p>`;
  }
  function play(id, host) {
    const msg = () => host.querySelector('.xm-msg');
    if (id === 'pyon' || id === 'tsuya' || id === 'soap') {
      host.innerHTML = field('<button type="button" data-go="jump">ぴょん</button> <button type="button" data-go="soap">米ぬか シャボン</button><div class="xm-lane"><i class="xm-rice"></i><i class="xm-bale"></i></div>');
      host.onclick = e => {
        const go = e.target.getAttribute && e.target.getAttribute('data-go');
        if (go === 'soap') {
          const bale = host.querySelector('.xm-bale');
          if (bale) bale.remove();
          msg().textContent = 'わら束が きえた';
          return;
        }
        if (go !== 'jump') return;
        jumps++;
        const rice = host.querySelector('.xm-rice');
        if (rice) { rice.classList.remove('up'); void rice.offsetWidth; rice.classList.add('up'); }
        msg().textContent = glossy(jumps) ? 'つやつや。障害を すり抜けられる' : 'ぴょん ' + jumps;
      };
      return;
    }
    if (id === 'time' || id === 'flag' || id === 'bonus') {
      if (!mazeOn()) {
        host.innerHTML = '<p>タイムさんぽは 迷路の あいだだけ。歩いて いる 間は 出さない。</p>';
        return;
      }
      host.innerHTML = field('<b class="xm-clock"></b> <button type="button" data-go="flag">のぼり旗</button>');
      const tick = () => {
        if (!host.isConnected || !mazeOn()) { host.innerHTML = '<p>迷路を 出たので 時計を 止めた。</p>'; return; }
        mazeLeft = timeWalk(true, mazeLeft, 0);
        const clock = host.querySelector('.xm-clock');
        if (clock) clock.textContent = mazeLeft + ' 秒';
        if (mazeLeft > 0) { mazeLeft -= 1; setTimeout(tick, 1000); }
      };
      tick();
      host.onclick = e => {
        if (e.target.getAttribute && e.target.getAttribute('data-go') === 'flag') {
          mazeLeft = timeWalk(true, mazeLeft, 15);
          msg().textContent = 'のぼり旗で 15秒 のびた';
        }
      };
      return;
    }
    if (id === 'lap') {
      const o = owned();
      host.innerHTML = '<p>' + (anotherLap(o.got, o.total) ? 'もう一周。同じ まちを はじめから 歩ける。順位も 景品も ない。' : 'カードは ' + o.got + ' / ' + o.total + '。ぜんぶ 集まると もう一周。') + '</p>';
      return;
    }
    if (id === 'balloon') {
      host.innerHTML = field('<button type="button" data-go="tilt">端末を 起こす</button><div class="xm-balloons"></div>');
      const box = host.querySelector('.xm-balloons');
      const add = n => { for (let i = 0; i < n; i++) { const b = document.createElement('button'); b.type = 'button'; b.textContent = '風船'; b.onclick = () => b.remove(); box.appendChild(b); } };
      add(3);
      host.querySelector('[data-go="tilt"]').onclick = () => { arrows++; add(1); msg().textContent = '矢が ' + arrows + ' 本'; };
      return;
    }
    if (id === 'hurdle') {
      host.innerHTML = field('<button type="button" data-go="go">スタート</button>');
      host.onclick = e => {
        if (!e.target.getAttribute || e.target.getAttribute('data-go') !== 'go') return;
        const t0 = performance.now();
        e.target.textContent = 'ハードル';
        e.target.onclick = () => {
          const sec = (performance.now() - t0) / 1000;
          const prev = ghost;
          ghost = sec;
          msg().textContent = prev == null ? sec.toFixed(1) + ' 秒。これが 前回の 記録。' : sec.toFixed(1) + ' 秒。前回は ' + prev.toFixed(1) + ' 秒。';
        };
      };
      return;
    }
    if (id === 'dance') {
      const steps = ['うえ', 'みぎ', 'した', 'ひだり'];
      const seq = [0, 1, 2, 1].map(i => steps[i]);
      let at = 0;
      host.innerHTML = field('<p>おぼえて：' + seq.join(' → ') + '</p>' + steps.map(s => `<button type="button" data-step="${s}">${s}</button>`).join(' '));
      host.onclick = e => {
        const s = e.target.getAttribute && e.target.getAttribute('data-step');
        if (!s) return;
        if (s === seq[at]) at++; else at = 0;
        msg().textContent = at >= seq.length ? 'おなじ 手順。' : 'つぎは ' + seq[at];
      };
      return;
    }
    if (id === 'balls') {
      host.innerHTML = field('<button type="button" data-go="drop">お米を 穴へ</button><b>0</b>');
      let n = 0;
      host.onclick = e => {
        if (e.target.getAttribute && e.target.getAttribute('data-go') === 'drop') {
          n++;
          host.querySelector('b').textContent = String(n);
        }
      };
      return;
    }
    if (id === 'mill') {
      host.innerHTML = field('<button type="button" data-go="shake">ふる</button>');
      host.onclick = e => {
        if (!(e.target.getAttribute && e.target.getAttribute('data-go') === 'shake')) return;
        shakes++;
        const m = millWhite(shakes);
        msg().textContent = '白さ ' + Math.round(m.white * 100) + '。遠さ ' + m.far;
      };
      return;
    }
    host.innerHTML = '<p>' + (LIST.find(x => x.id === id) || {}).blurb + '</p><p>この しかけは 見本。歩く 迷路の 到着や 道は 変えない。</p>';
  }

  function open(anchor) {
    if (!panel) {
      panel = document.createElement('section');
      panel.id = 'nsgExtras';
      panel.setAttribute('aria-label', 'さんぽの あそび');
      panel.style.cssText = 'position:fixed;inset:auto 8px 8px 8px;max-height:70vh;overflow:auto;z-index:1500;background:#f7f1df;color:#243024;border:2px solid #c4a15a;border-radius:16px;padding:10px;font:14px/1.45 sans-serif';
      document.body.appendChild(panel);
    }
    const groups = [...new Set(LIST.map(x => x.group))];
    panel.innerHTML = '<header><b>さんぽの あそび</b> <button type="button" data-x>とじる</button></header>'
      + groups.map(g => `<h3>${g}</h3>` + LIST.filter(x => x.group === g).map(x => `<button type="button" data-id="${x.id}">${x.name}</button>`).join(' ')).join('')
      + '<div class="xm-play"></div>';
    panel.onclick = e => {
      if (e.target.getAttribute && e.target.getAttribute('data-x') != null) { panel.remove(); panel = null; return; }
      const id = e.target.getAttribute && e.target.getAttribute('data-id');
      if (!id) return;
      play(id, panel.querySelector('.xm-play'));
    };
    if (anchor && anchor.appendChild && panel.parentElement !== document.body) document.body.appendChild(panel);
  }

  if (typeof document !== 'undefined' && document.head) {
    const style = document.createElement('style');
    style.textContent = '#nsgExtras button{min-height:40px;margin:3px;border-radius:999px;border:1px solid #2f5e32;background:#fff;color:#243024;font:inherit}.xm-lane{position:relative;height:72px;margin-top:8px;background:#e7f0dc;border-radius:10px}.xm-rice{position:absolute;left:12px;bottom:8px;width:16px;height:16px;background:#f7f1df;border:2px solid #c4a15a;border-radius:50%}.xm-rice.up{bottom:40px}.xm-bale{position:absolute;left:48px;bottom:8px;width:22px;height:14px;background:#c4a15a}';
    document.head.appendChild(style);
  }

  window.nsgExtras = { LIST, anotherLap, timeWalk, glossy, millWhite, open };
})();
