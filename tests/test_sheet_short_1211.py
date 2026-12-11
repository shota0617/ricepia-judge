"""3市版：下の 案内を 1行に（名前の うしろの（…）を 外す）。実プレイ検証 #082。

はかった 数（320×568・安城・行き先 デンパーク）：案内 2行 → 1行、下の バー 116px → 97px。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]

JS = r"""
const fs = require('fs'), vm = require('vm');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'), ctx);
const W = ctx.window.nsgEditionWalk;
const names = {};
for (const c of ['anjo', 'hekinan', 'okazaki']) names[c] = JSON.parse(fs.readFileSync(c + '-go/spots.json', 'utf8')).spots.map(s => [s.name, W.shortName(s.name)]);
const L = {};
for (const c of ['anjo', 'hekinan']) { const x = { window: {} }; vm.createContext(x); vm.runInContext(fs.readFileSync(c + '-go/lines.js', 'utf8'), x);
  const lines = Object.values(x.window)[0]; L[c] = names[c].map(([n, s]) => [n, s, lines.goal(s), lines.goal(n)]); }
console.log(JSON.stringify({ names, L, odd: [W.shortName('（仮）'), W.shortName(''), W.shortName(null), W.shortName('A（b）c'), W.shortName('公園(北)')] }));
"""


@pytest.fixture(scope="module")
def out():
    return json.loads(subprocess.run(["node", "-e", JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)


def test_short_name_drops_only_a_trailing_bracket(out):
    flat = {n: s for c in out["names"].values() for n, s in c}
    assert flat["デンパーク（安城産業文化公園）"] == "デンパーク"
    assert flat["安城市体育館（東祥アリーナ安城）"] == "安城市体育館"
    assert flat["八丁味噌の蔵（カクキュー）"] == "八丁味噌の蔵"
    assert flat["西方寺（清澤満之記念館）"] == "西方寺"
    assert flat["安祥城址"] == "安祥城址"
    # 名前が 空に ならない・とちゅうの（…）は のこす
    assert out["odd"] == ["（仮）", "", "", "A（b）c", "公園"]


@pytest.mark.parametrize("c", ["anjo", "hekinan", "okazaki"])
def test_short_names_stay_unique_in_each_city(out, c):
    short = [s for _, s in out["names"][c]]
    assert len(short) == len(set(short))


def _width(line):
    return sum(0.5 if ch == " " else 1 for ch in line)


@pytest.mark.parametrize("c", ["anjo", "hekinan"])
def test_goal_line_fits_one_line_at_320(out, c):
    # 320px の 画面：下の バーの 中は 約 296px、15px の 字で 全角 19字 まで（すきまは 半字ぶん）
    two = []
    for name, short, line, before in out["L"][c]:
        assert _width(line) <= 39, line          # どの 名前でも 2行 まで
        if short != name:
            assert _width(line) <= 19.5, line    # 短く した 名前は 1行に 入る
        if _width(line) > 19.5:
            two.append(name)
    # 2行に なる 名所は 2つ まで（碧南市藤井達吉現代美術館・哲学たいけん村 無我苑。前の 文では 320px の 見つもりで 安城 27・碧南 24 ぜんぶ が 2行）
    assert len(two) <= 2, two


def test_long_joined_names_use_the_common_name(out):
    flat = {n: s for c in out["names"].values() for n, s in c}
    assert flat["碧南海浜水族館・碧南市青少年海の科学館"] == "碧南海浜水族館"
    assert flat["碧南市農業活性化センター あおいパーク"] == "あおいパーク"
    assert flat["哲学たいけん村 無我苑"] == "哲学たいけん村 無我苑"
    assert flat["旧大浜警察署"] == "旧大浜警察署"


@pytest.mark.parametrize("c", ["anjo", "hekinan", "okazaki"])
def test_game_uses_short_name_for_status_but_full_name_elsewhere(c):
    g = (ROOT / f"{c}-go/game.js").read_text(encoding="utf-8")
    line = next(l for l in g.splitlines() if "status.textContent = state.guide ?" in l)
    assert "WALK.shortName(state.guide.name)" in line
    # 着いた 知らせ・行き先の 表は 元の 名前の まま
    assert "shortName" not in "".join(l for l in g.splitlines() if "toast(" in l or "sortGoals" in l)


@pytest.mark.parametrize("c", ["anjo", "hekinan"])
def test_talk_line_is_clamped_to_two_lines(c):
    css = (ROOT / f"{c}-go/style.css").read_text(encoding="utf-8")
    blocks = re.findall(r"#komeTalk\s*\{([^}]*)\}", css)
    assert any("-webkit-line-clamp: 2" in b and "overflow: hidden" in b for b in blocks)
    # 案内は 切らない（文が とちゅうで 消えない）
    for b in re.findall(r"#walkStatus\s*\{([^}]*)\}", css):
        assert "nowrap" not in b and "ellipsis" not in b
