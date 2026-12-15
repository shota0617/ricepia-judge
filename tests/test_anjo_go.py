"""あんじょうさんぽGO の 土台：ページ・名所・セリフ・写真ドットの 受け入れが そろって いるか（ブラウザなし）。

ブラウザで 見る 確認は、python3 -m http.server 8000 を 動かして から
  node tests/test_anjo_go.cjs             画面 5とおりで 開く・ころがる・行き先を かえる・セリフ
  node tools/playtest-anjo-photodots.js   写真ドットが 名所 28か所の 上に 出る・一覧・読めない とき
"""
import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
EDITION = ROOT / "anjo-go"
# 三河弁の 言い回し（文の おわり・つなぎ）。セリフは どれも この どれかを ふくむ
MIKAWA = re.compile(r"じゃん|だら|りん(?:$|[。、 ])|のん(?:$|[。、 ])|まい(?:$|[。、 ])|とる|どる|でね|んかった|ええ")
FIRST_PERSON = re.compile(r"ぼく|ボク|僕|わたし|私|おれ|オレ|俺")


def node_json(script):
    done = subprocess.run(["node", "-e", script, str(ROOT)], capture_output=True, text=True, check=True)
    return json.loads(done.stdout)


def test_page_loads_shared_engine_and_anjo_files():
    page = (ROOT / "anjo-go.html").read_text(encoding="utf-8")
    order = [page.index(f'src="{src}"') for src in (
        "nishio-go/region.js", "anjo-go/edition.js", "anjo-go/lines.js", "anjo-go/game.js",
        "nishio-go/min/pixel.js", "anjo-go/photodots.js")]
    assert order == sorted(order), "読みこむ 順が ちがう"
    assert "okazaki" not in page and "岡崎" not in page
    # 共通エンジンが 標準語に 書きかえる 行（#howtoKey）を 置かない
    assert 'id="howtoKey"' not in page
    for name in ("edition.js", "lines.js", "game.js", "photodots.js", "photodots.html", "photodots.json", "spots.json", "style.css", "logo.svg"):
        assert (EDITION / name).is_file(), name


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_nine_spots_are_inside_anjo_with_sources():
    spots = json.loads((EDITION / "spots.json").read_text(encoding="utf-8"))["spots"]
    assert len(spots) == 33   # 2026-12-15 に 31。南吉ウォールペイント 2か所（『牛』は 開始地点の 到着圏内なので 入れない）
    assert len({spot["id"] for spot in spots}) == 33 and len({spot["name"] for spot in spots}) == 33
    for spot in spots:
        assert spot["id"].startswith("anjo-")
        assert spot["src"].startswith("https://"), spot["name"]
        assert spot["desc"].strip(), spot["name"]
    inside = node_json("""
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(process.argv[1], 'nishio-go/region.js'), 'utf8'), ctx);
const anjo = ctx.NISHIO_REGION.cities.find(c => c.id === 'anjo');
const inPlay = (lat, lng) => anjo.rings.some(ring => { let s = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j];
    if ((a > lat) !== (c > lat) && lng < b + (d - b) * (lat - a) / (c - a)) s = !s; } return s; });
const spots = JSON.parse(fs.readFileSync(path.join(process.argv[1], 'anjo-go/spots.json'), 'utf8')).spots;
const ed = fs.readFileSync(path.join(process.argv[1], 'anjo-go/edition.js'), 'utf8').match(/center: \\[([\\d.]+), ([\\d.]+)\\]/);
process.stdout.write(JSON.stringify({ spots: spots.map(s => inPlay(s.lat, s.lng)), start: inPlay(+ed[1], +ed[2]) }));
""")
    assert inside == {"spots": [True] * len(spots), "start": True}
    # 西尾版の 名所と 同じ 座標・出典（片方だけ 直して ずれない ように）
    nishio = {spot["id"]: spot for spot in json.loads((ROOT / "nishio-go" / "spots.json").read_text(encoding="utf-8"))["spots"]}
    city_only = {"anjo-nankichi-train", "anjo-nankichi-aloha"}
    # 安城版は「安城七夕神社」、西尾版の 同じ id は「安城神社」。この ちがい は この 変更の 前から
    known = {"anjo-tanabata-jinja"}
    assert spots and any(s["id"] == "anjo-tanabata-jinja" and s["name"] == "安城七夕神社" for s in spots)
    assert nishio["anjo-tanabata-jinja"]["name"] == "安城神社"
    for spot in spots:
        if spot["id"] in known:
            continue
        if spot["id"] not in nishio:
            assert spot["id"] in city_only, spot["id"]
            continue
        for key in ("name", "lat", "lng", "src"):
            assert spot[key] == nishio[spot["id"]][key], (spot["id"], key)


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_lines_are_mikawa_dialect_without_first_person():
    lines = node_json("""
const fs = require('fs'), vm = require('vm'), path = require('path');
const win = {}; vm.runInContext(fs.readFileSync(path.join(process.argv[1], 'anjo-go/lines.js'), 'utf8'), vm.createContext({ window: win }));
const L = win.ANJO_LINES;
process.stdout.write(JSON.stringify({ hero: L.hero, said: [L.loading, L.goal('デンパーク'), L.arrive('デンパーク'), L.done, L.failed, ...L.idle, ...L.howto] }));
""")
    assert "あいちのかおり" in lines["hero"]
    assert len(lines["said"]) >= 12
    for line in lines["said"]:
        assert MIKAWA.search(line), f"三河弁の 言い回しが 無い：{line}"
        assert not FIRST_PERSON.search(line), f"一人称が ある：{line}"
    # ページに はじめから 書いて ある 文（読みこみ中・あそびかた）も 同じ セリフ
    page = (ROOT / "anjo-go.html").read_text(encoding="utf-8")
    for line in lines["said"][:1] + lines["said"][-4:]:
        assert line in page, line
    game = (EDITION / "game.js").read_text(encoding="utf-8")
    assert not re.search(r"textContent = [`'][^`']*[ぁ-ん]", game), "game.js に セリフを じかに 書かない（lines.js に 置く）"


