"""にしおさんぽGO の 写真ドット：登録・配置・一覧が そろって いるか。

- 地図に 置かれる 写真（名前照合の 結果）は tests/nishio_photodot_pins.json に 控えて ある。
  控えに ある 写真が 消える・別の 座標へ 動く 変更は 落とす（配置は 減らさない・動かさない きまり）。
  配置を 増やした ときは、増えた 分を 目で 確かめてから 控えを 作りなおす：
    node tests/nishio_photodot_match.cjs > /tmp/pins.json して 中身を 確かめ、控えに 足す
- photodots.json と 画像フォルダー、一覧ページ（photodots.html）が 合って いる こと。
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
EDITION = ROOT / "nishio-go"
FIELDS = ("file", "name", "subject", "category", "caption", "license", "artist", "source")


# 2026-12-01 に 見つけた、出典の 項目が 欠けて いる 登録（出典ページで 確かめてから うめる。うめたら ここから 消す）。
# ここに 無い 欠けが 新しく 入ったら 落とす
KNOWN_GAPS = {
    "NagoyaRailwayCompanyType6000_dot.png": ["artist"],
    "本堂と観音堂_dot.png": ["artist"],
    "藤波畷古戦場碑_dot.png": ["artist"],
    "The_owl_IA_owl1936fres_.pdf_dot.png": ["license", "artist", "source"],
    "地図-愛知県西尾市-2006_dot.png": ["license", "artist", "source"],
}


def photos():
    return json.loads((EDITION / "photodots.json").read_text(encoding="utf-8"))


def test_entries_and_images_agree():
    rows = photos()
    files = [row["file"] for row in rows]
    assert len(files) == len(set(files)), "同じ 画像名が 2回 登録されて いる"
    gaps = []
    for row in rows:
        missing = [key for key in FIELDS if not (isinstance(row.get(key), str) and row[key].strip())]
        if missing:
            gaps.append((row["file"], missing))
        elif not row["source"].startswith("https://"):
            gaps.append((row["file"], ["source"]))
    assert {name: keys for name, keys in gaps} == KNOWN_GAPS
    on_disk = {path.name for path in (EDITION / "photodots").iterdir() if path.is_file() and not path.name.startswith(".")}
    assert set(files) == on_disk


def test_gallery_page_matches_json():
    done = subprocess.run([sys.executable, str(ROOT / "tools" / "make-nishio-photodots-html.py"), "--check"],
                          capture_output=True, text=True)
    assert done.returncode == 0, done.stderr or done.stdout


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_placements_are_not_lost_or_moved():
    done = subprocess.run(["node", str(ROOT / "tests" / "nishio_photodot_match.cjs")], capture_output=True, text=True, check=True)
    now = json.loads(done.stdout)
    kept = json.loads((ROOT / "tests" / "nishio_photodot_pins.json").read_text(encoding="utf-8"))
    lost = sorted(name for name in kept if name not in now)
    moved = sorted(name for name in kept if name in now and now[name] != kept[name])
    assert not lost, f"地図から 消えた 写真：{lost[:10]}"
    assert not moved, f"座標が 動いた 写真：{moved[:10]}"
    added = sorted(name for name in now if name not in kept)
    assert not added, f"控えに 無い 配置（目で 確かめてから 控えに 足す）：{added[:10]}"


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_spot_photos_without_district_note_are_placed():
    # 名所（寺津八幡社）の 写真は、名前に 地区（西尾市寺津町）の 記載が ある 物と 無い 物が まざって いても 置く
    done = subprocess.run(["node", str(ROOT / "tests" / "nishio_photodot_match.cjs")], capture_output=True, text=True, check=True)
    now = json.loads(done.stdout)
    shrine = [34.841389, 137.013889]
    for name in ("Terazu_Hachimansha_haiden_ac_1__dot.png", "Terazu_Hachimansha_sessha_ac_2__dot.png", "Teraduhachiman_haiden_dot.png"):
        assert now.get(name) == shrine, name


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_same_name_sites_nearby_are_not_merged():
    # 久麻久神社（八ツ面山）と 久麻久神社（熊味町）は 近くに ある 別の 神社。地区を 書いた 写真と 書いて いない 写真が
    # まざっても、八ツ面山の ほうへ まとめて 置かない
    script = """
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(process.argv[1], 'nishio-go');
const win = { addEventListener() {} };
const doc = { readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelector: () => null };
const ctx = vm.createContext({ window: win, document: doc, fetch: () => new Promise(() => {}), console, setTimeout, requestAnimationFrame() {} });
try { vm.runInContext(fs.readFileSync(path.join(dir, 'photodots.js'), 'utf8'), ctx); } catch (e) { if (!win.nishioPhotoDotsMap) throw e; }
const J = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const list = [{ file: 'a_dot.png', name: '久麻久神社 拝殿（西尾市熊味町）' }, { file: 'b_dot.png', name: '久麻久神社 鳥居' }];
process.stdout.write(JSON.stringify(win.nishioPhotoDotsMap.matchAll(list, J('spots.json'), J('osm-spots.json'), J('landmarks.json'))));
"""
    done = subprocess.run(["node", "-e", script, str(ROOT)], capture_output=True, text=True, check=True)
    assert json.loads(done.stdout) == []


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_distance_sign_is_not_placed_at_the_park():
    # 「愛知こどもの国まで 9km」の 道路標識は、園から はなれた 所の 写真。園の 上には 置かない
    # （2026-12-01 店主の 承認で、これまでの 配置から この 1枚だけ 外した）
    done = subprocess.run(["node", str(ROOT / "tests" / "nishio_photodot_match.cjs")], capture_output=True, text=True, check=True)
    assert "愛知県西尾市_20250215_1325-3_dot.png" not in json.loads(done.stdout)


def _layout(script_body):
    script = """
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[1];
const win = { addEventListener() {} };
const doc = { readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelector: () => null };
const ctx = vm.createContext({ window: win, document: doc, fetch: () => new Promise(() => {}), console, setTimeout, requestAnimationFrame() {}, Date });
try { vm.runInContext(fs.readFileSync(path.join(root, 'nishio-go/photodots.js'), 'utf8'), ctx); } catch (e) { if (!win.nishioPhotoDotsMap) throw e; }
const M = win.nishioPhotoDotsMap;
const J = f => JSON.parse(fs.readFileSync(path.join(root, 'nishio-go', f), 'utf8'));
const pins = M.matchAll(J('photodots.json'), J('spots.json'), J('osm-spots.json'), J('landmarks.json'), J('photodot-places.json'));
""" + script_body
    done = subprocess.run(["node", "-e", script, str(ROOT)], capture_output=True, text=True, check=True)
    return json.loads(done.stdout)


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_map_shows_at_most_four_extra_large_photos_per_place():
    # 1か所に 何十枚も 積むと 道と まわりの 名所を かくす（吉良吉田駅 21枚で 7段）。地図に 出すのは 1か所 4枚（2列×2段）まで。
    # 写真は 特大（マス 8.5個分。店主「一目でわかるドット絵に・大きく」2026-12-02/03で さらに拡大）
    # 照合の 結果（配置の 控え）は 変えない
    got = _layout("""
