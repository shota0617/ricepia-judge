"""岡崎の「地図で 取れない カード」（2026-12-14）。

岡崎の アルバムには 302枚 あるが、地図に 置かれて 取れる のは 239枚（岡崎城 131/134・大樹寺 6/8・カクキュー 20/25）。
のこりの 63枚は、写真の 名前が 名所の 名前と ぴったり 同じで なく、座標の 表（okazaki-go/photodot-places.json）にも 行が 無い カード。
決めた こと：
・63枚は どれも 置かない（保留）。座標の 表は main と 1字も 変えない。置ける 見こみ の 7枚（「岡崎城周辺」など）も、運営者の 2026-12-12 の 表が
  ちょうど この 7枚を 入れて いない ので 置かない（店主の 判断 待ち）。道具 tools/place-city-cards.js は 案を 出す・確かめる だけ（--write を 付けなければ 書かない）。
・アルバムは 取れない カードを 数える 枚数から 外し、ますを うすく して（読み上げ用の 名前つき）1行 ことわる（nishio-go/city-album.js）。

重なりの きまり：nishio-go/gotouchi-cards.js の spreadPiles の free（はば SPREAD_W＝1.7マス・高さ SPREAD_H＝2.2マス より 近いと「重なる」）。
着けるか：nishio-go/pixel.js の めいろ（mzCell・mzLinkRaw・mzBuild）を node で 動かし、はじまりの 場所から 通路を たどる（名所の 参道・近道の 戸は 数えない＝ゲーム より きびしい）。
どれも 本物の ファイルを node で 動かす（ブラウザは 使わない）。アルバムの 2本は 直す 前の ファイルでは 落ちる：OKAZAKI_TAKEABLE_ROOT に 直す 前の ファイルの 置き場を 渡すと、
そちらを 確かめる（道具と この テストは 今の もの を 使う）。ほかは 番人（配置が 動いて いない・西尾を さわって いない・案を 入れても 何も 動かない）。
"""
import json
import os
import shutil
import subprocess
from pathlib import Path

import pytest

import test_city_album_1213 as album_base

ROOT = Path(__file__).resolve().parents[1]
DATA = Path(os.environ.get("OKAZAKI_TAKEABLE_ROOT") or ROOT).resolve()   # 確かめる ファイルの 置き場（ふつうは この リポジトリ）
TOOL = ROOT / "tools" / "place-city-cards.js"

# 運営者が 2026-12-12 に 入れた 表（36行）。この 行は 1字も 変えない・消さない（順も）
BASE36 = [("okazaki-%s.webp" % f, [lat, lng]) for f, lat, lng in (
    ("fc4bf5f0e7aafe913a4b", 34.956094, 137.158688),
    ("de7a6cca5e06aa53da2d", 34.956094, 137.158688),
    ("5d0aacad2fcdd2cb2ab5", 34.956094, 137.158688),
    ("f619377c2e66b4d8c0d1", 34.956094, 137.158688),
    ("0f59c60ff4dbce840ddc", 34.956094, 137.158688),
    ("df73b56b204139e6649b", 34.956094, 137.158688),
    ("92aa7e24e9c5076d3da0", 34.956094, 137.158688),
    ("8fa766c2ba00e0bb596b", 34.956094, 137.158688),
    ("3c92af51a8373f57b569", 34.956094, 137.158688),
    ("581ed38c61b9d9321579", 34.956094, 137.158688),
    ("19f6b37a6c5a0ab1e609", 34.956094, 137.158688),
    ("7fd17eb6764073315de5", 34.956094, 137.158688),
    ("b67931d3a0cf69dc4592", 34.956094, 137.158688),
    ("af13df036d759737e93a", 34.956094, 137.158688),
    ("a02c6a600f5907e60051", 34.956094, 137.158688),
    ("839fd390d72ef85e425d", 34.956094, 137.158688),
    ("b08c0deaef507b54f2b6", 34.956094, 137.158688),
    ("6208432e7215b9c205cb", 34.956094, 137.158688),
    ("a4baa8eb895fbea030a4", 34.956094, 137.158688),
    ("6abdb65f323af44111c8", 34.956094, 137.158688),
    ("9f3a84a77d35395986df", 34.956094, 137.158688),
    ("19668f3c311fbe925109", 34.956094, 137.158688),
    ("e19f21362035f8000a6f", 34.956094, 137.158688),
    ("2b128e98acf2602a2de9", 34.956094, 137.158688),
    ("c68dcdaeb98b28ffcd59", 34.956094, 137.158688),
    ("3ddd5a3fd8cc97ce6723", 34.956094, 137.158688),
    ("61e7af1d4a965f6a2063", 34.956094, 137.158688),
    ("da218ac180cb41771d3f", 34.956094, 137.158688),
    ("1ce28dc5eb7df0d2cfef", 34.956094, 137.158688),
    ("bdc7b8af63999b16c095", 34.956094, 137.158688),
    ("a902a0229f896939b008", 34.956094, 137.158688),
    ("99bb6838ce98428e0e3a", 34.95618, 137.159082),
    ("a972b7d7468a8ae37583", 34.95618, 137.159082),
    ("c8581d2c3abbdc092809", 34.957929, 137.152609),
    ("38beed651b3b3ba37434", 34.956826, 137.15157),
    ("57461e3e14b04915a3f0", 34.956826, 137.15157),
)]
# 置ける 見こみ の 7枚（名前・もとに する 名所）。店主の 判断 待ち：表には 入れない
NEW7 = {
    "okazaki-1d587af01d0fd23ff6a4.webp": ("岡崎城周辺", "岡崎城"),
    "okazaki-1348f1de7ebc6e0ee72b.webp": ("岡崎城周辺の門", "岡崎城"),
    "okazaki-315e8cec0b4ef9e95828.webp": ("八丁味噌の蔵周辺", "八丁味噌の蔵（カクキュー）"),
    "okazaki-4d7ce13bce2266367d1f.webp": ("八丁味噌の蔵周辺", "八丁味噌の蔵（カクキュー）"),
    "okazaki-5adcd3b291536bc267f4.webp": ("八丁味噌の蔵周辺", "八丁味噌の蔵（カクキュー）"),
    "okazaki-86893b32b8f06f7f5a30.webp": ("八丁味噌の蔵周辺", "八丁味噌の蔵（カクキュー）"),
    "okazaki-9f4f9ec5228bf33579fc.webp": ("八丁味噌の蔵周辺", "八丁味噌の蔵（カクキュー）"),
}
# 置かない（保留）と 決めた 名前。部分一致で 名所に 置いて いない こと を 見はる
HELD_NAMES = ("岡崎城桜茶屋", "大樹寺地区の愛知トヨタ", "大樹寺地区の自動車整備店", "日近城跡", "列車の行先表示", "東海道の岡崎を描いた版画", "三島神社（岡崎市）")
NEAR_TILES = 30      # 足した カードは もとの 名所から この 距離（マス。1マス 8m）まで
DAYS = 240           # 置き場を 見る 日数（日ごとに 出す 写真が 回る）

