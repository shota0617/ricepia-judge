"""版（安城・碧南・岡崎）の おまつりの 絵と BGM（nishio-go/edition-matsuri.js・<版>-go/matsuri.js）。

運営者 2026-12-03「祭りを入れる」「安城碧南岡崎独自のbgmを作成。祭りのドット絵に近づくとbgmが盛り上がる」。
ブラウザでの 確かめは tools/playtest-edition-matsuri.js（3つの 版 × 5つの 画面）。
"""
import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
EDITIONS = ("anjo", "hekinan", "okazaki")
MIKAWA = re.compile(r"じゃん|だら|だのん|のん|りん|まい|だでね|でね|とる|ええ")
pytestmark = pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")

LOAD = r"""
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[1];
function load(edition) {
  const win = { NSG_EDITION: { id: 'none' } };
  const ctx = vm.createContext({ window: win, document: { hidden: false }, Date, Math, JSON });
  vm.runInContext(fs.readFileSync(path.join(root, edition + '-go/matsuri.js'), 'utf8'), ctx);
  const data = win.NSG_MATSURI; delete win.NSG_MATSURI;
  vm.runInContext(fs.readFileSync(path.join(root, 'nishio-go/edition-matsuri.js'), 'utf8'), ctx);
  return { data, M: win.nsgEditionMatsuri };
}
"""


def node(script):
    done = subprocess.run(["node", "-e", LOAD + script, str(ROOT)], capture_output=True, text=True, check=True)
    return json.loads(done.stdout)


def test_excitement_rises_only_near_the_festival():
    out = node("""
const { M } = load('anjo');
process.stdout.write(JSON.stringify({ near: M.NEAR, far: M.FAR, v: [0, 80, 170, 260, 261, 5000, NaN, Infinity].map(M.excitement) }));
""")
    assert (out["near"], out["far"]) == (80, 260)
    assert out["v"] == [1, 1, 0.5, 0, 0, 0, 0, 0]


def test_festival_layers_are_added_without_changing_the_beat():
    out = node("""
const all = {};
for (const e of ['anjo', 'hekinan', 'okazaki']) {
  const { data, M } = load(e);
  const steps = [...Array(M.STEPS)].map((_, i) => M.stepEvents(data.tune, i));
  all[e] = { valid: M.validTune(data.tune), sec: M.stepSeconds(data.tune), base: steps.map(s => s.filter(x => !x.fest).length), fest: steps.map(s => s.filter(x => x.fest).length),
    voices: [...new Set(steps.flat().filter(x => x.fest).map(x => x.voice))].sort(), wrap: JSON.stringify(M.stepEvents(data.tune, 32)) === JSON.stringify(steps[0]), lead: data.tune.lead.join(), bpm: data.tune.bpm };
}
const { M } = load('anjo');
all.bad = [null, {}, { bpm: 96, wave: 'sine', lead: [60], bass: [48] }, { bpm: 300, wave: 'sine', lead: Array(32).fill(60), bass: Array(32).fill(48) }].map(M.validTune);
process.stdout.write(JSON.stringify(all));
""")
    assert out.pop("bad") == [False, False, False, False]
    for edition, t in out.items():
        assert t["valid"] and t["wrap"], edition
        assert 0.2 < t["sec"] < 0.5
        assert sum(t["base"]) >= 20, "ふだんの 曲に 音が 少ない"
        assert sum(t["fest"]) > sum(t["base"]), "にぎやかな 重なりが 無い"
        assert t["voices"] == ["don", "fue", "ka", "kane"]
    # 版ごとに ちがう 曲
    assert len({t["lead"] for t in out.values()}) == 3 and len({t["bpm"] for t in out.values()}) == 3


