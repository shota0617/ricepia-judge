"""3市版：下の 案内を 1行に（名前の うしろの（…）を 外す）。実プレイ検証 #082。

ブラウザで はかった 数（320×568・安城・行き先 デンパーク・2026-12-11）：案内 2行 → 1行、下の バー 116px → 97px。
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
const names = {}, L = {};
for (const c of ['anjo', 'hekinan', 'okazaki']) names[c] = JSON.parse(fs.readFileSync(c + '-go/spots.json', 'utf8')).spots.map(s => [s.name, W.shortName(s.name, s.short)]);
for (const c of ['anjo', 'hekinan']) { const x = { window: {} }; vm.createContext(x); vm.runInContext(fs.readFileSync(c + '-go/lines.js', 'utf8'), x);
  const lines = Object.values(x.window)[0]; L[c] = names[c].map(([n, s]) => [n, s, lines.goal(s)]); }
L.okazaki = names.okazaki.map(([n, s]) => [n, s, `🏁 ${s}へ ころがろう`]);
console.log(JSON.stringify({ names, L, odd: [W.shortName('（仮）'), W.shortName(''), W.shortName(null), W.shortName('A（b）c'), W.shortName('公園(北)'), W.shortName('丈山苑 （庭）'), W.shortName('長い 名前（x）', 'みじか')] }));
"""


@pytest.fixture(scope="module")
def out():
    return json.loads(subprocess.run(["node", "-e", JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)


def test_short_name_drops_only_a_trailing_bracket(out):
    flat = {n: s for c in out["names"].values() for n, s in c}
    assert flat["デンパーク（安城産業文化公園）"] == "デンパーク"
    assert flat["安城市体育館（東祥アリーナ安城）"] == "安城市体育館"
    assert flat["西方寺（清澤満之記念館）"] == "西方寺"
    assert flat["安祥城址"] == "安祥城址"
    # 名前が 空に ならない・とちゅうの（…）は のこす・前の 空白は のこさない・short が あれば それ
    assert out["odd"] == ["（仮）", "", "", "A（b）c", "公園", "丈山苑", "みじか"]


def test_names_that_would_be_confused_use_their_own_short_name(out):
    flat = {n: s for c in out["names"].values() for n, s in c}
    # 岡崎には「まるや八丁味噌」も ある。（カクキュー）を 外すと どちらの 蔵か 分からない
    assert flat["八丁味噌の蔵（カクキュー）"] == "カクキュー"
    assert "まるや八丁味噌" in flat
    # 安城には ○○安城駅 が 4つ ある。JR の 駅と 分かる まま
    assert flat["安城駅（JR）"] == "JR安城駅"
    # short は 名前に 入って いる ことば だけ で 作る（新しい 事実を 足さない）
    for c in ("anjo", "hekinan", "okazaki"):
        for s in json.loads((ROOT / f"{c}-go/spots.json").read_text(encoding="utf-8"))["spots"]:
            if "short" in s:
                core = s["short"].replace("JR", "")
                assert core in s["name"] and ("JR" not in s["short"] or "JR" in s["name"]), s["name"]


@pytest.mark.parametrize("c", ["anjo", "hekinan", "okazaki"])
def test_short_names_stay_unique_in_each_city(out, c):
    short = [s for _, s in out["names"][c]]
    full = {n for n, _ in out["names"][c]}
    assert len(short) == len(set(short))
    # 短い 名前が ほかの 名所の 元の 名前と 同じに ならない
    for n, s in out["names"][c]:
        assert s == n or s not in full, (n, s)


def _width(line):
    return sum(0.5 if ch == " " or ch.isascii() else 1 for ch in line)


# 2行に なって よい 名所（名前を 切らずに のこす もの）。ここに 無い 名所の 案内は 320px で 1行に 入る
WRAPS = {"anjo": {"安城市歴史博物館"}, "hekinan": {"碧南市藤井達吉現代美術館", "哲学たいけん村 無我苑"}, "okazaki": {"三河武士のやかた家康館"}}


@pytest.mark.parametrize("c", ["anjo", "hekinan", "okazaki"])
def test_goal_line_fits_one_line_at_320(out, c):
    # 320px の 画面：下の バーの 中は 278px（左右 10px ずつ・ふち 1px・内がわ 10px）。15px の 字で 全角 18.5字 まで
    two = set()
    for name, short, line in out["L"][c]:
        assert _width(line) <= 37, line          # どの 名前でも 2行 まで
        if _width(line) > 18.5:
            two.add(name)
    assert two == WRAPS[c]


def test_long_joined_names_use_the_common_name(out):
    flat = {n: s for c in out["names"].values() for n, s in c}
    assert flat["碧南海浜水族館・碧南市青少年海の科学館"] == "碧南海浜水族館"
    assert flat["碧南市農業活性化センター あおいパーク"] == "あおいパーク"
    assert flat["哲学たいけん村 無我苑"] == "哲学たいけん村 無我苑"
    assert flat["旧大浜警察署"] == "旧大浜警察署"


@pytest.mark.parametrize("city,lines,want", [
    ("anjo", "ANJO_LINES", "GOAL デンパーク"),      # この 台では セリフは 作りもの（GOAL ＋ 名前）
    ("hekinan", "HEKINAN_LINES", "GOAL デンパーク"),
    ("okazaki", "OKAZAKI_LINES", "🏁 デンパークへ ころがろう"),
])
def test_status_shows_short_name_and_list_keeps_full_name(city, lines, want):
    """ゲームを 動かして 案内の 文を 読む（名所の 表は 作りもの）。"""
    import os
    import sys
    sys.path.insert(0, str(ROOT / "tests"))
    from test_edition_batch2_1211 import VM
    m = 1 / 111195
    spots = {"spots": [{"id": "a", "name": "デンパーク（安城産業文化公園）", "lat": 1 + 200 * m, "lng": 1},
                       {"id": "d", "name": "とおい 所", "lat": 1 + 900 * m, "lng": 1}]}
    r = subprocess.run(["node", "-e", VM, city, lines], cwd=ROOT, capture_output=True, text=True, timeout=30,
                       env=dict(os.environ, CITY_SPOTS=json.dumps(spots)))
    assert r.returncode == 0, r.stderr[-600:]
    assert json.loads(r.stdout)["status"] == want


@pytest.mark.parametrize("c", ["anjo", "hekinan"])
def test_talk_line_is_not_cut(c):
    # ひとこと（おまつりの 日づけ など）は とちゅうで 切らない
    css = (ROOT / f"{c}-go/style.css").read_text(encoding="utf-8")
    for sel in ("#komeTalk", "#walkStatus"):
        for b in re.findall(re.escape(sel) + r"\s*\{([^}]*)\}", css):
            assert "line-clamp" not in b and "nowrap" not in b and "ellipsis" not in b