HEAD = r"""
const T = require(process.argv[1]), DATA = process.argv[2], BASE = Object.fromEntries(JSON.parse(process.argv[3])), NEW = JSON.parse(process.argv[4]), DAYS = +process.argv[5];
const fs = require('fs'), L = T.lib(DATA, 'okazaki'), out = {};
const loadAlbum = () => { const window = {}; eval(fs.readFileSync(DATA + '/nishio-go/city-album.js', 'utf8')); return window.nsgCityAlbum; };
"""


def node(body, timeout=240):
    js = HEAD + body + "\nconsole.log(JSON.stringify(out));"
    done = subprocess.run(["node", "-e", js, str(TOOL), str(DATA), json.dumps(BASE36), json.dumps(sorted(NEW7)), str(DAYS)], cwd=DATA, capture_output=True, text=True, timeout=timeout)
    assert done.returncode == 0, done.stderr[-3000:]
    return json.loads(done.stdout.strip().splitlines()[-1])


def read(name):
    return json.loads((DATA / "okazaki-go" / name).read_text(encoding="utf-8"))


# ---- 表：main と 1字も 変えない（7枚も 保留の まま） ----
def test_placement_table_is_exactly_the_owners_36_rows():
    table = read("photodot-places.json")
    assert [[f, at] for f, at in table.items()] == [[f, at] for f, at in BASE36], "運営者の 36行の まま（順も 値も）。足さない・消さない"
    ledger = {row["file"]: row["name"] for row in read("photodots.json")}
    for f, (name, _) in NEW7.items():
        assert ledger[f] == name and f not in table, f   # 見こみ の 7枚は 台帳に ある が、表には 入れて いない
    held = [f for f, name in ledger.items() if name in HELD_NAMES]
    assert len(held) >= 20 and not [f for f in held if f in table], "保留の 写真を 表に 入れない"
    base = subprocess.run(["git", "merge-base", "HEAD", "origin/main"], cwd=ROOT, capture_output=True, text=True)
    if DATA == ROOT and base.returncode == 0 and base.stdout.strip():
        was = subprocess.run(["git", "show", base.stdout.strip() + ":okazaki-go/photodot-places.json"], cwd=ROOT, capture_output=True)
        assert was.returncode == 0 and was.stdout == (ROOT / "okazaki-go" / "photodot-places.json").read_bytes(), "main と 1バイトも ちがわない"


def test_tool_writes_nothing_unless_asked():
    """道具は --write を 付けなければ 何も 書かない（案を 出す だけ）。案は 見こみ の 7枚 ちょうど。"""
    path = DATA / "okazaki-go" / "photodot-places.json"
    was = path.read_bytes()
    done = subprocess.run(["node", str(TOOL), "--city=okazaki", "--root=" + str(DATA), "--days=60"], cwd=DATA, capture_output=True, text=True, timeout=120)
    assert done.returncode == 0, done.stderr[-2000:]
    assert path.read_bytes() == was and "書いた" not in done.stdout
    plan = json.loads(done.stdout)
    assert plan["cards"] == 302 and plan["takeable"] == 239 and plan["untakeable"] == 63 and plan["canPlace"] == 7 and plan["noRoom"] == 0
    assert {r["file"]: (r["name"], r["spot"]) for r in plan["rows"]} == NEW7