def test_festival_table_has_sources_and_points_at_one_real_spot():
    for edition in EDITIONS:
        out = node(f"const {{ data, M }} = load('{edition}'); process.stdout.write(JSON.stringify({{ data, art: Object.keys(M.ART) }}));")
        data = out["data"]
        spots = {s["id"] for s in json.loads((ROOT / f"{edition}-go/spots.json").read_text(encoding="utf-8"))["spots"]}
        assert data["id"] == edition and data["list"], edition
        assert data["sources"] and all(s["url"].startswith("https://") and s["name"] for s in data["sources"])
        assert len({f["spot"] for f in data["list"]}) == len(data["list"]), "1つの 名所に おまつりの 絵は 1つ"
        for f in data["list"]:
            assert {"id", "name", "months", "when", "place", "spot"} <= set(f) <= {"id", "name", "months", "when", "place", "spot", "art"}, f
            assert f["spot"] in spots, f"会場が 名所に 無い：{f['spot']}"
            if "art" in f:
                assert f["art"] in out["art"]
            else:
                assert f["id"] == "seitan", f  # 近い 絵が 無い 行事だけ 絵を 省略
            assert f["months"] and all(1 <= m <= 12 for m in f["months"])
            assert not re.search(r"20\d\d", f["when"]), "年ごとの 日づけは 書かない"
        text = (ROOT / f"{edition}-go/matsuri.js").read_text(encoding="utf-8")
        assert "出典" in text


def test_art_is_small_pixel_art_without_unknown_colours():
    out = node("const { M } = load('anjo'); process.stdout.write(JSON.stringify({ art: M.ART, pal: Object.keys(M.PAL) }));")
    assert set(out["art"]) == {"tanabata", "sakura", "shobu", "hanabi", "chochin", "taiko"}
    for kind, rows in out["art"].items():
        assert len(rows) == 12 and all(len(r) == 12 for r in rows), kind
        used = set("".join(rows)) - {"."}
        assert used <= set(out["pal"]), kind
        assert len(used) >= 3 and sum(c != "." for r in rows for c in r) >= 30, kind


def test_month_and_spot_lookup():
    out = node("""
const { data, M } = load('anjo');
process.stdout.write(JSON.stringify({ aug: M.thisMonth(data.list, 8).map(f => f.id), apr: M.thisMonth(data.list, 4).map(f => f.id), dec: M.thisMonth(data.list, 12).length,
  at: M.atSpot(data.list, 'f-anjo-park').map(f => f.id), at2: M.atSpot(data.list, 'anjo-station').map(f => f.id), none: M.atSpot(data.list, 'f-anjo-denpark').length }));
""")
    assert out == {"aug": ["tanabata"], "apr": ["sakura"], "dec": 0, "at": ["sakura"], "at2": ["tanabata"], "none": 0}


def test_pages_load_the_table_before_the_game_and_the_engine_last():
    for edition in EDITIONS:
        page = (ROOT / f"{edition}-go.html").read_text(encoding="utf-8")
        order = [page.index(f'src="{src}"') for src in (
            f"{edition}-go/edition.js", f"{edition}-go/matsuri.js", f"{edition}-go/game.js", "nishio-go/min/pixel.js",
            "nishio-go/edition-photodots.js", "nishio-go/edition-matsuri.js")]
        assert order == sorted(order), edition
    # 西尾版は 自分の 行事と 曲を 持つ ので 読みこまない
    assert "edition-matsuri" not in (ROOT / "nishio-go.html").read_text(encoding="utf-8")


