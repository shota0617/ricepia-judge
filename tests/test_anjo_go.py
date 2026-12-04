"""あんじょうさんぽGO の 土台：ページ・名所・セリフ・写真ドットの 受け入れが そろって いるか（ブラウザなし）。

ブラウザで 見る 確認は、python3 -m http.server 8000 を 動かして から
  node tests/test_anjo_go.cjs             画面 5とおりで 開く・ころがる・行き先を かえる・セリフ
  node tools/playtest-anjo-photodots.js   写真ドットが 名所 27か所の 上に 出る・一覧・読めない とき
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
    assert len(spots) == 27   # 2026-12-02：運営者「碧南安城のドット絵が少ないので追加して」で 絵の ある 4か所と、新しい 6か所（新安城駅・桜井駅・南桜井駅・明治川神社・桜井神社・不乗森神社）、さらに 2か所（北安城駅・安城市体育館）を 足した。同じ 日に 6か所（西心寺・碧海古井駅・堀内公園駅・蓮泉寺・円光寺・菩提寺）
    assert len({spot["id"] for spot in spots}) == 27 and len({spot["name"] for spot in spots}) == 27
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
    assert inside == {"spots": [True] * 27, "start": True}
    # 西尾版の 名所と 同じ 座標・出典（片方だけ 直して ずれない ように）
    nishio = {spot["id"]: spot for spot in json.loads((ROOT / "nishio-go" / "spots.json").read_text(encoding="utf-8"))["spots"]}
    for spot in spots:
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


def test_photodots_are_credited_and_only_placed_at_identified_spots():
    # 2026-12-02 まで は 空（[]）の わく だけ だった。運営者「写真ドットの作成と配置」で 登録を 始めた ので、空で ある こと では なく 中身を 見る
    photos = json.loads((EDITION / "photodots.json").read_text(encoding="utf-8"))
    spots = json.loads((EDITION / "spots.json").read_text(encoding="utf-8"))["spots"]
    names = [{spot["name"], re.sub(r"（[^）]*）", "", spot["name"])} for spot in spots]
    gallery_only = set(json.loads(Path(__file__).with_name("anjo_photodot_gallery_only.json").read_text(encoding="utf-8")))
    files = [photo["file"] for photo in photos]
    assert gallery_only.issubset(files)
    assert len(set(files)) == len(files)
    on_disk = {path.name for path in (EDITION / "photodots").iterdir() if path.is_file() and not path.name.startswith(".")} if (EDITION / "photodots").is_dir() else set()
    assert on_disk == set(files), "台帳と 絵の ファイルが そろって いない"
    for photo in photos:
        assert set(photo) == {"file", "name", "subject", "category", "caption", "license", "artist", "source"}
        filename = photo["file"]
        assert re.fullmatch(r"[\w-][\w.-]*_dot\.png", filename), filename
        matches = sum(photo["name"] in aliases for aliases in names)
        assert matches == (0 if filename in gallery_only else 1), photo["name"]
        assert photo["source"].startswith("https://") and all(photo.values())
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