def test_tool_rules_only_name_cards_that_are_already_tied_to_the_spot():
    """道具が 置く 名前は ぴったり 同じ 名前 だけ：「<名所の 名前（かっこの 前）>周辺」か、運営者の 表で もう 同じ 名所に 置かれて いる 名前。"""
    r = node(r"""
out.rules = T.RULES.okazaki; out.other = [T.RULES.anjo.length, T.RULES.hekinan.length];
out.spots = L.spots.map(s => s.name); out.gap = [T.GAP_W, T.GAP_H, L.G.SPREAD_W, L.G.SPREAD_H];
""")
    ledger = {row["file"]: row["name"] for row in read("photodots.json")}
    spots = {s["name"]: [s["lat"], s["lng"]] for s in read("spots.json")["spots"]}
    old_names = {}
    for f, at in BASE36:
        old_names.setdefault(ledger[f], set()).add(tuple(at))
    for rule in r["rules"]:
        assert rule["spot"] in spots
        core = rule["spot"].split("（")[0]
        assert rule["name"] == core + "周辺" or tuple(spots[rule["spot"]]) in old_names.get(rule["name"], set()), rule
    assert {x["name"] for x in r["rules"]} == {name for name, _ in NEW7.values()} and r["other"] == [0, 0]
    assert r["gap"][0] > r["gap"][2] and r["gap"][1] > r["gap"][3], "道具の あき は 部品の「重なる」より 広い"


# ---- 今 ある 配置は 動かない・へらない ----
@pytest.fixture(scope="module")
def before(tmp_path_factory):
    """この ブランチが 分かれた 時の main の ファイル（置き場の 計算に 使う もの だけ・2MB ほど）。git が 使えない ときは とばす。使い おわったら 消す。"""
    base = subprocess.run(["git", "merge-base", "HEAD", "origin/main"], cwd=ROOT, capture_output=True, text=True)
    if base.returncode or not base.stdout.strip():
        pytest.skip("origin/main が 無い")
    tmp = tmp_path_factory.mktemp("okazaki_main")
    paths = ["nishio-go/pixel.js", "nishio-go/region.js", "nishio-go/edition-photodots.js", "nishio-go/gotouchi-cards.js",
             "okazaki-go/photodots.json", "okazaki-go/spots.json", "okazaki-go/photodot-places.json", "okazaki-go/photodots.js", "okazaki-go/edition.js"]
    try:
        tar = subprocess.run(["git", "archive", base.stdout.strip(), "--", *paths], cwd=ROOT, capture_output=True)
        if tar.returncode:
            pytest.skip("main の ファイルを 取り出せない")
        subprocess.run(["tar", "-x", "-C", str(tmp)], input=tar.stdout, check=True)
        yield tmp
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_nothing_moved_or_vanished_against_the_files_on_main(before):
    """main の 本物の ファイル（部品も 台帳も 表も）で 計算した 置き場と くらべる：ファイル名 → 座標・その日の マス。"""
    r = node(r"""
const M = T.lib(process.argv[6], 'okazaki'), was = M.pins(), now = new Map(L.pins().map(p => [p.file, p]));
out.was = was.length; out.bad = was.filter(p => { const q = now.get(p.file); return !q || q.lat !== p.lat || q.lng !== p.lng; }).length;
out.added = [...now.keys()].filter(f => !was.some(p => p.file === f)).sort();
out.compared = 0; out.moved = 0;
for (let d = T.DAY0; d < T.DAY0 + 60; d++) { const a = M.layout(d), b = L.layout(d); for (const [f, p] of Object.entries(a)) { out.compared++; const q = b[f]; if (!q || q.x !== p.x || q.y !== p.y) out.moved++; } }
""".replace("process.argv[6]", json.dumps(str(before))))
    assert r["was"] > 200 and r["bad"] == 0 and r["compared"] == r["was"] * 60 and r["moved"] == 0
    if DATA == ROOT:
        assert r["added"] == [], "新しく 置いた カードは 無い"


def test_other_data_is_untouched():
    """配置の 表と 写真は 1字も 変えて いない。カードの 部品は 顔の 色だけ 変わり、保存の 名前と 着いた 判定は main と 同じ。"""
    base = subprocess.run(["git", "merge-base", "HEAD", "origin/main"], cwd=ROOT, capture_output=True, text=True)
    if base.returncode or not base.stdout.strip():
        pytest.skip("origin/main が 無い")
    sha = base.stdout.strip()
    paths = ["nishio-go/photodots.json", "nishio-go/photodot-places.json", "nishio-go/photodot-pins.json", "nishio-go/spots.json", "nishio-go/osm-spots.json", "nishio-go/landmarks.json",
             "nishio-go/photodots.js", "nishio-go/edition-photodots.js", "nishio-go/photodots", "nishio-go/photodots-s",
             "anjo-go", "hekinan-go", "okazaki-go/photodots.json", "okazaki-go/photodot-places.json", "okazaki-go/spots.json", "okazaki-go/photodots",
             ":(exclude)anjo-go/cards.json", ":(exclude)anjo-go/cards.html", ":(exclude)hekinan-go/cards.json", ":(exclude)hekinan-go/cards.html"]
    diff = subprocess.run(["git", "diff", "--stat", sha, "--", *paths], cwd=ROOT, capture_output=True, text=True)
    assert diff.returncode == 0 and diff.stdout.strip() == "", diff.stdout[-2000:]
    new = subprocess.run(["git", "status", "--porcelain", "--", *paths], cwd=ROOT, capture_output=True, text=True)
    assert new.stdout.strip() == "", new.stdout[-2000:]
    src = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    old = subprocess.run(["git", "show", sha + ":nishio-go/gotouchi-cards.js"], cwd=ROOT, capture_output=True)
    assert old.returncode == 0
    was = old.stdout.decode("utf-8")
    for needle in (
        "key: 'nsg_gotouchi'",
        "key: id + '-go:nsg_gotouchi'",
        "const COLLECT_R2 = 1.7 * 1.7",
        "if (d2 <= COLLECT_R2 || c.file === take) hits.push([d2, c]);",
        "window.nsgCardGot = file => gotSet.has(file);",
        "function buildCards(list, pins, spotsJ)",
    ):
        assert needle in src and needle in was, needle
    assert "linear-gradient(160deg,#17408a" not in src
    assert "background:#f7f1df;color:#243024" in src
    assert "#gcSpot .gc-card,.gc-mm .gc-card,#gcGet .gc-card{background:linear-gradient(180deg,#f7f1df" in src   # 地図の 印（リッチカード）も 生成りの 色