def test_sound_is_made_on_the_spot_can_be_muted_and_never_touches_play():
    text = (ROOT / "nishio-go/edition-matsuri.js").read_text(encoding="utf-8")
    assert not re.search(r"\.mp3|\.ogg|\.wav\b|new Audio\(", text), "録音は 使わない"
    assert "bgmToggle" in text and "🔇" in text and "aria-pressed" in text
    assert "document.hidden" in text and "suspend()" in text, "かくれた 画面では 止める"
    assert "try { state.on = window.localStorage.getItem(key) !== '0'; } catch" in text, "保存が こわれて いても 始まる"
    # さわった ことは 横で 聞く だけ（タップ・傾きの 許可を じゃましない）。お米の 位置・時間は 書きかえない
    assert "preventDefault" not in text and "stopPropagation" not in text
    assert not re.search(r"moveTo\(|rollPut\(|setRoll\(|checkinSpot\(", text)
    assert "prefers-reduced-motion" not in text
    # 🔊 の ボタンは 地図（#pxView）の 中に 入れない（中の ボタンは「タップ！」の 手本が よけて、手本の 置き場が 変わる）
    assert "document.body.append(button)" in text and "getElementById('pxView') || document.body).append" not in text


def test_festival_lines_are_mikawa_dialect_and_come_from_lines_js():
    for edition, key in (("anjo", "ANJO_LINES"), ("hekinan", "HEKINAN_LINES")):
        done = subprocess.run(["node", "-e", f"""
const fs = require('fs'), vm = require('vm'), path = require('path');
const win = {{}}; vm.runInContext(fs.readFileSync(path.join(process.argv[1], '{edition}-go/lines.js'), 'utf8'), vm.createContext({{ window: win }}));
const L = win.{key};
process.stdout.write(JSON.stringify([L.festival('花しょうぶまつり', '5月下旬〜6月上旬'), L.festivalNow('安城七夕まつり'), L.festivalHere('安城桜まつり', '3月下旬〜4月上旬')]));
""", str(ROOT)], capture_output=True, text=True, check=True)
        lines = json.loads(done.stdout)
        assert "5月下旬〜6月上旬" in lines[0] and "安城七夕まつり" in lines[1] and "安城桜まつり" in lines[2]
        for line in lines:
            assert MIKAWA.search(line) and not re.search(r"ぼく|ボク|僕|わたし|おれ", line), line
        game = (ROOT / f"{edition}-go/game.js").read_text(encoding="utf-8")
        assert "LINES.festivalNow(" in game and "LINES.festivalHere(" in game and "say(id)" in game
        assert not re.search(r"textContent = [`'][^`']*[ぁ-ん]", game)


def test_held_festivals_are_placed_after_the_operator_said_so():
    # 運営者 2026-12-03「保留の祭りも入れる」。出典が 見つからない 大浜の 秋の まつり だけ は 入れない（保留の まま）
    want = {"hekinan": {"shobu": "hekinan-oninji", "teramachi": "hekinan-station", "genkissu": "hekinan-cityhall",
                        "fuji": "hekinan-kotoen", "akashi-sakura": "hekinan-akashi-park"},
            "okazaki": {"sakura": "okazaki-park", "hanabi": "okazaki-castle", "oni": "okazaki-takisanji",
                        "nomi": "okazaki-nomi-shinmeigu", "seitan": "okazaki-shooji"},
            "anjo": {"tanabata": "anjo-station", "sakura": "anjo-park"}}
    for edition, expected in want.items():
        data = node(f"const {{ data }} = load('{edition}'); process.stdout.write(JSON.stringify(data));")
        assert {f["id"]: f["spot"] for f in data["list"]} == expected, edition
        urls = " ".join(s["url"] for s in data["sources"])
        assert len(data["sources"]) >= len({f["id"] for f in data["list"]}) - (1 if edition == "hekinan" else 0) or edition == "anjo"
        if edition == "hekinan":
            assert "/1795" in urls and "/1356" in urls
        if edition == "okazaki":
            assert "/1602" in urls
    text = (ROOT / "hekinan-go/matsuri.js").read_text(encoding="utf-8")
    assert "保留" in text and "秋の まつり" in text


