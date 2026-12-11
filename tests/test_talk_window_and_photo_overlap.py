"""店主指示 2026-12-02：おはなし窓の全廃と、写真ドットの重なりの修正。

- 会話（おはなし窓）：名所到着時・NPCタップ時に出るセリフ窓が画面を覆って進行を止めていた。
  NPCの表示は残すが、タップしても会話窓は出さない（恒常ルール 2026-11-02「おはなし窓など
  流れを止める要素は全廃」）。記録（はじめて話した・ポイント・行き先）は裏で残す。
- 写真ドット：名所付近で大きな写真カードが複数重なって地図を覆っていた。同時に画面へ出る
  写真は「いちばん近い名所の1枚だけ」にし、大きさも画面を覆わない上限を付ける。
  1か所4枚まで・日替わりの えらび方（layoutPins）は変えない。
"""
import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
PIXEL = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
GAME = (ROOT / "nishio-go" / "game.js").read_text(encoding="utf-8")


def body(src, marker):
    i = src.index(marker)
    j = src.index("\n}\n", i)
    return src[i:j + 3]


class TestTalkWindowRemoved:
    def test_open_npc_never_shows_window(self):
        o = body(PIXEL, "function openNpc(")
        assert "$('pxInfo').hidden = false" not in o
        assert "$('pxInfoBody').innerHTML" not in o

    def test_open_npc_keeps_record(self):
        # 記録（はじめて話した・ポイント・次の行き先）は裏で残す
        o = body(PIXEL, "function openNpc(")
        assert "G.talkNpc(n.id)" in o
        assert "npcEmotes.set" in o

    def test_map_marker_has_no_talk_popup(self):
        # ふつうの地図でも、人のマーカーをタップして会話ポップアップは出さない（人の表示は残す）
        assert "bindPopup(() => talkNpc" not in GAME
        assert "renderNpcMarkers" in GAME


def _photo_map(script_body):
    script = """
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[1];
const win = { addEventListener() {} };
const doc = { readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelector: () => null };
const ctx = vm.createContext({ window: win, document: doc, fetch: () => new Promise(() => {}), console, setTimeout, requestAnimationFrame() {}, Date });
try { vm.runInContext(fs.readFileSync(path.join(root, 'nishio-go/photodots.js'), 'utf8'), ctx); } catch (e) { if (!win.nishioPhotoDotsMap) throw e; }
const M = win.nishioPhotoDotsMap;
""" + script_body
    done = subprocess.run(["node", "-e", script, str(ROOT)], capture_output=True, text=True, check=True)
    return json.loads(done.stdout)


@pytest.mark.skipif(shutil.which("node") is None, reason="node が無い")
class TestPhotoOverlap:
    def test_only_nearest_pin_is_picked(self):
        got = _photo_map("""
const pins = [
  { file: 'far.png',  tile: { x: 100, y: 100 }, dx: 0, dy: 0 },
  { file: 'near.png', tile: { x: 12, y: 10 },  dx: 0, dy: 0 },
  { file: 'mid.png',  tile: { x: 20, y: 10 },  dx: 0, dy: 0 },
];
const pick = M.nearestPin(pins, 10, 10);
process.stdout.write(JSON.stringify({ pick: pick && pick.file, empty: M.nearestPin([], 0, 0) }));
""")
        assert got["pick"] == "near.png"   # 出すのは いちばん近い 1枚だけ
        assert got["empty"] is None

    def test_nearest_pin_uses_stack_offset(self):
        # 同じ名所の積み重ね（dx,dy）も含めた位置で いちばん近いものを選ぶ
        got = _photo_map("""
const pins = [
  { file: 'a.png', tile: { x: 10, y: 10 }, dx: 1.5, dy: 0 },
  { file: 'b.png', tile: { x: 10, y: 10 }, dx: -1.5, dy: -3.2 },
];
const pick = M.nearestPin(pins, 13, 10);
process.stdout.write(JSON.stringify({ pick: pick && pick.file }));
""")
        assert got["pick"] == "a.png"

    def test_photo_size_never_covers_screen(self):
        got = _photo_map("""
const small = M.photoPx(40, 3, 3, 1170, 2532);   // スマホ たて（ backing px）
const wide = M.photoPx(40, 2, 2, 2532, 1170);    // スマホ よこ
const huge = M.photoPx(200, 1, 1, 4000, 3000);   // 大きな画面・大きなマスでも 上限で止まる
process.stdout.write(JSON.stringify({ small, wide, huge }));
""")
        for s in (got["small"], got["wide"], got["huge"]):
            assert s["w"] == s["h"]   # 写真は正方形のまま（ゆがめない）
        assert got["small"]["w"] <= 1170 * 0.55 + 1e-9
        assert got["wide"]["h"] <= 1170 * 0.68 + 1e-9
        assert got["huge"]["w"] <= 4000 * 0.55 + 1e-9 and got["huge"]["h"] <= 3000 * 0.68 + 1e-9

    def test_photo_size_keeps_extra_large_on_big_screens(self):
        # 画面が広ければ、これまでどおり特大（マス 8.5個分）。上限は「覆うとき」だけ効く
        got = _photo_map("""
const s = M.photoPx(100, 1, 1, 4000, 3000);
process.stdout.write(JSON.stringify(s));
""")
        assert got["w"] == 100 * 8.5
