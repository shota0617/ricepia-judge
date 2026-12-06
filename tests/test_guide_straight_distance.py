"""帯と 矢印の 数字は まっすぐの 距離（店主 2026-12-06「はい」）。

自分で 遊んで 分かった：西尾駅に 着いた あと、まっすぐ 460m の 西尾市役所が 帯に「984m → 1.6km」と 出た
（めいろの 道のり。道が 読みこまれる たびに 変わり、近づいても ふえる）。はじめての 人が 遠いと 感じて やめる。
"""
import pathlib
import re
import subprocess
import json

ROOT = pathlib.Path(__file__).resolve().parent.parent
GAME = (ROOT / "nishio-go" / "game.js").read_text(encoding="utf-8")
PIXEL = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")


def cut(src, head):
    i = src.index(head)
    depth, j = 0, src.index("{", i)
    while True:
        depth += {"{": 1, "}": -1}.get(src[j], 0)
        j += 1
        if depth == 0:
            return src[i:j]


def test_band_number_is_straight_distance_even_with_a_maze_route():
    fn = cut(GAME, "function renderGuide()")
    code = """
const el = { hidden: true, innerHTML: '', title: '', classList: { remove() {} } }, $ = () => el;
const me = { lat: 0, lng: 0 }, g = { id: 'x', name: 'しやくしょ', lat: 460 / 111320, lng: 0, by: '', why: '' };
const guideTarget = () => g, glow = { armed: true }, glowArm = () => {}, S = { guide: g }, guidePlace = a => a.id, demo = true;
const window = { nishioPixel: { maze: { route: () => ({ cells: 66, m: 1584 }) } } }, nishioPixel = window.nishioPixel;
const dist = (a, b) => Math.abs(a.lat - b.lat) * 111320, fmtM = m => m >= 1000 ? (m / 1000).toFixed(1) + 'km' : Math.round(m) + 'm';
const esc = s => s, guideDispName = a => a.name, simple = () => false, guideThumb = () => '', PIA = () => '', bearing = () => 0, guideLamps = () => '';
%s
renderGuide();
console.log(JSON.stringify(el.innerHTML));
""" % fn
    html = json.loads(subprocess.run(["node", "-e", code], capture_output=True, text=True, check=True).stdout)
    assert "460m" in html, html
    assert "1.6km" not in html and "1584" not in html, html
    assert "🏁" in html, "めいろの しるし は そのまま"


def test_arrow_label_is_straight_distance_too():
    fn = cut(PIXEL, "function drawMzGoal(")
    far = re.search(r"const far = ([^;]+);", fn).group(1)
    assert "mzRt.path" not in far and "Math.hypot" in far and "TILE_M" in far, far
