"""公開中トップへ SEO 直しを足す道具と、本番アップロード一覧。"""
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APPLY = ROOT / "tools" / "apply-ricepia-jp-home-seo.py"
LIST = ROOT / "tools" / "list-ricepia-jp-upload.py"


def test_apply_home_seo_adds_faq_alt_and_unified_jsonld(tmp_path):
    src = tmp_path / "index.html"
    src.write_text(
        """<!doctype html><html><head>
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LocalBusiness", "@id": "https://ricepia.jp/#business", "name": "近藤米穀店", "priceRange": "¥¥", "department": [{"@type": "LocalBusiness", "@id": "https://ricepia.jp/drivethru/#business", "name": "らいすぴあ・秀幸"}]}</script>
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "支払い方法は何が使えますか？", "acceptedAnswer": {"@type": "Answer", "text": "現金"}}]}</script>
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "WebPage", "@id": "https://ricepia.jp/#webpage", "dateModified": "2026-10-13"}</script>
</head><body>
<img src="images/hitotsubu-yumeshizuku-b60c89674e.jpg" alt="" width="52" height="52" loading="lazy">
<details class="faq-item"><summary class="faq-summary"><span>支払い方法は何が使えますか？</span></summary></details>
<p>公開中だけの本文</p>
</body></html>
""",
        encoding="utf-8",
    )
    first = subprocess.run([sys.executable, str(APPLY), str(src)], capture_output=True, text=True)
    assert first.returncode == 0, first.stderr
    html = src.read_text(encoding="utf-8")
    assert "公開中だけの本文" in html
    assert 'alt="夢しずくの一粒"' in html
    assert "無料駐車場はありますか？" in html
    assert "5kg〜30kgまで買えますか？" in html
    assert '"name": "近藤米穀店 らいすぴあ（本店）"' in html
    assert '"name": "らいすぴあ秀幸（永吉店）"' in html
    assert '"priceRange": "¥"' in html
    assert '"priceRange": "¥¥"' not in html
    assert '"dateModified": "2026-12-24"' in html
    second = subprocess.run([sys.executable, str(APPLY), str(src)], capture_output=True, text=True)
    assert second.returncode == 0, second.stderr
    assert src.read_text(encoding="utf-8") == html


def test_upload_list_includes_public_pages_and_skips_homepage_sources():
    out = subprocess.check_output([sys.executable, str(LIST)], cwd=ROOT, text=True)
    files = set(out.splitlines())
    assert "llms.txt" in files
    assert "sitemap.xml" in files
    assert "drivethru/index.html" in files
    assert "map/index.html" in files
    assert "about.html" in files
    assert "column/kome-doko-de-kau.html" in files
    assert "index.html" not in files
    assert "current.html" not in files
    assert "deploy.txt" not in files
