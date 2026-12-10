"""西尾：隠れた写真ドット帳を起動時に作らない（2026-12-10）。

前は #panel-log が hidden でも全件（2,500枚超）の figure/img/figcaption を作り、
src を設定してから loading='lazy' を付けていた。きろくでドット絵帳に近づいたとき
初めて1回だけ作り、lazy/async は src より先に付ける。地図の重ね描きは現行どおり。
"""
import json
import shutil
import subprocess
import textwrap
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]

CODE = textwrap.dedent(r"""
  const fs = require('fs'), vm = require('vm');
  class El {
    constructor(tag) { this.tag = tag; this.children = []; this.afterArgs = null; this._src = ''; this.srcAt = null; }
    appendChild(c) { this.children.push(c); return c; }
    after(...a) { this.afterArgs = a; }
    addEventListener() {}
    set src(v) { this.srcAt = { loading: this.loading, decoding: this.decoding }; this._src = v; }
    get src() { return this._src; }
  }
  const grid = new El('div'), panel = new El('section');
  let observer = null;
  class IO {
    constructor(cb, opts) { this.cb = cb; this.opts = opts; this.targets = []; this.off = false; observer = this; }
    observe(t) { this.targets.push(t); }
    disconnect() { this.off = true; }
  }
  const list = [
    { file: 'a_dot.png', name: '甲' },
    { file: 'b_dot.png', name: '乙', caption: '乙の説明' },
    { name: '絵なし' },
  ];
  const ctx = vm.createContext({
    window: {}, console, IntersectionObserver: IO,
    document: {
      getElementById: id => id === 'dotGrid' ? grid : id === 'panel-log' ? panel : null,
      createElement: tag => new El(tag),
    },
    fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(list) }),
  });
  vm.runInContext(fs.readFileSync('nishio-go/photodots.js', 'utf8'), ctx);
  (async () => {
    await new Promise(r => setTimeout(r, 20));
    const boot = { built: !!grid.afterArgs, watching: !!observer && observer.targets[0] === grid,
                   rootIsPanel: !!observer && observer.opts && observer.opts.root === panel };
    let far = null, near = null, again = null;
    if (observer) {
      observer.cb([{ isIntersecting: false }]);
      far = !!grid.afterArgs;
      observer.cb([{ isIntersecting: true }]);
      const [h, note, box] = grid.afterArgs || [];
      near = {
        head: h && h.id, count: h && h.children[0] && h.children[0].textContent,
        figs: box ? box.children.length : 0,
        names: box ? box.children.map(f => f.children[1].textContent) : [],
        srcAt: box ? box.children.map(f => f.children[0].srcAt) : [],
        srcs: box ? box.children.map(f => f.children[0].src) : [],
        off: observer.off,
      };
      const first = grid.afterArgs;
      observer.cb([{ isIntersecting: true }]);
      again = grid.afterArgs === first;
    }
    console.log(JSON.stringify({ boot, far, near, again }));
  })();
""")


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_photobook_is_built_only_when_approached():
    r = subprocess.run(["node", "-e", CODE], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[-500:]
    out = json.loads(r.stdout)
    assert out["boot"] == {"built": False, "watching": True, "rootIsPanel": True}
    assert out["far"] is False
    assert out["near"]["head"] == "photoDots"
    assert out["near"]["count"] == "3枚"          # 見出しの枚数は従来どおり一覧の件数
    assert out["near"]["figs"] == 2
    assert out["near"]["names"] == ["甲", "乙"]    # 並び・文字は変えない
    assert out["near"]["srcAt"] == [{"loading": "lazy", "decoding": "async"}] * 2   # src より先
    assert out["near"]["srcs"] == ["nishio-go/photodots-s/a_dot.webp", "nishio-go/photodots-s/b_dot.webp"]
    assert out["near"]["off"] is True
    assert out["again"] is True                    # 二重に作らない
