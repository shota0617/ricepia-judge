"""ricepia.jp の SEO / AIO 改善（A1・A2・A5・S2・S3・S5）。

事実だけを載せ、deploy.txt は空のままにする。
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "ricepia-jp"
LD_RE = re.compile(r'<script type="application/ld\+json">(.*?)</script>', re.S)
MAIN_ID = "https://ricepia.jp/#business"
HIDE_ID = "https://ricepia.jp/drivethru/#business"
MAIN_NAME = "近藤米穀店 らいすぴあ（本店）"
HIDE_NAME = "らいすぴあ秀幸（永吉店）"
STORE_TYPES = {"LocalBusiness", "Store", "Organization", "GroceryStore"}
FORBIDDEN = (
    "購入券",
    "次回割引券",
    "レシート申請",
    "星の数を頼む",
    "コスパ米＝愛知100%",
    "コスパ米=愛知100%",
)


def read(rel):
    return (SITE / rel).read_text(encoding="utf-8")


def jsonld_blocks(html):
    blocks = []
    for raw in LD_RE.findall(html):
        blocks.append(json.loads(raw))
    return blocks


def walk(node, visit):
    if isinstance(node, dict):
        visit(node)
        for value in node.values():
            walk(value, visit)
    elif isinstance(node, list):
        for value in node:
            walk(value, visit)


def test_llms_txt_has_store_facts_and_visit_links():
    text = read("llms.txt")
    for needle in (
        "白米はすべて無洗米",
        "5kg〜30kg対応",
        "無料駐車場あり",
        "車から降りずに買える",
        "https://ricepia.jp/drivethru/",
        "https://ricepia.jp/map/",
        "0563-54-4001",
        "1892",
    ):
        assert needle in text, needle
    for bad in FORBIDDEN:
        assert bad not in text


def test_homepage_grain_alts_and_decorative_empty_alts():
    html = read("index.html")
    assert 'src="images/hitotsubu-1.jpg" width="52" height="52" loading="lazy" alt="コシヒカリを含む3粒の白米"' in html
    assert 'alt="夢しずくの一粒"' in html
    assert 'alt="西尾にこまるの一粒"' in html
    assert 'alt="あきたこまちの一粒（精米2回目）"' in html
    assert 'alt="あきたこまちの一粒（精米3回目）"' in html
    assert 'qr-official.line.me/gs/M_wxh6702b_GW.png" alt=""' in html
    assert 'hitotsubu-1.jpg" width="52" height="52" loading="lazy" alt=""' not in html
    assert 'hitotsubu-yumeshizuku-b60c89674e.jpg" alt=""' not in html
    assert 'hitotsubu-nikomaru-1.jpg" width="52" height="52" loading="lazy" alt=""' not in html
    assert 'hitotsubu-akitakomachi-2-adebad6dfb.jpg" width="52" height="52" loading="lazy" alt=""' not in html
    assert 'hitotsubu-akitakomachi-3-4777e75849.jpg" width="52" height="52" loading="lazy" alt=""' not in html


def test_visit_links_on_column_area_about():
    column = read("column/kome-doko-de-kau.html")
    nishio = read("area/nishio.html")
    about = read("about.html")
    for html in (column, nishio, about):
        assert "/drivethru/" in html
        assert "/map/" in html
        assert "lin.ee" in html or "line.me" in html
        for bad in FORBIDDEN:
            assert bad not in html


def faq_pair(html):
    visible_park = "無料駐車場はありますか？" in html
    visible_kg = "5kg〜30kgまで買えますか？" in html
    ld_names = []
    ld_answers = []
    for data in jsonld_blocks(html):
        if isinstance(data, dict) and data.get("@type") == "FAQPage":
            for item in data["mainEntity"]:
                ld_names.append(item["name"])
                ld_answers.append(item["acceptedAnswer"]["text"])
    return visible_park, visible_kg, ld_names, ld_answers


def test_faq_parking_and_weight_on_home_and_drivethru():
    for rel in ("index.html", "current.html", "drivethru/index.html"):
        html = read(rel)
        visible_park, visible_kg, names, answers = faq_pair(html)
        assert visible_park, rel
        assert visible_kg, rel
        assert "無料駐車場はありますか？" in names, rel
        assert "5kg〜30kgまで買えますか？" in names, rel
        joined = " ".join(answers)
        assert "無料駐車場" in joined, rel
        assert "5kg〜30kg" in joined, rel
        assert "積み込み" in joined, rel


def test_jsonld_store_names_and_price_range():
    leftovers = []
    prices = set()
    for path in SITE.rglob("*.html"):
        html = path.read_text(encoding="utf-8")
        for data in jsonld_blocks(html):
            def visit(node):
                types = node.get("@type")
                type_set = set(types if isinstance(types, list) else ([types] if types else []))
                node_id = node.get("@id")
                name = node.get("name")
                if "priceRange" in node:
                    prices.add(node["priceRange"])
                    if node["priceRange"] != "¥":
                        leftovers.append((str(path.relative_to(SITE)), "price", node["priceRange"]))
                if node_id == MAIN_ID and name and name != MAIN_NAME:
                    leftovers.append((str(path.relative_to(SITE)), "main", name))
                if node_id == HIDE_ID and name and name != HIDE_NAME:
                    leftovers.append((str(path.relative_to(SITE)), "hide", name))
                if type_set & STORE_TYPES and name in {
                    "らいすぴあ・秀幸",
                    "らいすぴあ秀幸",
                    "らいすぴあ 永吉店",
                    "近藤米穀店",
                    "近藤米穀店 らいすぴあ",
                }:
                    leftovers.append((str(path.relative_to(SITE)), "variant", name))
            walk(data, visit)
    assert leftovers == []
    assert prices == {"¥"}


def test_sitemap_lastmod_for_edited_pages():
    xml = read("sitemap.xml")
    for url in (
        "https://ricepia.jp/",
        "https://ricepia.jp/about.html",
        "https://ricepia.jp/area/nishio.html",
        "https://ricepia.jp/column/kome-doko-de-kau.html",
        "https://ricepia.jp/drivethru/",
        "https://ricepia.jp/map/",
    ):
        match = re.search(rf"<loc>{re.escape(url)}</loc><lastmod>([^<]+)</lastmod>", xml)
        assert match, url
        assert match.group(1) == "2026-12-24", (url, match.group(1))
    pdf = re.search(r"<loc>https://ricepia.jp/kakaku.pdf</loc><lastmod>([^<]+)</lastmod>", xml)
    assert pdf and pdf.group(1) == "2026-11-30"


def test_deploy_txt_stays_empty():
    text = (SITE / "deploy.txt").read_text(encoding="utf-8")
    assert text.strip() == ""


def test_new_checks_fail_on_main_sources():
    """直す前の main では、今回足した確認が落ちる。"""
    import subprocess

    old_llms = subprocess.run(
        ["git", "show", "origin/main:ricepia-jp/llms.txt"],
        cwd=ROOT,
        capture_output=True,
        text=True,
    )
    # main に llms.txt が無い、または不足事実が無い
    if old_llms.returncode == 0:
        assert "https://ricepia.jp/drivethru/" not in old_llms.stdout
    old_index = subprocess.check_output(
        ["git", "show", "origin/main:ricepia-jp/index.html"],
        cwd=ROOT,
        text=True,
    )
    assert 'hitotsubu-yumeshizuku-b60c89674e.jpg" alt=""' in old_index
    assert "無料駐車場はありますか？" not in old_index
    old_dt = subprocess.check_output(
        ["git", "show", "origin/main:ricepia-jp/drivethru/index.html"],
        cwd=ROOT,
        text=True,
    )
    assert '"name": "らいすぴあ・秀幸"' in old_dt
    assert '"priceRange": "¥¥"' in old_dt
