"""碧南：spots.json の一過性の失敗・無応答で行き先を失わない（2026-12-10）。

前は fetch 1回きり・時間切れなしで、1回失敗すれば開き直し案内、応答が来なければ
読み込み文のまま無期限だった。6秒で打ち切り、間隔を空けて合計3回まで静かに
取り直す。新しい文字・ボタンはなく、成功処理は1回だけ、全部失敗時のみ既存の失敗文。
タイマーは偽物に差し替えて、実時間で待たずに動きを確かめる。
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
  const SRC = fs.readFileSync('hekinan-go/game.js', 'utf8');
  const SPOTS = { spots: [
    { id: 'hekinan-station', name: '碧南駅', lat: 1, lng: 1 },
    { id: 'hekinan-park', name: '碧南公園', lat: 2, lng: 2 },
  ] };
  const flush = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r)); };

  function run(kind) {
    const timers = [];
    const el = () => ({ textContent: '', classList: { add() {}, remove() {} }, addEventListener() {} });
    const destination = { ...el(), options: [], value: '', disabled: false,
                          add(o) { this.options.push(o); }, selectedOptions: [{}] };
    const status = el();
    const els = { destination, walkStatus: status, toast: el(), komeTalk: el() };
    let calls = 0; const caches = [];
    const ok = () => Promise.resolve({ ok: true, json: () => Promise.resolve(SPOTS) });
    const fetch = (url, opts = {}) => {
      calls++; caches.push(opts.cache || null);
      if (kind === 'ok') return ok();
      if (kind === 'allFail') return Promise.resolve({ ok: false });
      if (kind === 'failThenOk') return calls === 1 ? Promise.resolve({ ok: false }) : ok();
      if (kind === 'badThenOk') return calls === 1
        ? Promise.resolve({ ok: true, json: () => Promise.resolve({ spots: [] }) }) : ok();
      if (kind === 'hangThenOk') {
        if (calls > 1) return ok();
        return new Promise((_, reject) => {
          if (opts.signal) opts.signal.addEventListener('abort', () => reject(new Error('abort')));
        });
      }
      throw new Error(kind);
    };
    const win = {
      NSG_EDITION: { center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } },
      HEKINAN_LINES: { loading: 'LOADING', failed: 'FAILED', done: 'DONE', goal: n => 'GOAL ' + n,
                    arrive: n => 'ARRIVE ' + n, idle: ['x'], howto: [],
                    festival: () => '', festivalNow: () => '', festivalHere: () => '' },
    };
    const ctx = vm.createContext({
      window: win, console, fetch, AbortController,
      document: { getElementById: id => els[id] || null, querySelectorAll: () => [],
                  createElement: () => el(), hidden: false },
      Option: class { constructor(name, id) { this.name = name; this.id = id; } },
      setInterval: () => 0,
      setTimeout: (fn, ms) => { timers.push({ fn, ms, cleared: false }); return timers.length; },
      clearTimeout: id => { if (timers[id - 1]) timers[id - 1].cleared = true; },
    });
    vm.runInContext(SRC, ctx);
    return { timers, destination, status, win, caches, calls: () => calls };
  }

  (async () => {
    const out = {};
    for (const kind of ['ok', 'failThenOk', 'badThenOk', 'hangThenOk', 'allFail']) {
      const g = run(kind);
      const seen = [];
      for (let step = 0; step < 12; step++) {
        await flush();
        seen.push(g.status.textContent);
        const t = g.timers.find(t => !t.cleared && !t.fired);
        if (!t) break;
        t.fired = true; t.fn();
      }
      await flush();
      out[kind] = { calls: g.calls(), caches: g.caches, options: g.destination.options.length,
                    value: g.destination.value, disabled: g.destination.disabled,
                    status: g.status.textContent, sawFailed: seen.includes('FAILED'),
                    delays: g.timers.map(t => t.ms) };
    }
    console.log(JSON.stringify(out));
  })();
""")


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_spots_are_retried_quietly():
    r = subprocess.run(["node", "-e", CODE], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[-500:]
    out = json.loads(r.stdout)
    # ふつうに読めるときは1回だけ
    assert out["ok"]["calls"] == 1 and out["ok"]["options"] == 2
    assert out["ok"]["value"] == "f-hekinan-station" and out["ok"]["disabled"] is False
    # 1回失敗・中身が空・無応答（時間切れ）でも取り直して入り、失敗文は出ない・二重追加なし
    for kind in ("failThenOk", "badThenOk", "hangThenOk"):
        assert out[kind]["calls"] == 2, kind
        assert out[kind]["options"] == 2, kind
        assert out[kind]["value"] == "f-hekinan-station", kind
        assert out[kind]["sawFailed"] is False, kind
        assert out[kind]["caches"][1] == "reload", kind
    assert 6000 in out["hangThenOk"]["delays"]      # 無応答は6秒で打ち切る
    # 全部失敗：合計3回で止まり、既存の失敗文だけ
    assert out["allFail"]["calls"] == 3
    assert out["allFail"]["status"] == "FAILED"
    assert out["allFail"]["options"] == 0
