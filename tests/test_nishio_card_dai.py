"""カードの 題（dai）：中身の 分かる 所を 見せる。字の とちゅうで 切らない・もとの 名前に ある 字だけ・番号や disp は 変えない（2026-12-29）。"""
import json, pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]
JS = """
const fs = require('fs'), vm = require('vm');
const win = { addEventListener() {} }, doc = { readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelector: () => null, createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} } };
const ctx = vm.createContext({ window: win, document: doc, fetch: () => new Promise(() => {}), console, setTimeout, requestAnimationFrame() {}, localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, Image: function () {} });
try { vm.runInContext(fs.readFileSync('nishio-go/gotouchi-cards.js', 'utf8'), ctx); } catch (e) {}
const J = f => JSON.parse(fs.readFileSync('nishio-go/' + f, 'utf8'));
console.log(JSON.stringify(win.nishioGotouchiCards.buildCards(J('photodots.json'), [], J('spots.json')).map(c => [c.full, c.disp, c.dai])));
"""


def cards():
    return json.loads(subprocess.run(["node", "-e", JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)


def test_dai_is_short_and_from_the_name():
    rows = cards()
    assert len(rows) > 3000
    for full, disp, dai in rows:
        assert dai and len(dai) <= 14, (full, dai)
        assert dai in full, (full, dai)


def test_dai_is_not_cut_in_the_middle_of_a_word():
    bad = []
    for full, disp, dai in cards():
        if dai == disp:
            continue   # もとの 題は test_nishio_gotouchi_cards.py が 見る
        i = full.index(dai)
        after, before = full[i + len(dai):][:1], full[max(0, i - 1):i]
        if (after and after not in "・／。、「（(※のとにをでへ付") or (before and before not in "・／。、「（(※のとにをでへたるぶむすいく"):
            bad.append((full, dai))
    assert not bad, bad[:5]


def test_dai_says_what_the_card_is():
    for full, disp, dai in cards():
        assert not re.search(r"で撮影された$", dai), (full, dai)