const key = p => p.lat.toFixed(4) + ',' + p.lng.toFixed(4);
const count = list => { const m = {}; for (const p of list) m[key(p)] = (m[key(p)] || 0) + 1; return m; };
const all = count(pins), shown = count(M.layoutPins(pins, 0));
const lay = M.layoutPins(pins, 0);
process.stdout.write(JSON.stringify({ max: M.STACK_MAX, places: Object.keys(all).length, shownPlaces: Object.keys(shown).length,
  over: Object.keys(all).filter(k => shown[k] !== Math.min(all[k], M.STACK_MAX)).length, biggest: Math.max(...Object.values(all)),
  rows: Math.max(...lay.map(p => -p.dy / 3.2)) + 1, cols: [...new Set(lay.map(p => p.dx))].sort((a, b) => a - b), matched: pins.length }));
""")
    kept = json.loads((ROOT / "tests" / "nishio_photodot_pins.json").read_text(encoding="utf-8"))
    assert got["max"] == 4 and got["over"] == 0 and got["rows"] == 2 and got["cols"] == [-1.5, 1.5]
    source = (EDITION / "photodots.js").read_text(encoding="utf-8")
    assert "const PHOTO_TILES = 8.5;" in source and "T * PHOTO_TILES * kx" in source
    assert got["places"] == got["shownPlaces"], "写真の ある 場所が 地図から 消えた"
    assert got["biggest"] > 4 and got["matched"] == len(kept)


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_crowded_place_rotates_through_every_photo():
    # 5枚 以上 ある 場所は、日ごとに 1枚ずつ ずらして、ぜんぶの 写真に 順番が 回る。同じ 日は 同じ 並び
    got = _layout("""