def test_beat_does_not_drop_when_the_page_is_slow():
    """絵が 重くて 見まわり（0.1秒ごと）が 0.8秒 おくれても、刻みは ぬけない・ずれない。

    本番の 確かめ（820×1180）で、2秒に 7 きざみ の 所が 4 きざみ に なった（先読みが 0.3秒 だった）。
    """
    out = node(r"""
const res = {};
for (const ed of ['anjo', 'hekinan', 'okazaki']) {
  const { data, M } = load(ed);
  const len = M.stepSeconds(data.tune);
  // 見まわりの 時刻：ふつうは 0.1秒ごと。とちゅうで 0.8秒・0.6秒 おくれる
  const ticks = []; let t = 0;
  while (t < 12) { ticks.push(t); t += (Math.abs(t - 3) < 0.05 ? 0.8 : Math.abs(t - 7) < 0.05 ? 0.6 : 0.1); }
  let nextAt = 0; const at = []; let late = 0;
  for (const now of ticks) {
    const plan = M.planSteps(nextAt, now, len);
    for (const a of plan.at) { if (a < now) late++; at.push(a); }
    nextAt = plan.nextAt;
  }
  let worst = 0;
  for (let i = 1; i < at.length; i++) worst = Math.max(worst, Math.abs(at[i] - at[i - 1] - len));
  res[ed] = { len, n: at.length, worst, late, ahead: M.AHEAD, expect: Math.floor(12 / len) };
}
console.log(JSON.stringify(res));
""")
    for ed in EDITIONS:
        r = out[ed]
        assert 0.9 <= r["ahead"] <= 1.5, "先読みは 1秒 前後（長すぎると 🔇 の あとに 音が のこる 心配）"
        assert r["late"] == 0, "すぎた 時刻には ならべない"
        assert r["worst"] < 1e-9, f"{ed}：刻みの 間が ずれた {r['worst']}"
        assert r["n"] >= r["expect"], f"{ed}：刻みが ぬけた {r['n']} < {r['expect']}"


def test_beat_recovers_after_a_very_long_stall():
    """先読み より 長く 止まった あと（2秒）は、すぐ 先から 続ける（すぎた 時刻に まとめて 鳴らさない）。"""
    out = node(r"""
const { data, M } = load('anjo');
const len = M.stepSeconds(data.tune);
let p = M.planSteps(0, 0, len);
const q = M.planSteps(p.nextAt, 3, len);
console.log(JSON.stringify({ first: q.at[0], n: q.at.length, max: Math.ceil(M.AHEAD / len) + 1, bad: M.planSteps(0, 0, 0).at.length }));
""")
    assert abs(out["first"] - 3.05) < 1e-9 and out["n"] <= out["max"] and out["bad"] == 0


def test_town_pages_load_distinct_looping_music():
    towns = ("takahama", "kota", "gamagori")
    for town in towns:
        page = (ROOT / f"{town}-go.html").read_text(encoding="utf-8")
        scripts = re.findall(r'<script defer src="([^"]+)"', page)
        assert scripts.index(f"{town}-go/edition.js") < scripts.index(f"{town}-go/matsuri.js")
        assert scripts.index(f"{town}-go/matsuri.js") < scripts.index("nishio-go/edition-matsuri.js")
        assert scripts.count("nishio-go/edition-matsuri.js") == 1

    tracks = node("""
const tracks = ['takahama', 'kota', 'gamagori'].map(id => {
  const { data, M } = load(id);
  const loop = Array.from({ length: M.STEPS }, (_, i) => M.stepEvents(data.tune, i));
  const repeat = loop.every((events, i) =>
    JSON.stringify(events) === JSON.stringify(M.stepEvents(data.tune, i + M.STEPS)));
  return { id: data.id, valid: M.validTune(data.tune), lead: data.tune.lead, repeat };
});
process.stdout.write(JSON.stringify(tracks));
""")
    assert [track["id"] for track in tracks] == list(towns)
    assert all(track["valid"] and track["repeat"] and any(track["lead"]) for track in tracks)
    assert len({tuple(track["lead"]) for track in tracks}) == len(towns)
