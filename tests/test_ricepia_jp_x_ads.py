"""ricepia.jp の X広告タグ（ピクセル rnh8t）と、価格表・LINE クリック計測。

- <head> がある公開HTMLには基本タグが1回だけ入る
- クリック計測は twq('event', ..., {}) だけを送り、個人情報は渡さない
- お知らせ欄の部品（<head> なし）には入れない
- deploy.txt は空のまま（この変更だけでは本番へ上げない）
"""
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "ricepia-jp"
SNIPPET = SITE / "x-ads-snippet.html"
INJECT = ROOT / "tools" / "inject-ricepia-x-ads.py"
START = "<!-- X conversion tracking base code -->"
PRICE = "twq('event', 'tw-rnh8t-rodez', {})"
LINE = "twq('event', 'tw-rnh8t-rodf0', {})"

# 2026-12-24 に https://ricepia.jp/sitemap.xml と追加の公開HTMLで確認したページ
PUBLIC_PAGES = [
    "index.html",
    "shomai/index.html",
    "pt/index.html",
    "vn/index.html",
    "id/index.html",
    "area/index.html",
    "area/nishio.html",
    "area/hekinan.html",
    "area/anjo.html",
    "area/takahama.html",
    "area/okazaki.html",
    "area/kariya.html",
    "area/chiryu.html",
    "area/kota.html",
    "pt/area/nishio.html",
    "pt/area/hekinan.html",
    "pt/area/takahama.html",
    "pt/area/chiryu.html",
    "pt/area/anjo.html",
    "vn/area/nishio.html",
    "vn/area/hekinan.html",
    "vn/area/takahama.html",
    "vn/area/chiryu.html",
    "vn/area/anjo.html",
    "id/area/nishio.html",
    "id/area/hekinan.html",
    "id/area/takahama.html",
    "id/area/chiryu.html",
    "id/area/anjo.html",
    "column/index.html",
    "column/shinmai-itsu-2026.html",
    "column/aichi-koshihikari.html",
    "column/musenmai-oishii.html",
    "column/kome-30kg-hokan.html",
    "column/kome-doko-de-kau.html",
    "column/shinmai-mizukagen.html",
    "column/genmai-bukazuki.html",
    "column/kome-mushi-taisaku.html",
    "column/kome-kilo-nedan.html",
    "column/drive-thru-komeya.html",
    "column/okome-gift.html",
    "column/kome-kau-hindo.html",
    "gyomu/index.html",
    "seimai/index.html",
    "pt/seimai/index.html",
    "vn/seimai/index.html",
    "id/seimai/index.html",
    "drivethru/index.html",
    "pt/drivethru/index.html",
    "vn/drivethru/index.html",
    "id/drivethru/index.html",
    "about.html",
    "yukiwakamaru.html",
    "map/index.html",
    "pt/map/index.html",
    "vn/map/index.html",
    "id/map/index.html",
    "kakaku/index.html",
    "404.html",
]

FRAGMENTS = [
    "game-section.html",
    "tractor-section.html",
    "games-city.html",
    "games-nishio.html",
    "flyer-section.html",
    "products-section.html",
]


def read(rel):
    return (SITE / rel).read_text(encoding="utf-8")


def test_snippet_has_official_base_code_and_empty_event_objects():
    text = SNIPPET.read_text(encoding="utf-8")
    assert "twq('config','rnh8t')" in text
    assert "https://static.ads-twitter.com/uwt.js" in text
    assert PRICE in text and LINE in text
    assert "email" not in text.lower()
    assert "phone_number" not in text
    assert "twq('event'" in text
    # 個人情報らしいキーをイベントに載せていない
    for key in ("email_address", "phone_number", "first_name", "last_name"):
        assert key not in text


def test_every_public_html_has_the_pixel_once_in_head():
    missing = []
    for rel in PUBLIC_PAGES:
        path = SITE / rel
        assert path.is_file(), rel
        html = path.read_text(encoding="utf-8")
        head_end = html.lower().rfind("</head>")
        assert head_end > 0, rel
        if html.count(START) != 1:
            missing.append((rel, "count", html.count(START)))
            continue
        if html.find(START) > head_end:
            missing.append((rel, "not-in-head"))
        if "twq('config','rnh8t')" not in html or PRICE not in html or LINE not in html:
            missing.append((rel, "event"))
        if "cloudflareinsights.com" in html:
            missing.append((rel, "cf-beacon"))
    assert missing == []


def test_fragments_without_head_are_not_tagged():
    for rel in FRAGMENTS:
        html = read(rel)
        assert "</head>" not in html.lower()
        assert START not in html


def test_deploy_txt_is_not_armed():
    text = (SITE / "deploy.txt").read_text(encoding="utf-8")
    assert "deploy" not in text.splitlines()


def test_injector_is_idempotent(tmp_path):
    src = tmp_path / "page.html"
    src.write_text("<html><head><title>t</title></head><body></body></html>", encoding="utf-8")
    first = subprocess.run([sys.executable, str(INJECT), str(src)], capture_output=True, text=True)
    assert first.returncode == 0, first.stderr
    html1 = src.read_text(encoding="utf-8")
    second = subprocess.run([sys.executable, str(INJECT), str(src)], capture_output=True, text=True)
    assert second.returncode == 0, second.stderr
    html2 = src.read_text(encoding="utf-8")
    assert html1 == html2
    assert html1.count(START) == 1
    assert PRICE in html1 and LINE in html1


def test_injector_on_main_homepage_would_add_the_pixel():
    old = subprocess.run(
        ["git", "show", "origin/main:ricepia-jp/index.html"],
        cwd=ROOT,
        capture_output=True,
        text=True,
    )
    assert old.returncode == 0, old.stderr
    assert START not in old.stdout
    assert "twq('config','rnh8t')" not in old.stdout
