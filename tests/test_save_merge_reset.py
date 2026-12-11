"""保存の 直前に 保存ずみの 記録と 合わせる しくみ（別の タブの 訪問を 消さない）が、
「記録を 消す」と、数を しぼる 配列（さいきんの 行き先 8つ・クーポン 50まで）を もとに もどして いた。"""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = (ROOT / "nishio-go" / "game.js").read_text(encoding="utf-8")


def save_src():
    i = SRC.index("const save = () => {")
    j = SRC.index("\n};", i)
    return SRC[i:j + 3]


def run(body):
    js = """
let disk = {};
const store = { get: (k, d) => (k in disk ? JSON.parse(disk[k]) : d), set: (k, v) => { disk[k] = JSON.stringify(v); return true; }, del: k => { delete disk[k]; } };
const stateKey = () => 'k', toast = () => {};
let S;
""" + save_src() + body
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr[-400:]
    return json.loads(out.stdout)


def test_other_tab_visits_are_still_kept():
    r = run("""
disk.k = JSON.stringify({ v: 1, visits: { a: { t: 5 } }, badges: ['x'] });
S = { v: 1, visits: { b: { t: 9 } }, badges: ['y'] }; save();
console.log(JSON.stringify(S));
""")
    assert set(r["visits"]) == {"a", "b"} and set(r["badges"]) == {"x", "y"}


def test_trimmed_lists_do_not_grow_back():
    r = run("""
disk.k = JSON.stringify({ v: 1, visits: {}, guideDone: ['1','2','3','4','5','6','7','8'], coupons: ['c1','c2'], komeSeen: ['k1','k2'] });
S = { v: 1, visits: {}, guideDone: ['9','1','2','3','4','5','6','7'], coupons: ['c2'], komeSeen: [] }; save();
console.log(JSON.stringify(S));
""")
    assert r["guideDone"] == ["9", "1", "2", "3", "4", "5", "6", "7"], r["guideDone"]
    assert r["coupons"] == ["c2"] and r["komeSeen"] == []


def test_reset_clears_saved_record_before_saving():
    m = re.search(r"\$\('resetBtn'\)\.addEventListener\('click', \(\) => \{(.*?)\n\}\);", SRC, re.S)
    assert m
    body = m.group(1)
    i, d, s = body.index("S = freshState();"), body.index("store.del(stateKey())"), body.index("save();")
    assert i < d < s
    r = run("""
disk.k = JSON.stringify({ v: 1, visits: { a: { t: 5 } }, badges: ['x'] });
S = { v: 1, visits: {}, badges: [] }; store.del(stateKey()); save();
console.log(JSON.stringify(S));
""")
    assert r["visits"] == {} and r["badges"] == []


def test_object_lists_do_not_double_on_every_save():
    r = run("""
S = { v: 1, visits: {}, bags: [{ id: 'b1', km: 1 }], coupons: [{ id: 'c1' }] };
for (let i = 0; i < 12; i++) save();
console.log(JSON.stringify(S));
""")
    assert len(r["bags"]) == 1 and len(r["coupons"]) == 1, (len(r["bags"]), len(r["coupons"]))


def test_load_repairs_doubled_record():
    i = SRC.index("function repairState(s) {")
    j = SRC.index("\n}", i)
    js = SRC[i:j + 2] + """
const b = { id: 'b1', km: 1, walked: 0 }, b2 = { id: 'b1', km: 1, walked: 300 }, c = { id: 'c1', used: 0 };
const s = repairState({ bags: [b, b, b, b2], coupons: [c, c, c, c], guideDone: ['1','2','3','4','5','6','7','8','9','1'], dots: [5, 6] });
console.log(JSON.stringify(s));
"""
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr[-400:]
    r = json.loads(out.stdout)
    assert r["bags"] == [{"id": "b1", "km": 1, "walked": 300}] and len(r["coupons"]) == 1
    assert len(r["guideDone"]) == 8 and r["dots"] == [5, 6]
