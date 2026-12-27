"""3市版（碧南・岡崎・安城）の 土台：ホーム画面に 追加・検索むけの 情報・キャッシュ・iPhone の 傾きの 説明。

2026-12-11 の 実プレイ検証（#018・#020・#025・#044・#053）より。
"""
import json
import re
import struct
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = ["anjo", "hekinan", "okazaki"]


def _html(c):
    return (ROOT / f"{c}-go.html").read_text(encoding="utf-8")


@pytest.mark.parametrize("c", CITIES + ["gamagori", "takahama", "kota"])
def test_city_page_has_canonical_site_name_and_structured_data(c):
    s = _html(c)
    assert f'<link rel="canonical" href="https://go.ricepia.jp/{c}-go.html"/>' in s
    assert '<meta property="og:site_name" content="らいすぴあ（近藤米穀店）"/>' in s
    m = re.search(r'<script type="application/ld\+json">\n(.*?)\n</script>', s, re.S)
    ld = json.loads(m.group(1))
    assert "VideoGame" in ld["@type"]
    assert ld["url"] == f"https://go.ricepia.jp/{c}-go.html"
    assert ld["image"] == f"https://go.ricepia.jp/{c}-go/ogp.png" and (ROOT / f"{c}-go/ogp.png").is_file()
    title = re.search(r"<title>([^<｜]+)", s).group(1)
    assert ld["name"] == title
    assert ld["offers"]["price"] == "0"


@pytest.mark.parametrize("c", CITIES + ["gamagori", "takahama", "kota"])
def test_city_page_can_be_added_to_home_screen(c):
    s = _html(c)
    assert f'<link rel="manifest" href="{c}-go.webmanifest"/>' in s
    assert f'<link rel="apple-touch-icon" href="{c}-go/icon-192.png"/>' in s
    assert re.search(r'<meta name="apple-mobile-web-app-title" content="[^"]{1,12}"/>', s)
    assert s.count('name="theme-color"') == 1
    man = json.loads((ROOT / f"{c}-go.webmanifest").read_text(encoding="utf-8"))
    assert man["start_url"].startswith(f"/{c}-go.html") and man["start_url"].startswith(man["scope"])
    assert man["display"] == "standalone"
    sizes = set()
    for icon in man["icons"]:
        data = (ROOT / icon["src"].lstrip("/")).read_bytes()
        assert data[:8] == b"\x89PNG\r\n\x1a\n"
        w, h = struct.unpack(">II", data[16:24])
        assert f"{w}x{h}" == icon["sizes"]
        sizes.add(w)
    assert sizes == {192, 512}


def test_go_sitemap_lists_each_page_once_and_is_served_on_go_host():
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    locs = [n.text for n in ET.fromstring((ROOT / "sitemap-go.xml").read_text()).findall("s:url/s:loc", ns)]
    assert len(locs) == len(set(locs))
    assert "https://go.ricepia.jp/nishio-go.html" in locs
    conf = json.loads((ROOT / "vercel.json").read_text())
    # 店主 2026-12-27「西尾の 2D と 3D だけ 公開」：ほかの まちは 案内に 出さず、開いたら 西尾へ 送る
    for c in CITIES + ["gamagori", "takahama", "kota"]:
        assert f"https://go.ricepia.jp/{c}-go.html" not in locs
        assert any(re.fullmatch(r["source"], f"/{c}-go.html") and r["destination"].endswith("/nishio-go.html") for r in conf["redirects"] if ":" not in r["source"])
    # 置いて ある ファイルが 書きかえ（rewrites）より 先に 出るので、案内（redirects）で 送る
    assert not [r for r in conf.get("rewrites", []) if r["source"] == "/sitemap.xml"]
    rw = [r for r in conf["redirects"] if r["source"] == "/sitemap.xml"]
    assert len(rw) == 1 and rw[0]["destination"] == "/sitemap-go.xml"
    assert rw[0]["has"] == [{"type": "host", "value": "go.ricepia.jp"}]


