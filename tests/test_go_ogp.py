"""go.ricepia.jp の さんぽGO に、共有用の OGP と Twitter Card が あるか。

トップ（ホスト go.ricepia.jp の /）は vercel.json が nishio-go.html へ 転送する。
画像は 各市の 公開パス（*-go/ogp.png・1200×630）を 絶対 URL で 指す。
"""
import json
import re
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

PAGES = [
    {
        "file": "nishio-go.html",
        "url": "https://go.ricepia.jp/nishio-go.html",
        "image": "https://go.ricepia.jp/nishio-go/ogp.png",
        "image_file": "nishio-go/ogp.png",
        "title": "にしおさんぽGO - 傾けるとお米がころころ、西尾の地図の迷路",
        "description": "スマホを傾けると、お米がころころ。西尾の地図ぜんぶが、本物の道でできた迷路に。ゴールは西尾の名所。西尾のお米屋さんがつくった、無料・登録なしのゲーム。スマホのブラウザですぐ遊べます。",
    },
    {
        "file": "anjo-go.html",
        "url": "https://go.ricepia.jp/anjo-go.html",
        "image": "https://go.ricepia.jp/anjo-go/ogp.png",
        "image_file": "anjo-go/ogp.png",
        "title": "あんじょうさんぽGO",
        "description": "安城駅のそばから、米つぶをころがして安城市の名所へ。",
    },
    {
        "file": "hekinan-go.html",
        "url": "https://go.ricepia.jp/hekinan-go.html",
        "image": "https://go.ricepia.jp/hekinan-go/ogp.png",
        "image_file": "hekinan-go/ogp.png",
        "title": "へきなんさんぽGO",
        "description": "碧南駅のそばから、米つぶをころがして碧南市の名所へ。",
    },
    {
        "file": "okazaki-go.html",
        "url": "https://go.ricepia.jp/okazaki-go.html",
        "image": "https://go.ricepia.jp/okazaki-go/ogp.png",
        "image_file": "okazaki-go/ogp.png",
        "title": "おかざきさんぽGO",
        "description": "岡崎城のそばから、お米をころがして岡崎市の名所へ。",
    },
]


def meta(html, attr, key, file):
    found = re.findall(
        rf'<meta\s+{attr}="{re.escape(key)}"\s+content="([^"]*)"\s*/?>',
        html,
    )
    assert len(found) == 1, f"{file}: {key} が {len(found)} こ"
    return found[0]


def png_size(path):
    data = path.read_bytes()
    assert data[:8] == b"\x89PNG\r\n\x1a\n", path.name
    width, height = struct.unpack(">II", data[16:24])
    return width, height


def test_home_on_go_ricepia_redirects_to_nishio():
    # トップの HTML は 無い。go.ricepia.jp/ は nishio-go.html を 出す（転送）
    vercel = json.loads((ROOT / "vercel.json").read_text(encoding="utf-8"))
    hits = [
        rule for rule in vercel["redirects"]
        if rule.get("source") == "/"
        and any(cond.get("type") == "host" and cond.get("value") == "go.ricepia.jp" for cond in rule.get("has", []))
    ]
    assert hits == [{"source": "/", "has": [{"type": "host", "value": "go.ricepia.jp"}], "destination": "/nishio-go.html", "permanent": False}]


def test_each_city_page_has_og_and_twitter_card():
    for page in PAGES:
        html = (ROOT / page["file"]).read_text(encoding="utf-8")
        file = page["file"]
        assert meta(html, "property", "og:type", file) == "website"
        assert meta(html, "property", "og:title", file) == page["title"]
        assert meta(html, "property", "og:description", file) == page["description"]
        assert meta(html, "property", "og:url", file) == page["url"]
        assert meta(html, "property", "og:image", file) == page["image"]
        assert meta(html, "property", "og:image:width", file) == "1200"
        assert meta(html, "property", "og:image:height", file) == "630"
        assert meta(html, "name", "twitter:card", file) == "summary_large_image"
        assert meta(html, "name", "twitter:title", file) == page["title"]
        assert meta(html, "name", "twitter:description", file) == page["description"]
        assert meta(html, "name", "twitter:image", file) == page["image"]
        assert page["image"].startswith("https://go.ricepia.jp/"), page["file"]
        assert png_size(ROOT / page["image_file"]) == (1200, 630), page["image_file"]