# ---- 見こみ の 7枚の 案（店主が 決める ための 数）：入れても 何も 動かない・重ならない・着ける・駅の 数を 変えない ----
def test_proposal_for_the_seven_would_move_nothing_and_is_reachable():
    r = node(r"""
const rows = T.plan(L, 400), P = Object.assign({}, BASE); for (const x of rows) if (x.at) P[x.file] = x.at;
out.rows = rows.map(x => ({ file: x.file, at: x.at, tiles: x.tiles, inPlay: !!x.at && L.inPlay(x.at[0], x.at[1]), eki: x.at ? L.G.ekiOf(x.at[0], x.at[1]) : '?' }));
const W = L.G.SPREAD_W, H = L.G.SPREAD_H; out.compared = 0; out.moved = 0; out.hits = 0; out.min = Infinity; out.where = {};
for (let d = T.DAY0 - 30; d < T.DAY0 - 30 + DAYS; d++) {
  const a = L.layout(d, BASE), b = L.layout(d, P), pos = Object.entries(b);
  for (const [f, p] of Object.entries(a)) { out.compared++; const q = b[f]; if (!q || q.x !== p.x || q.y !== p.y) out.moved++; }
  for (const f of NEW) { const p = b[f]; if (!p) continue; (out.where[f] = out.where[f] || {})[p.x + ',' + p.y] = 1;
    for (const [g, q] of pos) { if (g === f) continue; if (Math.abs(q.x - p.x) < W && Math.abs(q.y - p.y) < H) out.hits++; out.min = Math.min(out.min, Math.max(Math.abs(q.x - p.x) / W, Math.abs(q.y - p.y) / H)); } }
}
out.where = Object.values(out.where).map(o => Object.keys(o).length);
const eki = t => L.G.ekiView(L.cards(t), []).list.map(x => x.id + ':' + x.total).join(' '); out.eki = [eki(BASE), eki(P)];
const pts = rows.filter(x => x.at).map(x => Object.assign({ file: x.file }, L.P.toTile(x.at[0], x.at[1]))), seen = T.reach(L, pts), K = L.P.MZ_K;
out.steps = pts.map(p => { const cx = Math.floor(p.x / K), cy = Math.floor(p.y / K); return [seen.has(cx + ',' + cy) ? seen.get(cx + ',' + cy) : -1, L.P.mzCell(cx, cy).t, L.P.roadN(cx, cy)]; });
// 番人：通路で ない マスは 着けない と 言う か
const wall = (() => { for (let y = 190; y < 215; y++) for (let x = 950; x < 990; x++) if (L.P.mzCell(x, y).t !== 1) return [x, y]; return null; })();
out.wall = wall ? T.reach(L, [{ x: wall[0] * K, y: wall[1] * K }]).has(wall[0] + ',' + wall[1]) : null;
""")
    assert sorted(x["file"] for x in r["rows"]) == sorted(NEW7)
    for row in r["rows"]:
        assert row["at"] and row["inPlay"] and row["eki"] == "" and row["tiles"] <= NEAR_TILES, row
    assert len({tuple(x["at"]) for x in r["rows"]}) == 7
    assert r["compared"] == 239 * DAYS and r["moved"] == 0, "案を 入れると 今 ある カードが 動く"
    assert r["where"] == [1] * 7 and r["hits"] == 0 and r["min"] >= 1.2
    assert r["eki"][0] == r["eki"][1] and "nakaokazaki" in r["eki"][0]
    assert r["wall"] is False and all(s[0] > 0 and s[1] == 1 and s[2] >= 3 for s in r["steps"]) and len(r["steps"]) == 7


def test_no_card_overlaps_any_other_card_on_the_map():
    """地図の 上の カード ぜんぶ（今 ある もの も）：部品の きまりで 重なる 組は 無い。道具の --check と 同じ 確かめ。安城・碧南も。"""
    r = node(r"""
out.okazaki = T.check(L, 40);
out.anjo = T.check(T.lib(DATA, 'anjo'), 10); out.hekinan = T.check(T.lib(DATA, 'hekinan'), 10);
""")
    assert r["okazaki"]["ok"] and r["okazaki"]["bad"] == [] and r["okazaki"]["minGap"] >= 1
    assert r["okazaki"]["cards"] == 302 and r["okazaki"]["takeable"] == 239 and r["okazaki"]["solo"] == 0
    assert r["anjo"]["ok"] and r["anjo"]["cards"] == r["anjo"]["takeable"] == 233
    assert r["hekinan"]["ok"] and r["hekinan"]["cards"] == r["hekinan"]["takeable"] == 248