def _cache_for(path):
    conf = json.loads((ROOT / "vercel.json").read_text())
    out = None
    for h in conf["headers"]:
        if re.fullmatch(h["source"], path):
            for kv in h["headers"]:
                if kv["key"] == "Cache-Control":
                    out = kv["value"]
    return out


@pytest.mark.parametrize("c", CITIES)
def test_city_files_are_cached(c):
    # 写真の ドット絵は 名前が 同じ まま 差しかわる ことが ある（取り下げ など）ので、長くは 持たせない
    pic = next((ROOT / f"{c}-go/photodots").iterdir()).name
    assert _cache_for(f"/{c}-go/photodots/{pic}") is None
    assert "max-age=86400" in _cache_for(f"/{c}-go/shots/play.webp")
    for name in ["game.js", "edition.js", "logo.svg", "ogp.png", "photodots-map.webp"]:
        assert (ROOT / f"{c}-go/{name}").is_file()
        assert _cache_for(f"/{c}-go/{name}") == "public, max-age=300"
    # ページ そのものと 名所の 一覧は すぐ 新しく なる まま
    assert _cache_for(f"/{c}-go.html") is None
    assert _cache_for(f"/{c}-go/spots.json") is None


HOWTO = r"""
const fs = require('fs'), vm = require('vm');
const mk = tag => ({ tag, children: [], className: '', text: '', href: '',
  get textContent() { return this.text + this.children.map(c => c.textContent).join(''); },
  set textContent(v) { this.text = v; this.children = []; },
  appendChild(c) { this.children.push(c); return c; },
  insertBefore(c, ref) { const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, c); return c; },
  querySelector(sel) { const want = sel.replace(/^[.#]/, '');
    const walk = n => { for (const k of n.children) { if (k.className === want || k.id === want || k.tag === want || (want === '[id]' && k.id)) return k; const r = walk(k); if (r) return r; } return null; };
    return walk(this); } });
function run(needsPermission, lines, touch, tiltLine) {
  const list = mk('ol'); list.className = 'howto-list';
  for (const [id, t] of lines) { const li = mk('li'), sp = mk('span'); if (id) sp.id = id; sp.textContent = t; li.appendChild(sp); list.appendChild(li); }
  const ok = mk('button'); ok.id = 'howtoOk';
  const box = mk('div'); box.className = 'howto-box'; box.children.push(list, ok);
  const doc = { createElement: mk, querySelector: sel => sel === '#howto .howto-box' ? box : null };
  const ctx = { window: {}, document: doc, navigator: touch === false ? { maxTouchPoints: 0, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15' } : touch === 'android' ? { maxTouchPoints: 5, userAgent: 'Mozilla/5.0 (Linux; Android 15; Pixel 9) Chrome/158.0 Mobile Safari/537.36' } : touch === 'ipad' ? { maxTouchPoints: 5, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15' } : { maxTouchPoints: 5, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari/604.1' } };
  if (needsPermission !== null) ctx.DeviceOrientationEvent = needsPermission ? { requestPermission() {} } : {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'), ctx);
  const W = ctx.window.nsgEditionWalk;
  W.howtoExtras(doc, 'anjo', 'カードの 行', 'ほかの まち', tiltLine);
  return { lines: list.children.map(li => [li.className, li.textContent]), tilt: W.TILT_LINE };
}
const html = c => [...fs.readFileSync(c + '-go.html', 'utf8').split('<ol class="howto-list">')[1].split('</ol>')[0].matchAll(/<li><span(?: id="([^"]*)")?>([^<]*)<\/span><\/li>/g)].map(m => [m[1] || '', m[2]]);
const out = {};
for (const c of ['anjo', 'hekinan', 'okazaki']) out[c] = { src: html(c), iphone: run(true, html(c)), android: run(false, html(c)), none: run(null, html(c)) };
out.bare = run(true, [['', 'いち']]);
out.mac = run(true, [['', 'キーボードなら 矢印キー']], false);
out.own = run(true, [['', 'キーボードなら 矢印キー']], true, 'じぶんの 文');
out.chrome = run(true, [['', 'キーボードなら 矢印キー']], 'android');
out.ipad = run(true, [['', 'キーボードなら 矢印キー']], 'ipad');
console.log(JSON.stringify(out));
"""


