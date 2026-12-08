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