def test_takeable_count_is_what_it_was():
    r = node(r"""
const A = loadAlbum(), n = t => L.cards(t).filter(A.takeable).length;
out.was = n(BASE); out.now = n(); out.total = L.cards().length;
out.place = {}; for (const c of L.cards()) if (c.meisho) { const p = out.place[c.place] = out.place[c.place] || [0, 0]; p[1]++; if (A.takeable(c)) p[0]++; }
""")
    assert r["total"] == 302 and r["was"] == r["now"] == 239
    assert r["place"]["岡崎城"] == [131, 134] and r["place"]["八丁味噌の蔵（カクキュー）"] == [20, 25] and r["place"]["大樹寺"] == [6, 8]


# ---- アルバム：取れない カードを 数えない・持って いる カードは へらさない ----
def test_album_counts_only_cards_that_can_be_taken_or_are_already_held():
    r = node(r"""
const A = loadAlbum(), cards = L.cards(), can = cards.filter(A.takeable).map(c => c.file), off = cards.filter(c => !A.takeable(c)).map(c => c.file);
const spots = L.spots.map(s => ({ id: 'f-' + s.id, name: s.name, lat: s.lat, lng: s.lng }));
const h0 = A.heldBack(cards, [], true), h1 = A.heldBack(cards, [off[0]], true);
out.held = [h0.n, h0.can, h0.files.size, h1.n, h1.can, off.length];
const row = (got, place) => { const x = A.placeCounts(cards, got, true).find(r => r.place === place); return [x.got, x.can, x.total, x.left ? 1 : 0]; };
const castle = cards.filter(c => c.place === '岡崎城'), cCan = castle.filter(A.takeable).map(c => c.file), cOff = castle.filter(c => !A.takeable(c)).map(c => c.file);
out.castle = [row([], '岡崎城'), row(cCan, '岡崎城'), row(cCan.concat(cOff), '岡崎城'), row(cCan.slice(1), '岡崎城')];
out.daiju = row([], '大樹寺');
out.near1 = A.nearly(cards, cCan.slice(1), spots, 9, null, null, true).map(r => [r.place, r.got, r.total]);       // あと 1枚（取れる）
out.near0 = A.nearly(cards, cCan, spots, 9, null, null, true).map(r => r.place);                                   // 取れる 分は そろった：のこりは 取れない 1枚 → 出さない
const when = Object.fromEntries(can.map(f => [f, 20800]));
out.done = A.complete(cards, can, when, 20801, true); out.short = A.complete(cards, can.slice(1), when, 20801, true).done;
out.doneHeld = A.complete(cards, can.concat(off[0]), Object.assign({ [off[0]]: 20800 }, when), 20801, true);   // 取れない カードを 前から 持って いる 人：その 1枚も 数に 入る
out.parts = A.certParts('岡崎市', out.done, h0.n); out.parts0 = A.certParts('岡崎市', out.done, 0);
out.label = [A.bookLabel('✓ 131/134枚', { got: 131, can: 131, total: 134 }), A.bookLabel('🏁 ✓ 5/8枚', { got: 5, can: 6, total: 8 }), A.bookLabel('0/8枚', { got: 0, can: 6, total: 8 }),
  A.bookLabel('🏅 6/6枚', { got: 6, can: 6, total: 8 }), A.bookLabel('✓ 3/25枚', { got: 3, can: 25, total: 25 }), A.bookLabel('✓ 4/8枚', { got: 5, can: 6, total: 8 }), A.bookLabel('カードは まだ', { got: 0, can: 0, total: 2 }), A.bookLabel(null, null)];
out.off = [A.offLabel('No.004'), A.offLabel(A.offLabel('No.004')), A.offLabel(null)];
out.text = [A.heldText(h0, 'book'), A.heldText(h0, 'all'), A.heldText({ n: 0, can: 9 }, 'all'), A.heldText(null, 'book')];
""")
    assert r["held"] == [63, 239, 63, 62, 240, 63]
    assert r["castle"] == [[0, 131, 134, 1], [131, 131, 134, 0], [134, 134, 134, 0], [130, 131, 134, 1]] and r["daiju"] == [0, 6, 8, 1]
    assert r["near1"] == [["岡崎城", 130, 131]] and r["near0"] == []
    assert r["done"] == {"done": True, "n": 239, "day": 20800} and r["short"] is False and r["doneHeld"]["done"] is True and r["doneHeld"]["n"] == 240
    assert r["parts"][2] == "いま 集められる 239枚 ぜんぶ" and r["parts0"][2] == "ぜんぶで 239枚"
    assert r["label"] == [{"text": "🏅 131/131枚", "done": True}, {"text": "🏁 ✓ 5/6枚", "done": False}, {"text": "0/6枚", "done": False},
                          {"text": "🏅 6/6枚", "done": True}, None, None, None, None]
    assert r["text"][0].startswith("302枚の うち 63枚は 地図に 出て いません") and "239枚" in r["text"][0] and "うすい" not in r["text"][0]
    assert r["text"][1].startswith("302枚の うち 63枚は 地図に 出て いません（うすい ます）") and r["text"][1].endswith("239枚") and r["text"][2:] == ["", ""]
    assert r["off"] == ["No.004。地図に 出て いない カード（いまは 集められません）", "No.004。地図に 出て いない カード（いまは 集められません）", "地図に 出て いない カード（いまは 集められません）"]


