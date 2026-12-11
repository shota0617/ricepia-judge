"""ricepia.jp の「らいすぴあのゲーム」の 欄に、岡崎・安城・碧南の カードを 入れる 道具（tools/build-ricepia-jp.py）。

- にしおさんぽGO の カードの すぐ 下に 3枚 入る。ほかの 所は 1文字も 変えない。何度 動かしても 同じ
- 前の 大きな お知らせ欄（にしおさんぽGO・トラクター）は 入れない（2026-11-29 に 紹介から 外した）
- 欄の 形が ちがう ページでは、何も 書かずに 止まる
"""
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TOOL = ROOT / "tools" / "build-ricepia-jp.py"
PAGE = """<html><body>
<h1>らいすぴあ</h1>
<!-- games-compact:start ゲームの紹介 -->
<section id="games" class="section rp-games">
  <div class="rp-games__inner section-inner">
    <article class="rp-games__card">
      <img src="games_nishio_play.webp" alt="にしおさんぽGOのプレイ画面">
      <div class="rp-games__body"><h3 class="rp-games__name">にしおさんぽGO</h3>
        <a class="rp-games__play" href="https://go.ricepia.jp/?utm_source=ricepia.jp&amp;utm_medium=referral&amp;utm_campaign=homepage">あそぶ</a></div>
    </article>
  </div>
</section>
<!-- games-compact:end -->
<!-- ▼ 動画コーナー（ここから） -->
<p>つづき</p>
</body></html>
"""


def build(tmp_path, page):
    src, out = tmp_path / "in.html", tmp_path / "out.html"
    src.write_text(page, encoding="utf-8", newline="")
    done = subprocess.run([sys.executable, str(TOOL), str(src), str(out)], capture_output=True, text=True)
    return done, (out.read_text(encoding="utf-8") if out.exists() else None)


def test_city_cards_go_right_under_the_nishio_card(tmp_path):
    done, html = build(tmp_path, PAGE)
    assert done.returncode == 0, done.stderr
    cards = (ROOT / "ricepia-jp" / "games-city.html").read_text(encoding="utf-8").strip("\n")
    assert cards + "\n  </div>\n</section>\n<!-- games-compact:end -->" in html
    assert html.count('class="rp-games__card"') == 4
    assert html.index('alt="にしおさんぽGO" width="272"') < html.index('alt="おかざきさんぽGO"') < html.index('alt="あんじょうさんぽGO"') < html.index('alt="へきなんさんぽGO"') < html.index("games-compact:end")
    assert "nishio-go:start" not in html and "tractor:start" not in html
    # 欄の 外は 1文字も 変えない
    head, tail = PAGE.split("<!-- games-compact:start")[0], PAGE.split("<!-- games-compact:end -->")[1]
    assert html.startswith(head) and html.endswith(tail)
    again, html2 = build(tmp_path, html)
    assert again.returncode == 0 and html2 == html, "2回めで 中身が 変わる"


def test_each_card_has_its_title_logo_and_main_color(tmp_path):
    # 2026-12-01 店主「西尾散歩もタイトルロゴを。それぞれメインカラーを」「メインカラーはっきりつける」
    done, html = build(tmp_path, PAGE)
    assert done.returncode == 0, done.stderr
    for logo in ("nishio-go/logo.svg", "okazaki-go/logo-title.svg", "anjo-go/logo-title.svg", "hekinan-go/logo-title.svg"):
        assert html.count(f'src="https://go.ricepia.jp/{logo}"') == 1
    assert '<h3 class="rp-games__name">にしおさんぽGO</h3>' not in html
    # カードの 右がわ（名前・説明・あそぶ）を 各版の メインカラーで ぬる。4色は べつの 色
    colors = ("#2f5d3a", "#5a4083", "#e6ad2e", "#1d5f8f")
    for color in colors:
        assert html.count(f'<div class="rp-games__body" style="background:{color}">') == 1
        assert html.count(f'border:2px solid {color}') == 1
    assert len(set(colors)) == 4
    # にしおさんぽGO の カードは、絵と 行き先を 変えない
    # 店主 2026-12-08「西尾版の絵も変更して」で 書きかえた：絵は go.ricepia.jp の カードGET の 画面（前は games_nishio_play.webp）
    assert html.count('<img src="games_nishio_play.webp"') == 0
    assert html.count('<img src="https://go.ricepia.jp/nishio-go/shots/play.webp"') == 1
    assert html.count('href="https://go.ricepia.jp/?utm_source=ricepia.jp&amp;utm_medium=referral&amp;utm_campaign=homepage"') == 1


def test_cards_link_to_the_three_editions():
    cards = (ROOT / "ricepia-jp" / "games-city.html").read_text(encoding="utf-8")
    for city in ("okazaki", "anjo", "hekinan"):
        assert f'href="https://go.ricepia.jp/{city}-go.html?utm_source=ricepia.jp&amp;utm_medium=referral&amp;utm_campaign=homepage"' in cards
        assert f'src="https://go.ricepia.jp/{city}-go/shots/play.webp"' in cards
        assert (ROOT / f"{city}-go" / "shots" / "play.webp").is_file()
        assert f'src="https://go.ricepia.jp/{city}-go/logo-title.svg"' in cards and (ROOT / f"{city}-go" / "logo-title.svg").is_file()
        assert (ROOT / f"{city}-go.html").is_file()


def test_stops_when_the_games_section_is_different(tmp_path):
    for page in (PAGE.replace("games-compact", "games-wide"),
                 PAGE.replace("</article>\n  </div>", "</article>\n    <article class=\"rp-games__card\"><h3>べつの ゲーム</h3></article>\n  </div>")):
        done, html = build(tmp_path, page)
        assert done.returncode != 0 and html is None
        (tmp_path / "out.html").unlink(missing_ok=True)
