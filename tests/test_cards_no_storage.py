"""保存（localStorage）が 使えない 端末でも カードの 部品が 止まらない（2026-12-10 の 検証で 再現：4つの 版とも カードも アルバムも 出なかった。4回中 4回）。"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def _run(window_js, expr):
    code = """
global.window = %s;
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
let err = '';
try { require(process.argv[1]); } catch (e) { err = String(e && e.message); }
const G = window.nishioGotouchiCards;
console.log(JSON.stringify({ err, r: G && G.pickStore ? (%s) : null}));
""" % (window_js, expr)
    out = subprocess.run(['node', '-e', code, str(ROOT / 'nishio-go' / 'gotouchi-cards.js')], capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-400:]
    return json.loads(out.stdout.strip().splitlines()[-1])


THROW = "{ get localStorage() { throw new Error('SecurityError'); }, addEventListener() {} }"
OK = "{ localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {} }"


def test_a_throwing_storage_does_not_stop_the_cards():
    r = _run(THROW, "(() => { const s = G.pickStore(() => { throw new Error('x'); }); s.setItem('a', 1); return [s.getItem('a'), s.getItem('b')]; })()")
    assert 'SecurityError' not in r['err']
    assert r['r'] == ['1', None]         # この 回 だけ の 入れ物 に 入る


def test_a_working_storage_is_used_as_it_is():
    r = _run(OK, "(() => { const real = { getItem() { return 'v'; }, setItem() {} }; return G.pickStore(() => real) === real && G.pickStore(() => null) !== null; })()")
    assert r['r'] is True