SCREEN = r"""
const T = require(process.argv[4]), L = T.lib(process.cwd(), CITY), GC = L.G;
const B = await boot(MODE), cards = L.cards().map(c => Object.assign({}, c, { tile: c.placed ? L.P.toTile(c.lat, c.lng) : null }));
const can = cards.filter(B.A.takeable), off = cards.filter(c => !B.A.takeable(c)), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const spots = L.spots.map(s => ({ id: 'f-' + s.id, name: s.name }));
// カードの 部品と 同じ 形の ます（めぐり帳：cityBook・cityBookLabel／ほかの 切りかえ：albumGroups）
const bookHTML = got => '<div class="gd-note">x</div>' + GC.cityBook(cards, got, spots, () => false).rows.map(r => r.file
  ? `<button type="button" class="gd-cell gd-place${r.on ? ' on' : ''}${r.done ? ' done' : ''}" data-file="${esc(r.file)}"><div class="gc-no">${esc(r.place)}<br>${esc(GC.cityBookLabel(r))}</div></button>`
  : `<div class="gd-cell gd-place gd-nocard"><div class="gd-ekino">📍</div><div class="gc-no">${esc(r.place)}<br>${esc(GC.cityBookLabel(r))}</div></div>`).join('');
const allHTML = (got, items) => GC.albumGroups(items, got).map(g => g.total < 2
  ? `<button type="button" class="gd-cell" data-file="${esc(g.files[0])}"><div class="gc-no">No</div></button>`
  : `<button type="button" class="gd-cell gd-grp" data-place="${esc(g.key)}" aria-label="${esc((g.got ? g.name : 'まだの 場所') + ' ' + g.got + '/' + g.total + '枚。ひらく')}"><div class="gc-no">${esc(g.got ? g.name : '？？？')}<br>${g.got}/${g.total}枚</div></button>`).join('') + '<button type="button" class="gd-btn gd-more">もっと</button>';
const show = (tab, got, html) => { B.S.cards = cards; B.S.got = got; B.S.tab = tab; B.S.file = null; if (B.dex.hidden) B.open(); B.paintHTML(html); };
const cellsOf = () => B.grid.querySelectorAll('.gd-cell');
const lab = name => { const c = cellsOf().find(x => x.querySelector('.gc-no').nodes[0].nodeValue === name); return c ? [c.querySelector('.gc-no').nodes[1].nodeValue, c.has('done')] : null; };
const notes = () => B.grid.querySelectorAll('.ca-held').map(n => n.textContent);
out.n = [cards.length, can.length, off.length];
"""


PERF_ON = r"""
globalThis.__PERF = { getEntriesByType: k => (k === 'resource' ? ['spots.json', 'photodot-places.json'].map(f => ({ name: 'https://go.ricepia.jp/' + CITY + '-go/' + f + '?v=1', responseStatus: 200 })) : []) };
"""


def screen(city, lines, scenario, perf=True):
    harness = album_base.HARNESS.replace("const window = { innerHeight: 844 };", "const window = { innerHeight: 844, performance: globalThis.__PERF || null };")
    assert harness != album_base.HARNESS
    js = harness.replace("SCENARIO", (PERF_ON if perf else "") + SCREEN + scenario)
    done = subprocess.run(["node", "-e", js, city, lines, "ok", str(TOOL)], cwd=DATA, capture_output=True, text=True, timeout=120)
    assert done.returncode == 0, done.stderr[-3000:]
    return json.loads(done.stdout.strip().splitlines()[-1])


