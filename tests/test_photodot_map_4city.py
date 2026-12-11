"""写真ドット（カード）の 配置マップ：西尾・岡崎・安城・碧南の 4つ（店主 2026-12-08「カード配置マップを更新。西尾、岡崎、安城、碧南」）。"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = (ROOT / "nishio-go/photodots-map.js").read_text()
HTML = (ROOT / "nishio-go/photodots-map.html").read_text()


def test_four_cities_are_listed_and_unknown_city_falls_back():
    for city in ("nishio", "okazaki", "anjo", "hekinan"):
        assert f'<a href="?city={city}" id="{city}">' in HTML
    assert "Object.prototype.hasOwnProperty.call(CITIES, asked) ? asked : 'nishio'" in JS
    region = (ROOT / "nishio-go/region.js").read_text()
    for rid in ("nishio-city", "okazaki", "anjo", "hekinan"):
        assert f"['{rid}'," in JS and f'"id":"{rid}"' in region


def test_editions_use_the_game_matcher_without_partial_match():
    assert '<script src="edition-photodots.js"></script>' in HTML
    assert "window.nsgEditionPhotoDots.matchPhotos(photos, spots, inCity, 0, { citySuffix, places, all: true })" in JS
    assert "okazakiPins" not in JS


def test_thumbnails_cover_every_photo_in_each_city():
    for city in ("nishio", "okazaki", "anjo", "hekinan"):
        d = ROOT / f"{city}-go"
        atlas = json.loads((d / "photodots-map-thumbnails.json").read_text())
        files = [p["file"] for p in json.loads((d / "photodots.json").read_text())]
        assert atlas["files"] == files, city
        assert (d / "photodots-map.webp").stat().st_size > 1000
    for city in ("anjo", "hekinan", "okazaki"):
        assert f'../nishio-go/photodots-map.html?city={city}">写真ドット配置マップを開く' in (ROOT / f"{city}-go/photodots.html").read_text()


def test_map_shows_gotouchi_card_shape():
    """店主 2026-12-08「リッチカードの形式にすべて修正」：右の 絵も 地図の 印も ご当地カードの 形。字は textContent で 入れる（HTML に しない）。"""
    assert '<div id="card" class="gc-card" hidden>' in HTML and '<div class="gc-photo"><img id="photo" alt="">' in HTML
    order = [HTML.index(f'<script src="{n}"></script>') for n in ("photodots-map-city.js", "edition-photodots.js", "gotouchi-cards.js", "photodots-map.js")]
    assert order == sorted(order), "版を 知らせて から カードの 部品を 読む"
    assert "G.buildCards(photos, pins, spots)" in JS
    for k in ("el('cname').textContent", "el('furi').textContent", "el('code').textContent", "el('num').textContent"):
        assert k in JS
    assert "innerHTML" not in JS
    assert "iconSize:[size,tall]" in JS
    city = (ROOT / "nishio-go/photodots-map-city.js").read_text()
    assert "asked === 'okazaki' || asked === 'anjo' || asked === 'hekinan'" in city


def test_premium_pictures_show_on_the_map():
    """店主 2026-12-08「プレミアムの絵もマップに出して」：ゲームと 同じ カードに 同じ 絵。読めない ときは ドット絵に もどす。"""
    import re
    cards = (ROOT / "nishio-go/gotouchi-cards.js").read_text()
    block = cards[cards.index("const PREMIUM = {"):cards.index("};", cards.index("const PREMIUM = {"))]   # 西尾の 表 だけ（まちの 版の 表は tests/test_edition_cards.py）
    files = re.findall(r"'([^']+)': 1", block)
    assert files
    for f in files:
        name = re.sub(r"[^A-Za-z0-9]+", "_", re.sub(r"\.[^.]+$", "", f)) + ".jpg"
        assert (ROOT / "nishio-go/premium" / name).exists(), name
    assert "G.premiumOf(p)" in JS and "directory + 'premium/' + p.file.replace(/\\.[^.]+$/, '').replace(/[^A-Za-z0-9]+/g, '_') + '.jpg'" in JS
    assert "el('photo').onerror = null; el('photo').src = photoURL(photo);" in JS
    assert '<span class="gc-prem-tag" id="premTag" hidden>PREMIUM</span>' in HTML


def test_got_cards_album_reads_the_save_only():
    """店主 2026-12-08「獲得したカードの一覧のアルバムも実装」：この 端末の 記録を 読む だけ。こわれて いても 止まらない。字は textContent。"""
    assert '<section id="album" aria-label="ゲットした カード">' in HTML and 'id="albumGrid"' in HTML
    assert "window.localStorage.getItem(city === 'nishio' ? 'nsg_gotouchi' : city + '-go:nsg_gotouchi')" in JS
    assert "setItem" not in JS and "innerHTML" not in JS
    assert "catch (error) { got = []; }" in JS
    assert "まだ カードは ありません。" in JS