def test_howto_tells_iphone_players_how_to_allow_tilt():
    out = json.loads(subprocess.run(["node", "-e", HOWTO], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    for c in CITIES:
        o = out[c]
        tilt = o["iphone"]["tilt"]
        # 許可は 最初の タップで 聞く。📱 を 押せ とは 書かない（ことわった あとは 📱 では 聞かない）
        assert "許可" in tilt and "はじめの タップ" in tilt and "📱" not in tilt and len(tilt) <= 40
        assert ["howto-tilt", tilt] in o["iphone"]["lines"]
        # iPhone では キーボードの 行と 入れかえる（行の 数は ほかの 端末と 同じ：小さい 画面で はみ出さない）。
        # ページ側が あとで 書きかえる 行（id つき・岡崎）は 入れかえずに 足す
        managed = any(i for i, t in o["src"] if "キーボード" in t)
        assert any("キーボード" in t for _, t in o["src"])
        assert managed == (c == "okazaki")
        assert any("キーボード" in t for _, t in o["iphone"]["lines"]) == managed
        assert len(o["android"]["lines"]) == len(o["src"]) + 1
        assert len(o["iphone"]["lines"]) == len(o["android"]["lines"]) + (1 if managed else 0)
        # 許可の いらない 端末では 出さない
        for kind in ("android", "none"):
            assert [l for l in o[kind]["lines"] if l[0] == "howto-tilt"] == []
            assert any("キーボード" in t for _, t in o[kind]["lines"])
            assert ["", "カードの 行"] in o[kind]["lines"]
    # タッチの 無い 端末（Mac）では キーボードの 行を のこす
    assert out["mac"]["lines"][0] == ["", "キーボードなら 矢印キー"] and len(out["mac"]["lines"]) == 2
    # 新しい Chrome にも requestPermission が ある：Android には 出さない。iPad（Mac と 名のる・タッチ あり）には 出す
    assert out["chrome"]["lines"][0] == ["", "キーボードなら 矢印キー"] and len(out["chrome"]["lines"]) == 2
    assert out["ipad"]["lines"][0][0] == "howto-tilt"
    # 市ごとの 文を わたせる
    assert out["own"]["lines"][0] == ["howto-tilt", "じぶんの 文"]
    # キーボードの 行が 無い ページでは 足す
    assert out["bare"]["lines"][-1] == ["howto-tilt", out["bare"]["tilt"]]


def test_nishio_shop_button_opens_in_new_tab():
    s = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    shop = s.split('<a class="home-btn"', 1)[1].split(">", 1)[0]
    assert 'href="https://ricepia.jp/?' in shop
    assert 'target="_blank"' in shop and 'rel="noopener"' in shop


@pytest.mark.parametrize("c", ["anjo", "hekinan"])
def test_dialect_cities_pass_their_own_tilt_line(c):
    g = (ROOT / f"{c}-go/game.js").read_text(encoding="utf-8")
    call = g.split("WALK.howtoExtras(document,", 1)[1].split(");", 1)[0]
    assert "「許可」を えらびん" in call and "📱" not in call


def test_tilt_line_matches_engine_first_tap_ask():
    px = (ROOT / "nishio-go/pixel.js").read_text(encoding="utf-8")
    # 文の 根っこ：許可は 画面の 最初の 本当の クリックで 聞く
    assert "function tiltFirstTouch" in px and "isTrusted" in px.split("function tiltFirstTouch", 1)[1][:900]