def test_album_screen_marks_untakeable_cards_and_fixes_the_place_counts():
    r = screen("okazaki", "", r"""
const castle = can.filter(c => c.place === '岡崎城').map(c => c.file), daiju = can.filter(c => c.place === '大樹寺').map(c => c.file);
show('book', [], bookHTML([])); out.book0 = [lab('岡崎城'), lab('大樹寺'), lab('八丁味噌の蔵（カクキュー）'), lab('徳川家康公像')]; out.note0 = notes();
show('book', daiju.concat(castle.slice(1)), bookHTML(daiju.concat(castle.slice(1)))); out.book1 = [lab('岡崎城'), lab('大樹寺')];
const m0 = muts; B.notify(); B.notify(); out.again = [muts - m0, notes().length, lab('大樹寺')];   // もう いちど 呼んでも 何も 足さない・書き直さない
show('book', castle, bookHTML(castle)); out.book2 = lab('岡崎城');
// ぜんぶ の 切りかえ：取れない カードの ます だけ うすい。ことわりは ならびの さいご（ますを 下へ 押さない）
show('all', [off[0].file], allHTML([off[0].file], cards));
const cs = cellsOf(), offSet = new Set(off.slice(1).map(c => c.file)), key = c => String(c.full || c.name || c.file), allOff = new Map();
for (const c of cards) allOff.set(key(c), (allOff.has(key(c)) ? allOff.get(key(c)) : true) && offSet.has(c.file));
out.all = { cells: cs.length, dim: cs.filter(c => c.has('ca-off')).length,
  wrong: cs.filter(c => { const f = c.getAttribute('data-file'), p = c.getAttribute('data-place'); return c.has('ca-off') !== (f ? offSet.has(f) : allOff.get(p) === true); }).length,
  heldCell: cs.find(c => c.getAttribute('data-file') === off[0].file || c.getAttribute('data-place') === key(off[0])).has('ca-off'),
  print: cs.find(c => c.getAttribute('data-place') === '東海道の岡崎を描いた版画').has('ca-off'), castle: cs.find(c => c.getAttribute('data-place') === '岡崎城').has('ca-off'),
  named: cs.filter(c => c.has('ca-off') !== (String(c.getAttribute('aria-label') || '').includes('地図に 出て いない') && c.getAttribute('title') === '地図に 出て いない カード（いまは 集められません）')).length,
  oneName: (cs.find(c => c.has('ca-off') && c.getAttribute('data-file')) || { getAttribute: () => '' }).getAttribute('aria-label'), grpName: cs.find(c => c.getAttribute('data-place') === '東海道の岡崎を描いた版画').getAttribute('aria-label'),
  note: notes(), last: B.grid.children[B.grid.children.length - 1].has('ca-held'), first: B.grid.children[0].has('ca-held') };
const m1 = muts; B.notify(); out.allAgain = [muts - m1, notes().length];
// 1つの 場所の 中（1枚ずつ）
show('meisho', [], cards.filter(c => c.place === '大樹寺').map(c => `<button type="button" class="gd-cell" data-file="${esc(c.file)}"><div class="gc-no">No</div></button>`).join(''));
out.inside = [cellsOf().length, cellsOf().filter(c => c.has('ca-off')).length];
// あつめた・駅：ことわりも うすい ますも 出さない。切りかえを もどると 前の ことわりは のこらない
show('got', [can[0].file], allHTML([can[0].file], [can[0]])); out.got = [notes().length, cellsOf().filter(c => c.has('ca-off')).length];
show('eki', [], allHTML([], can.slice(0, 5))); out.eki = [notes().length, cellsOf().filter(c => c.has('ca-off')).length];
// 大きな カードを 開いて いる 間（ますの 一覧は かくれて いる）
B.S.tab = 'all'; B.S.file = can[0].file; B.paint(); out.detail = B.dex.querySelectorAll('.ca-held').length;
""")
    assert r["n"] == [302, 239, 63]
    assert r["book0"] == [["0/131枚", False], ["0/6枚", False], ["0/20枚", False], ["カードは まだ", False]]
    assert len(r["note0"]) == 1 and "302枚の うち 63枚" in r["note0"][0] and "239枚" in r["note0"][0]
    assert r["book1"] == [["✓ 130/131枚", False], ["🏅 6/6枚", True]] and r["again"] == [0, 1, ["🏅 6/6枚", True]]
    assert r["book2"] == ["🏅 131/131枚", True]
    a = r["all"]
    assert a["cells"] > 30 and a["dim"] >= 20 and a["wrong"] == 0 and a["heldCell"] is False and a["print"] is True and a["castle"] is False
    assert len(a["note"]) == 1 and "うすい" in a["note"][0] and "302枚の うち 62枚" in a["note"][0] and "240枚" in a["note"][0] and a["last"] is True and a["first"] is False
    assert a["named"] == 0 and a["oneName"].startswith("No.") and a["oneName"].endswith("（いまは 集められません）") and a["grpName"].startswith("まだの 場所 0/8枚。ひらく。地図に")
    assert r["allAgain"] == [0, 1] and r["inside"] == [8, 2]
    assert r["got"] == [0, 0] and r["eki"] == [0, 0] and r["detail"] == 0


@pytest.mark.parametrize("city,lines", [("anjo", "ANJO_LINES"), ("hekinan", "HEKINAN_LINES")])
def test_towns_without_untakeable_cards_get_no_note_and_no_dim_cells(city, lines):
    r = screen(city, lines, r"""
show('book', [], bookHTML([])); out.book = [notes().length, cellsOf().filter(c => c.has('done')).length];
show('all', [], allHTML([], cards)); out.all = [notes().length, cellsOf().filter(c => c.has('ca-off')).length, cellsOf().length];
""")
    assert r["n"][0] == r["n"][1] > 200 and r["n"][2] == 0
    assert r["book"] == [0, 0] and r["all"][:2] == [0, 0] and r["all"][2] > 5