const key = p => p.lat.toFixed(4) + ',' + p.lng.toFixed(4);
const groups = {}; for (const p of pins) (groups[key(p)] = groups[key(p)] || []).push(p.file);
const [k, files] = Object.entries(groups).sort((a, b) => b[1].length - a[1].length)[0];
const seen = new Set(), days = [];
for (let d = 0; d < files.length; d++) { const s = M.layoutPins(pins, 20000 + d).filter(p => key(p) === k).map(p => p.file); days.push(s.length); s.forEach(f => seen.add(f)); }
const a = M.layoutPins(pins, 20000).map(p => p.file + p.dx + p.dy).join(), b = M.layoutPins(pins, 20000).map(p => p.file + p.dx + p.dy).join();
const c = M.layoutPins(pins, 20001).map(p => p.file + p.dx + p.dy).join();
process.stdout.write(JSON.stringify({ n: files.length, seen: seen.size, perDay: [...new Set(days)], same: a === b, changes: a !== c }));
""")
    assert got["seen"] == got["n"] and got["perDay"] == [4] and got["same"] and got["changes"]


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_alias_named_photos_are_placed_at_their_sites():
    # 山号つき・別名で 書かれた 写真も、その お寺・施設の 座標に 置く（同じ 名所の ほかの 写真と 同じ 座標）
    # 吉良山安泰寺＝安泰寺（幡豆）／海会山願成寺＝願成寺／筒島弁財天・島弁天＝弁財天（佐久島・筒島）／
    # 西尾市立幡豆図書館・幡豆児童館＝幡豆町立図書館（同じ 建物）／佐久島の崇運寺付近＝崇運寺（佐久島）／
    # 諏訪神社の一色大提灯まつり＝三河一色諏訪神社（祭りの 会場）／養寿寺の参道・山門＝養寿寺
    done = subprocess.run(["node", str(ROOT / "tests" / "nishio_photodot_match.cjs")], capture_output=True, text=True, check=True)
    now = json.loads(done.stdout)
    expected = {
        "Antai-ji_Hazu_bell_ac_1__dot.png": [34.792561, 137.129608],
        "Antai-ji_Hazu_bell_ac_3__dot.png": [34.792561, 137.129608],
        # 2026-12-29：もとの 写真の 説明の 住所（巨海町西脇56）で 確かめた 場所。前の 座標は 岡崎市がわの べつの 所だった
        "Ganjo-ji_onigawara_ac_1__dot.png": [34.83667, 137.012863],
        "Nishio_City_Hazu_Library_exterior_ac_3__dot.png": [34.789882, 137.124969],
        "祟運寺付近_愛知県西尾市_佐久島_-_panoramio_dot.png": [34.726694, 137.033722],
        "Sakushima_Tsutsushima_Benzaiten_ac_1__dot.png": [34.714218, 137.047444],
        "Sakushima_Tsutsushima_Benzaiten_ac_2__dot.png": [34.714218, 137.047444],
        "一色大提灯祭り_愛知県西尾市一色町_-_panoramio_1__dot.png": [34.8085, 137.022806],
        "Nishio-Yojuji-3_dot.png": [34.847806, 137.027472],
    }
    for name, coord in expected.items():
        assert now.get(name) == coord, name


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_branch_blocked_photos_are_placed_by_coordinate_list():
    # 同じチェーンの 違う支店の 写真は、支店名を 落とした 名前照合では 同じ 地点に 集まって しまうので 置かない。
    # ただし 座標つきの一覧（photodot-places.json）に その写真の 出典で 確かめた 座標が 明示されて いる 分は、
    # 支店ごとの 座標が 分かって いるので、その 座標に 置く。一覧に 無い 分は これまで どおり 置かない
    script = """
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(process.argv[1], 'nishio-go');
const win = { addEventListener() {} };
const doc = { readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelector: () => null };
const ctx = vm.createContext({ window: win, document: doc, fetch: () => new Promise(() => {}), console, setTimeout, requestAnimationFrame() {} });
try { vm.runInContext(fs.readFileSync(path.join(dir, 'photodots.js'), 'utf8'), ctx); } catch (e) { if (!win.nishioPhotoDotsMap) throw e; }
const spots = { spots: [{ name: 'テスト食堂', lat: 34.86, lng: 137.06 }] };
const empty = { items: [] };
const list = [
  { file: 'branch_a_dot.png', name: 'テスト食堂 一色店（西尾市一色町）' },
  { file: 'branch_b_dot.png', name: 'テスト食堂 西尾本店' },
  { file: 'branch_c_dot.png', name: 'テスト食堂 吉良店（西尾市吉良町）' },
];
const places = { 'branch_a_dot.png': [34.811, 137.029], 'branch_b_dot.png': [34.864, 137.063] };
process.stdout.write(JSON.stringify(win.nishioPhotoDotsMap.matchAll(list, spots, empty, empty, places)));
"""
    done = subprocess.run(["node", "-e", script, str(ROOT)], capture_output=True, text=True, check=True)
    pins = {p["file"]: [p["lat"], p["lng"]] for p in json.loads(done.stdout)}
    assert pins.get("branch_a_dot.png") == [34.811, 137.029]   # 一覧の 座標（支店の 場所）に 置く
    assert pins.get("branch_b_dot.png") == [34.864, 137.063]
    assert "branch_c_dot.png" not in pins   # 一覧に 無い 分は、支店名の 曖昧さで これまで どおり 置かない


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_coordinate_list_places_only_unmatched_photos():
    # 座標つきの一覧（photodot-places.json）で置くのは、名前で決まらなかった写真だけ。
    # 名前で決まった写真は座標の一覧で動かさない。西尾の範囲の外の座標は使わない
    script = """
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(process.argv[1], 'nishio-go');
const win = { addEventListener() {} };
const doc = { readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelector: () => null };
const ctx = vm.createContext({ window: win, document: doc, fetch: () => new Promise(() => {}), console, setTimeout, requestAnimationFrame() {} });
try { vm.runInContext(fs.readFileSync(path.join(dir, 'photodots.js'), 'utf8'), ctx); } catch (e) { if (!win.nishioPhotoDotsMap) throw e; }
const J = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const list = [
  { file: 'coord_only_dot.png', name: '座標だけで置く写真（地名データに無い名前）' },
  { file: 'outside_dot.png', name: '範囲の外の写真' },
  { file: 'named_dot.png', name: '寺津八幡社 拝殿' },
];
const places = { 'coord_only_dot.png': [34.85, 137.05], 'outside_dot.png': [35.2, 137.05], 'named_dot.png': [34.8, 137.1] };
process.stdout.write(JSON.stringify(win.nishioPhotoDotsMap.matchAll(list, J('spots.json'), J('osm-spots.json'), J('landmarks.json'), places)));
"""
    done = subprocess.run(["node", "-e", script, str(ROOT)], capture_output=True, text=True, check=True)
    pins = {p["file"]: [p["lat"], p["lng"]] for p in json.loads(done.stdout)}
    assert pins.get("coord_only_dot.png") == [34.85, 137.05]
    assert "outside_dot.png" not in pins
    assert pins.get("named_dot.png") == [34.841389, 137.013889]   # 名前で決まった座標のまま（座標の一覧の値では動かない）


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_photo_with_unknown_location_is_held_not_placed():
    # 店主 2026-12-06「はい」：「和食さと（所在地は不明。名古屋市西区周辺の可能性あり）」が、同じ 名前の 市外の 店
    # （34.99, 137.16）に 置かれて いた。迷う 配置は 保留（置かない）。登録（カード）は のこす
    done = subprocess.run(["node", str(ROOT / "tests" / "nishio_photodot_match.cjs")], capture_output=True, text=True, check=True)
    now = json.loads(done.stdout)
    rows = json.loads((EDITION / "photodots.json").read_text(encoding="utf-8"))
    # 2026-12-29：もとの 写真の ページで 名古屋市西区と 確かめた 分・岐阜県の「西尾城跡」は、台帳の at が 空（[]）
    unknown = [r["file"] for r in rows if "所在地は不明" in r["name"] or r.get("at") == []]
    assert "Nishi_20200802-10_dot.png" in unknown, "登録は のこす"
    assert not [f for f in unknown if f in now], "所在地が 不明の 写真は 置かない"
