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


def merge_src():
    i = SRC.index("function mergeById(a, b, field) {")
    return SRC[i:SRC.index("\n}\n", i) + 3]


def run(body):
    js = """
let disk = {};
const store = { get: (k, d) => (k in disk ? JSON.parse(disk[k]) : d), set: (k, v) => { disk[k] = JSON.stringify(v); return true; }, del: k => { delete disk[k]; } };
const stateKey = () => 'k', toast = () => {};
let S;
""" + merge_src() + save_src() + body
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
disk.k = JSON.stringify({ v: 1, visits: {}, guideDone: ['1','2','3','4','5','6','7','8'], komeSeen: ['k1','k2'] });
S = { v: 1, visits: {}, guideDone: ['9','1','2','3','4','5','6','7'], komeSeen: [] }; save();
console.log(JSON.stringify(S));
""")
    assert r["guideDone"] == ["9", "1", "2", "3", "4", "5", "6", "7"], r["guideDone"]
    assert r["komeSeen"] == []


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


def repair(expr):
    i = SRC.index("function mergeById(a, b, field) {")
    j = SRC.index("\n}\n", SRC.index("function repairState(s) {")) + 3
    js = SRC[i:j] + "console.log(JSON.stringify(repairState(" + expr + ")));"
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr[-400:]
    return json.loads(out.stdout)


def test_load_repairs_doubled_record_keeping_the_live_copy():
    # ふえた 記録の 本当の 形：ゲームが 書きかえる 1つめ が 前、保存ずみから もどった 古い 写しが うしろ
    r = repair("{ bags: [{ id: 'b1', km: 1, walked: 300 }, { id: 'b1', km: 1, walked: 0 }], "
               "coupons: [{ id: 'c1', used: 1700000000000 }, { id: 'c1', used: 0 }, { id: 'c2', used: 0 }], dots: [5, 6] }")
    assert r["bags"] == [{"id": "b1", "km": 1, "walked": 300}]
    assert r["coupons"] == [{"id": "c1", "used": 1700000000000}, {"id": "c2", "used": 0}]
    assert r["dots"] == [5, 6]


def test_load_repair_keeps_newest_recent_goals():
    r = repair("{ guideDone: ['1','2','3','4','5','6','7','8','9','10'] }")
    assert r["guideDone"][:2] == ["10", "9"] and len(r["guideDone"]) == 8
    r = repair("{ guideDone: ['3','2','1'] }")
    assert r["guideDone"] == ["3", "2", "1"]


def test_coupon_from_other_tab_is_kept_and_used_one_wins():
    r = run("""
disk.k = JSON.stringify({ v: 1, visits: {}, coupons: [{ id: 'c1', t: 1, used: 99 }, { id: 'c2', t: 2, used: 0 }] });
S = { v: 1, visits: {}, coupons: [{ id: 'c1', t: 1, used: 0 }] };
for (let i = 0; i < 5; i++) save();
console.log(JSON.stringify(S));
""")
    assert r["coupons"] == [{"id": "c1", "t": 1, "used": 99}, {"id": "c2", "t": 2, "used": 0}]


def test_met_list_is_not_brought_back():
    r = run("""
disk.k = JSON.stringify({ v: 1, visits: {}, met: ['a', 'b'] });
S = { v: 1, visits: {}, met: ['a'] }; save();
console.log(JSON.stringify(S));
""")
    assert r["met"] == ["a"]


def test_save_keeps_this_tabs_coupon_object_when_nothing_newer_is_saved():
    # 画面が 持って いる クーポンを 書きかえた あと（期限 など）、保存で 保存ずみの 古い 写しに すりかわらない
    r = run("""
const c = { id: 'c1', t: 1, used: 0, validMin: 10 };
S = { v: 1, visits: {}, coupons: [c] }; save();
c.validMin = 0.02; save();
console.log(JSON.stringify({ same: S.coupons[0] === c, validMin: S.coupons[0].validMin }));
""")
    assert r == {"same": True, "validMin": 0.02}