# ---- 読めなかった ときは 何も しない（レビュー #1・#2） ----
def test_nothing_changes_when_placements_were_not_loaded():
    """置き場が 1枚も 決まらない（照合が こけた）・表が 読めた と 確かめられない ときは、前と 同じ 数え方（証は 出さない・ことわりも 無い）。"""
    r = node(r"""
const A = loadAlbum(), cards = L.cards(), can = cards.filter(A.takeable).map(c => c.file);
// 照合が こけた 回：どの カードも 置き場が 無い（gotouchi-cards.js は pins=[] で 台帳 ぜんぶ を 作る）
const bare = cards.map(c => Object.assign({}, c, { lat: null, lng: null, tile: null, placed: false }));
const three = bare.slice(0, 3).map(c => c.file), when = Object.fromEntries(bare.map(c => [c.file, 20800]));
const hb = A.heldBack(bare, three, true);
out.bare = [hb.n, A.complete(bare, three, when, 20801, true).done, A.heldText(hb, 'all')];
// 表が 読めた と 確かめられない（honest が true で ない）：取れる カードが あっても 前と 同じ
const h = A.heldBack(cards, [], false), all = Object.fromEntries(cards.map(c => [c.file, 20800]));
out.unsure = [h.n, A.complete(cards, can, all, 20801, false).done, A.complete(cards, can, all, 20801).done, A.placeCounts(cards, [], undefined).find(x => x.place === '岡崎城').can];
// Resource Timing の 読み方
const e = (f, x) => Object.assign({ name: 'https://go.ricepia.jp/okazaki-go/' + f + '?v=3' }, x);
const P = list => ({ getEntriesByType: k => (k === 'resource' ? list : []) });
out.loaded = [
  A.tableLoaded(P([e('spots.json', { responseStatus: 200 }), e('photodot-places.json', { responseStatus: 200 })]), 'okazaki'),
  A.tableLoaded(P([e('spots.json', { responseStatus: 200 }), e('photodot-places.json', { responseStatus: 304 })]), 'okazaki'),
  A.tableLoaded(P([e('spots.json', { responseStatus: 200 }), e('photodot-places.json', { responseStatus: 404 })]), 'okazaki'),
  A.tableLoaded(P([e('spots.json', { responseStatus: 200 })]), 'okazaki'),
  A.tableLoaded(P([e('spots.json', { decodedBodySize: 900 }), e('photodot-places.json', { transferSize: 300 })]), 'okazaki'),
  A.tableLoaded(P([e('spots.json', { decodedBodySize: 0 }), e('photodot-places.json', { transferSize: 0 })]), 'okazaki'),
  A.tableLoaded(P([e('spots.json', { responseStatus: 200 }), e('photodot-places.json', { responseStatus: 200 })]), 'anjo'),
  A.tableLoaded(P([]), 'okazaki'), A.tableLoaded(null, 'okazaki'), A.tableLoaded({}, 'okazaki'),
  A.tableLoaded({ getEntriesByType() { throw new Error('x'); } }, 'okazaki')];
""")
    assert r["bare"] == [0, False, ""]
    assert r["unsure"] == [0, False, False, 134]
    assert r["loaded"] == [True, True, False, False, True, False, False, False, False, False, False]


def test_screen_stays_as_before_when_the_table_was_not_confirmed():
    """表が 読めた と 確かめられない 画面（記録が 無い）では、岡崎でも ますの 枚数は 台帳の まま・うすい ます も ことわりも 無い。"""
    r = screen("okazaki", "", r"""
show('book', [], bookHTML([])); out.book = [lab('岡崎城'), notes().length];
show('all', [], allHTML([], cards)); out.all = [notes().length, cellsOf().filter(c => c.has('ca-off')).length];
""", perf=False)
    assert r["book"] == [["0/134枚", False], 0] and r["all"] == [0, 0]


def test_cell_shapes_the_decorator_reads_are_still_in_the_cards_module():
    """めぐり帳・ぜんぶ の ますの 形（足しが 読む 所）が カードの 部品に ある こと。形が 変わったら ここで 気づく。"""
    src = (DATA / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "cls = `gd-cell gd-place${r.on ? ' on' : ''}${r.done ? ' done' : ''}`, lab = `<div class=\"gc-no\">${esc(r.place)}<br>${esc(cityBookLabel(r))}</div>`" in src
    assert "<div class=\"gc-no\">${r.got ? (r.done ? '🏅 ' : '✓ ') : ''}${esc(r.place)}<br>${r.got}/${r.total}枚</div>" in src
    assert "class=\"gd-cell gd-grp\" data-place=\"${esc(g.key)}\"" in src
    assert "function cityBookLabel(r)" in src and "function albumGroups(" in src


def test_tool_refuses_a_broken_table_and_short_checks_when_writing(tmp_path):
    """座標の 表が こわれて いたら 止まる（空の 表 と して 上書き しない）。--write の ときは 見る 日数を へらせない。"""
    T = subprocess.run(["node", "-e", "const T=require(process.argv[1]);try{T.tableOf(process.argv[2]);console.log('read')}catch(e){console.log('threw')}", str(TOOL), str(tmp_path / "x.json")],
                       capture_output=True, text=True, timeout=60)
    assert T.stdout.strip() == "read"
    (tmp_path / "x.json").write_text("{broken", encoding="utf-8")
    T = subprocess.run(["node", "-e", "const T=require(process.argv[1]);try{T.tableOf(process.argv[2]);console.log('read')}catch(e){console.log('threw')}", str(TOOL), str(tmp_path / "x.json")],
                       capture_output=True, text=True, timeout=60)
    assert T.stdout.strip() == "threw"
    path = DATA / "okazaki-go" / "photodot-places.json"
    was = path.read_bytes()
    done = subprocess.run(["node", str(TOOL), "--city=okazaki", "--root=" + str(DATA), "--days=1", "--write"], cwd=DATA, capture_output=True, text=True, timeout=120)
    assert done.returncode == 1 and path.read_bytes() == was