def test_photodots_are_registered_with_sources_and_land_on_one_spot():
    # 2026-12-02 まで は 空（[]）の わく だけ だった。運営者「写真ドットの作成と配置」で 登録を 始めた ので、空で ある こと では なく 中身を 見る
    photos = json.loads((EDITION / "photodots.json").read_text(encoding="utf-8"))
    spots = json.loads((EDITION / "spots.json").read_text(encoding="utf-8"))["spots"]
    names = [re.sub(r"（[^）]*）", "", spot["name"]) for spot in spots]
    files = [photo["file"] for photo in photos]
    assert len(set(files)) == len(files)
    on_disk = {path.name for path in (EDITION / "photodots").iterdir() if path.is_file() and not path.name.startswith(".")} if (EDITION / "photodots").is_dir() else set()
    assert on_disk == set(files), "台帳と 絵の ファイルが そろって いない"
    for photo in photos:
        assert set(photo) == {"file", "name", "subject", "category", "caption", "license", "artist", "source"}
        assert re.fullmatch(r"[A-Za-z0-9_-][A-Za-z0-9_.-]*_dot\.png", photo["file"]), photo["file"]   # photodots.js は 英数の 名前 だけ 地図に 出す
        assert names.count(photo["name"]) == 1, photo["name"]   # 名所 ちょうど 1つに 当たる（当たらない・2つに 当たる 写真は 地図に 出ない）
        assert photo["source"].startswith("https://") and photo["license"] and photo["artist"] and photo["caption"]
    overlay = (EDITION / "photodots.js").read_text(encoding="utf-8")
    assert "'anjo-go/'" in overlay and "!== 'anjo'" in overlay and "（安城市）" in overlay
    assert "okazaki" not in overlay and "岡崎" not in overlay


def test_no_competition_is_stated_and_not_built():
    # 参考メモ（docs/game-dev-notes-shincode.md）から：のんびり・平和・競わない を 表に 出す。順位・点数・時間制限は 作らない
    page = (ROOT / "anjo-go.html").read_text(encoding="utf-8")
    assert "だれとも競いません" in page and "きそわんでも ええでね" in page
    for name in ("game.js", "lines.js"):
        text = (EDITION / name).read_text(encoding="utf-8")
        assert not re.search(r"ランキング|順位|スコア|タイム|制限時間|points", text), name
