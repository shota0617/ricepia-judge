"""にしおさんぽGO の ご当地カード（ダムカード様式・店主指示 2026-12-03／対象拡大 2026-12-04）。

- 登録された写真ドット（photodots.json の全件）ぜんぶが カードになる（配置は 減らさない・動かさない）
- 地図に配置された分は これまで通り 収集できる。まだ配置されていない分は 座標を持たず、
  アルバムに 未収集として載るだけ（配置されたら そのまま収集の対象になる）
- カードには テーマ（城・抹茶・海・寺社・駅・店・食・まち）が ある
- 変身（カードを あつめると 米粒の姿が 変わる仕組み）は 店主指示 2026-12-04 で 削除。米粒は いつも そのまま
- ふりがなは 読みが確かな 名所だけに 付く
"""
import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
EDITION = ROOT / "nishio-go"


@pytest.fixture(scope="module")
def result():
    if shutil.which("node") is None:
        pytest.skip("node が 無い")
    done = subprocess.run(["node", str(ROOT / "tests" / "nishio_gotouchi_cards.cjs")],
                          capture_output=True, text=True, timeout=180)
    assert done.returncode == 0, done.stderr
    return json.loads(done.stdout)


def test_every_registered_photo_becomes_a_card(result):
    assert result["cards"] == result["list"], "登録された写真ドット ぜんぶが カードになる"
    assert sorted(result["files"]) == sorted(result["listFiles"]), "カードの 顔ぶれが 登録の 一覧と 同じ"
    assert result["nos"] == list(range(1, result["cards"] + 1)), "番号は No.001 から 連番"


def test_placed_cards_match_the_placement_record(result):
    kept = json.loads((ROOT / "tests" / "nishio_photodot_pins.json").read_text(encoding="utf-8"))
    assert result["placed"] == result["pins"] == len(kept), "配置された分は これまで通り ぜんぶ カードに 残る"
    assert sorted(result["placedFiles"]) == sorted(kept), "配置ぶんの 顔ぶれが 配置の 控えと 同じ"


def test_unplaced_cards_are_listed_without_a_position(result):
    assert result["unplaced"] == result["list"] - result["pins"], "未配置ぶんも カードに 載る"
    assert result["unplaced"] > 0, "未配置の カードが ある前提の テスト"
    assert result["unplacedNoPos"] == result["unplaced"], "未配置の カードは 座標を持たない（地図で 収集できない）"
    s = result["unplacedSample"]
    assert s is not None and s["lat"] is None and s["placed"] is False
    assert s["theme"] in result["themeKeys"] and s["disp"], "未配置でも テーマと 表示名は 付く"


def test_themes_cover_every_card(result):
    assert result["themeKeys"] == ["castle", "matcha", "sea", "jinja", "station", "shop", "food", "machi"]
    assert set(result["themes"]) <= set(result["themeKeys"])
    assert sum(result["themes"].values()) == result["cards"]


def test_no_transformation(result):
    # 2026-12-08：店主「ご当地カードを ゲットすると 米粒が 変身する」「基本的な 形は 変えないが 追加して 変身を 加える」で、変身は 別の 形（かぶりもの を 上に 重ねる。
    # tests/test_rice_henshin.py）で 入れ直した。ここは 12-04 に 消した 古い 仕組み（drawMotif・着せ替えボタン）が もどって いない ことを 見る（中身は 変えて いない）
    # 店主指示 2026-12-04「変身は削除」: カードを あつめても 米粒の 姿は 変わらない（追加パーツの 仕組み自体が 無い）
    assert result["hasTransform"] is False, "変身（追加パーツ）の 仕組みが 残っている"
    src = (EDITION / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "drawMotif" not in src and "gd-wear" not in src, "変身の 描き方と 着せ替えボタンが 残っている"


def test_castle_card_is_dam_card_style(result):
    c = result["castle"]
    assert c is not None, "西尾城本丸丑寅櫓の カードが ある"
    assert c["theme"] == "castle"
    assert c["disp"] == "西尾城"
    assert c["furi"] == "にしおじょう", "読みが確かな 名所には ふりがな"
    back = dict(c["back"])
    assert back["名　所"].startswith("西尾城本丸丑寅櫓")
    assert back["テーマ"] == "城"
    assert back["所在地"].startswith("愛知県西尾市")


def test_module_is_an_addon_and_never_redraws_the_rice():
    src = (EDITION / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "drawRiceBall(" not in src, "米粒そのものの 描画には 触らない"
    assert "nsg_gotouchi" in src, "収集は この端末に 記録する"
    html = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    assert 'id="cardsOpen"' in html and 'id="cardsName"' in html, "せっていから アルバムを 開ける"
    lazy = re.search(r"var files = \[(.*?)\];", html, re.S)
    assert lazy and '"gotouchi-cards"' in lazy.group(1), "遅れて 読む 追加モジュールに 入っている"
    assert lazy.group(1).index('"photodots"') < lazy.group(1).index('"gotouchi-cards"'), "写真ドットの 照合（matchAll）を 使うので 後で 読む"
    assert (EDITION / "gotouchi-qr.png").is_file(), "裏面の QR の 絵が ある"


# ---- アルバム（店主指示 2026-12-05「ドット絵カードを アルバムにして ゲットした カードを 収集できる ように」） ----

def test_album_shows_collected_cards_first_newest_on_top(result):
    a = result["album"]
    assert a is not None, "アルバムの 見せ方（albumView）が 無い"
    assert a["some"]["tab"] == "got", "1枚でも あつめて いたら、開いた とき は あつめた カード"
    assert a["some"]["gotN"] == 4 and a["some"]["files"] == a["pick"][::-1], "あつめた カード だけ・新しく あつめた 順"
    assert a["some"]["rest"] == 0
    assert a["dup"] == 1, "同じ カードを 2回 数えない・登録に 無い 名前は 数えない"


def test_album_with_nothing_collected_still_opens_on_the_full_list(result):
    a = result["album"]
    n = a["none"]
    assert n["tab"] == "all" and n["gotN"] == 0 and n["total"] == result["cards"]
    assert n["shown"] == a["page"] and n["rest"] == result["cards"] - a["page"], "2千枚を 1度に ならべない"


def test_album_full_list_keeps_every_card_and_its_number(result):
    a = result["album"]
    assert a["all"]["items"] == result["cards"], "ぜんぶ の 表から カードは 減らない"
    assert a["all"]["firstNos"] == [1, 2, 3, 4, 5], "番号順"
    assert a["more"]["shown"] == a["page"] * 2 and a["more"]["rest"] == result["cards"] - a["page"] * 2, "「もっと 見る」で つづきが 出る"
    assert a["untouched"] is True, "見せ方を 変えても カードの 番号は 変わらない"


def test_album_theme_filter_and_counts(result):
    a = result["album"]
    assert a["themed"]["files"] == a["themed"]["want"] and a["themed"]["files"], "テーマで しぼる"
    assert a["lone"]["items"] == 0 and a["lone"]["gotN"] == 4, "まだ 0枚の テーマは から（数は そのまま）"
    assert sum(t["total"] for t in a["themes"]) == result["cards"]
    assert sum(t["got"] for t in a["themes"]) == 4
    assert [t["key"] for t in a["themes"]] == [k for k in result["themeKeys"] if result["themes"].get(k)]
    bad = a["bad"]
    assert bad["tab"] == "all" and bad["theme"] == "" and bad["total"] == 0 and bad["shown"] == [], "こわれた 入力でも 止まらない"


def test_album_markup_has_tabs_themes_and_no_blocking_extras():
    src = (EDITION / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert 'data-tab="got"' in src and 'data-tab="all"' in src and "gd-themes" in src and "gd-more" in src
    assert "aria-pressed" in src and "gd-empty" in src
    assert "あつめた ${v.gotN} / ${v.total}枚" in src, "あつめた 数は これまでどおり 出す"
    assert "ランキング" not in src and "順位" not in src.replace("競争・順位も無い", ""), "競争・順位は 入れない"


def test_long_names_are_not_cut_in_the_middle_of_a_word(result):
    """店主 2026-12-05「字が切れている」: 14字を こえる 名前は 区切り（・／）で 切る。切る 前の 名前も のこす。"""
    n = result["names"]
    assert n["hasShort"] and n["max"] <= 14 and n["empty"] == 0
    assert n["samples"] == ["現在の国森町二丁目", "三河湾リゾートリンクスの花柄", "西尾城", "桜町・鶴城小学校と東側の街区", "名鉄西尾線新安城駅", "あいうえおかきくけこさしすせ", ""]
    assert n["shortest"] >= 2, "短く しすぎない"
    assert len(n["hardCut"]) <= 40, f"字の とちゅうで 切れた 名前が 多い：{n['hardCut'][:5]}"
    assert n["hardCutWithBreak"] == 0, "区切りが あるのに 字の とちゅうで 切った カードが ある"
    assert n["fullKept"] is True, "切る 前の 名前（full）を アルバムの 表の 下で 見せる"
    assert n["long"] == n["atBreak"] + len(n["hardCut"])
    src = (EDITION / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "esc(c2.full || c2.disp)" in src
    assert "text-overflow:ellipsis" not in src, "表の 中の 名前を「…」で 切らない"


# ----- きょうの 3枚（店主指示 2026-12-05「今日の三枚作る」「毎日 少し でも 遊んで 欲しい」） -----

def test_today_picks_three_nearest_uncollected_cards_of_different_places(result):
    t = result["today"]
    assert t, "todayPick / todayView が 無い"
    assert t["n"] == 3 and len(t["pick"]) == 3 and len(set(t["pick"])) == 3
    assert t["dists"] == sorted(t["dists"]), "近い 順に えらぶ"
    assert all(d >= t["min"] for d in t["dists"]), "えらんだ とたんに あつまる 近さの カードは えらばない"
    assert len(set(t["names"])) == 3, "同じ 名所の 写真は 1枚に 数える"
    assert t["apart"] >= t["gap"], "すぐ となりの カードは いっしょに あつまる ので、3枚は はなれた 所から えらぶ"
    assert t["nearestOther"] >= t["dists"][-1], "えらばれなかった 名所の カードが、えらんだ 3枚 より 近い"
    assert t["again"] == t["pick"], "同じ 場所・同じ 記録 なら 同じ 3枚"
    assert set(t["pick"]) <= set(result["placedFiles"]), "地図に 置かれて いない カードは えらばない"


def test_today_skips_collected_cards_and_survives_missing_input(result):
    t = result["today"]
    assert t["pick"][0] not in t["pick2"] and len(t["pick2"]) == 3
    assert t["noFrom"] == [] and t["noCards"] == [] and t["unplacedOnly"] == [] and t["allGot"] == []
    assert t["untouched"], "カードの 一覧を 書きかえない"


def test_today_view_counts_and_points_the_way(result):
    t = result["today"]
    assert t["v0"] == {"n": 3, "gotN": 0, "done": False, "where": t["v0"]["where"], "names": t["v0"]["names"]}
    assert all(re.fullmatch(r"(北|南|東|西|北東|北西|南東|南西)へ やく \d+0m", w) for w in t["v0"]["where"]), t["v0"]["where"]
    assert all(t["v0"]["names"])
    assert t["v1"]["gotN"] == 1 and t["v1"]["got"] == [False, True, False] and t["v1"]["done"] is False
    assert t["v1"]["where"][1] == "", "あつめた カードに 道案内は 出さない"
    assert t["v3"] == {"gotN": 3, "done": True}
    assert t["dirs"] == ["東", "南東", "南", "南西", "西", "北西", "北", "北東", ""]


def test_today_view_is_empty_on_another_day_or_broken_record(result):
    t = result["today"]
    empty = {"items": [], "n": 0, "gotN": 0, "done": False}
    assert t["stale"] == empty, "日が 変わったら えらび直す"
    assert t["bad"] == empty and t["none"] == empty
    assert t["unknown"]["n"] == 1 and t["unknown"]["items"][0]["where"] == ""


def test_today_is_quiet_and_does_not_block_play():
    src = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert 'class="gd-today" hidden' in src and "gotouchi_today" in src
    assert "today: t.files" not in src
    # 知らせは 浮き文字 だけ（alert・confirm・音・タイマーを 足さない）
    assert not re.search(r"\b(alert|confirm|prompt)\(", src)
    # 音：店主 2026-12-07「とった時の音もついか」で、カードを 取った ときの 音 だけ 足した（前は「音を 足さない」。決めごとが 変わった ので 書きかえた）。
    # 音の 設定が オフ・画面が かくれて いる ときは 鳴らさない。くり返しの タイマーは 足さない
    # 店主 2026-12-08「変身をインパクトあるものに」で 変身の 音が 増えた（2 → 4）。どちらも 🔇（muted()）と かくれた 画面では 鳴らさない
    assert src.count("AudioContext") == 4 and "if (muted() || document.hidden) return;" in src.split("function getSound")[1][:200]
    assert "if (muted() || document.hidden) return;" in src.split("function henshinSound")[1][:200]
    assert "LS.getItem('nsg_bgm') === 'false'" in src and "LS.getItem(ED.id + '-go:bgm') === '0'" in src
    assert "setInterval" not in src
    # 保存が こわれて いても 止まらない：today は 形を 確かめてから 使う
    assert "typeof t.day === 'number' && Array.isArray(t.files)" in src


# ----- 取った カードを その場で 見せる（店主 2026-12-05「ご当地カードを 集めたく なる 工夫」→「はい」） -----

def test_collected_card_is_shown_for_two_seconds_then_gone(result):
    sh = result["show"]
    assert sh, "showAt が 無い"
    assert sh["ms"] >= 2000, "読む 時間は 2秒 以上"
    assert sh["max"] == 3
    a = sh["at"]
    assert a[0]["alpha"] == 0 and 0 < a[1]["alpha"] < 1 and a[2]["alpha"] == 1 and a[3]["alpha"] == 1 and a[4]["alpha"] == 1
    assert 0 < a[6]["alpha"] < a[5]["alpha"] < 1, "おわりは うすく なって 消える"
    assert a[7] is None and a[8] is None and a[9] is None
    assert a[0]["scale"] < a[1]["scale"] < a[2]["scale"] == 1 and a[3]["scale"] == 1
    assert a[0]["rise"] == 0 and a[3]["rise"] == 0.5


def test_reduced_motion_keeps_the_time_and_only_fades(result):
    c = result["show"]["calm"]
    assert all(x["scale"] == 1 and x["rise"] == 0 for x in c[:6]), "大きさ・位置は 動かさない"
    assert c[3]["alpha"] == 1 and c[5] is not None and c[6] is None, "出て いる 長さは ふつう と 同じ"
    assert [x["alpha"] for x in c[:6]] == [x["alpha"] for x in [result["show"]["at"][i] for i in (0, 1, 2, 3, 5, 6)]]


def test_shown_card_never_blocks_play():
    src = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "drawShows(P, T, kx, ky, r)" in src and "shows.push({ c, t0: at })" in src
    assert "pointer-events:none" in src.split("cv.id = 'gotouchiCardsMap'")[1][:400], "重ね描きは さわれない"
    body = src.split("function drawShows")[1].split("function collect")[0]
    assert "fillText" not in body and "addEventListener" not in body and "createElement" not in body, "字・押す 所・窓を 足さない"


# ----- 名所カードを 分ける（店主 2026-12-06「名所カードを分けて」） -----

def test_meisho_cards_are_named_places_and_never_aerial_photos(result):
    m = result["meisho"]
    assert m, "名所カードの しるし（meisho）が 無い"
    assert 300 <= m["n"] < result["cards"] / 2, m["n"]
    assert 50 <= m["places"] <= 250, m["places"]
    assert m["aerial"] >= 600 and m["aerialOk"] and m["aerialMeisho"] == 0, "上空写真は 名所カードに 入れない"
    assert m["noPlace"] == 0 and m["castle"] is True
    assert m["nosSame"] and result["cards"] == result["list"], "カードは 減らさない・番号も 変えない"


def test_album_has_a_meisho_tab_and_counts_places(result):
    v = result["meisho"]["view"]
    assert v["tab"] == "meisho" and v["items"] == v["meishoN"] == result["meisho"]["n"] and v["allMeisho"]
    assert v["nos"] == sorted(v["nos"]), "番号順"
    assert v["meishoGot"] == 2 and v["gotN"] == 3 and v["placeN"] == result["meisho"]["places"]
    assert 1 <= v["placeGot"] <= 2
    assert result["meisho"]["plainTab"] == "got", "開いた ときの 段は これまでどおり"
    assert v["themeSum"] == v["meishoN"] and v["themeGot"] == 2, "名所の 段 では 分類の 数も 名所カード だけ"
    assert v["plainThemeSum"] == result["cards"], "ほかの 段の 分類の 数は これまでどおり ぜんぶ"
    assert result["meisho"]["noMeisho"] == "all", "名所が 無ければ 名所の 段は 出さない"


def test_today_prefers_meisho_cards_nearby(result):
    m = result["meisho"]
    assert len(m["pickP"]) == 3 and all(m["pickPMeisho"]), "西尾城の そば では 3枚 とも 名所カード"
    assert all(d <= m["far"] for d in m["pickPDist"]) and m["pickPDist"] == sorted(m["pickPDist"])
    assert m["same"], "名所が 無い 所 では これまでどおり 近い 順"
    assert m["tinySame"], "名所が 遠い ときは 近い カードを えらぶ"


def test_meisho_markup_and_measurement():
    src = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert 'data-tab="meisho"' in src and "prefer: c => c.major" in src   # 2026-12-07 店主「メジャーな 写真 のみ」：名所カード → メジャーな 場所の カード
    assert "meisho: hits.filter(([, c]) => c.meisho).length" in src, "取った カードが 名所か を 数える（どの カードが きくか を 数字で 見る）"


def test_get_event_carries_the_place_name(result):
    # 店主 2026-12-06「どの カードが 効果的か わからない」：取った 場所の 名前を 数える
    p = result["place"]
    assert p, "placeOfHits が 無い"
    assert p["meisho"] == p["meishoWant"] and p["meisho"], "名所カードが あれば 名所の 名前"
    assert p["non"] == p["nonWant"] and p["non"], "名所で なければ 名前の もと"
    assert p["empty"] == "" and p["bad"] == "" and p["long"] <= 40
    src = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "place: placeOfHits(hits.map(([, c]) => c))" in src


def test_today_done_sheet_shows_three_cards_and_a_line_button(result):
    # 店主 2026-12-06「主婦とか 女の人も やる ように」→「きょうの おさんぽ おわり」の 札（提案に「はい」）
    d = result["done"]
    assert d, "todayDoneView が 無い"
    v = d["v"]
    assert v["title"] == "🎉 きょうの おさんぽ おわり" and "また あした" in v["sub"]
    assert v["files"] == ["a_dot.png", "b_dot.png", "c_dot.png"] and len(v["names"]) == 3
    assert d["host"] == "https://social-plugins.line.me/lineit/share"
    assert d["url"] == "https://go.ricepia.jp/nishio-go.html"
    assert "西尾城" in d["text"] and "西尾駅 & 広場" in d["text"] and "3枚" in d["text"]
    assert d["notDone"] is None and d["none"] is None and d["empty"] is None, "そろう 前・空では 出さない"
    assert d["delay"] >= d["showMs"], "取った カードの 絵が 消えて から 出す"
    assert d["ms"] >= 20000, "読む 時間を 縮めない"
    for w in ("割引", "クーポン", "特典", "円"):
        assert w not in v["title"] + v["sub"] + d["text"], "お店の 特典は 付けない"


def test_today_done_sheet_never_stops_the_rice_and_shows_once_a_day():
    src = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    i = src.index("function doneShow()")
    body = src[i:src.index("window.nishioGotouchiCards.doneShow")]
    assert "role=" not in body and "'role'" not in body, "窓（dialog）に しない：お米は 動かせる"
    assert "tm.pause" not in body and "hold(" not in body
    assert "if (tv && tv.done && today && !today.shown) { today.shown = true; saveState(); setTimeout(doneShow, DONE_DELAY); }" in src
    assert "shown: !!t.shown" in src, "開き直しても その日は もう 出さない"
    assert 'target="_blank" rel="noopener"' in body


def test_card_photo_credit_is_shown_and_safe(result):
    # 店主 2026-12-07「写真の 著作権関係を チェックして」「セキュリティにも 気を つけて」
    k = result["credit"]
    assert k, "creditOf が 無い"
    assert k["sa"]["ok"] and "CC BY-SA 4.0" in k["sa"]["text"] and k["sa"]["sa"] is True and k["sa"]["href"].startswith("https://")
    assert k["cc0"]["ok"] and k["cc0"]["sa"] is False
    assert "国土地理院" in k["gsi"]["text"]
    assert k["needShown"] is True, "CC BY 系は 作者（または もとの ページ）と ライセンスを 出す"
    assert k["noLic"] == 2 and k["okN"] >= 2470 and k["linkN"] >= 2470
    assert all("もとの ページに 記載" in t for t in k["noArtist"]), k["noArtist"]
    # 台帳の 文字が 悪くても：リンクに しない・制御文字を 落とす（< > は 出す 側で esc）
    assert k["evil"]["href"] == "" and "\u0000" not in k["evil"]["text"] and "\n" not in k["evil"]["text"]
    assert k["none"]["ok"] is False and k["nolic"]["ok"] is False and k["nolic"]["text"] == "", "ライセンスが 無い 写真は 出す 文が 無い"
    assert k["src"] == ["https://commons.wikimedia.org/wiki/File:a.jpg"] + [""] * 10, k["src"]
    src = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    i = src.index("function creditHTML(c)")
    body = src[i:src.index("function cardBackHTML(c)")]
    assert "${esc(k.text)}" in body and 'href="${esc(k.href)}"' in body and 'rel="noopener noreferrer"' in body
    assert "${k.text}" not in body and "${c." not in body, "台帳の 文字を esc なしで 入れない"
    assert "${has ? creditHTML(c) : ''}" in src, "あつめた カード（絵が 見える とき）に 出す"


def test_photodot_credits_page_lists_every_licensed_photo():
    import json, subprocess, sys
    items = json.loads((ROOT / "nishio-go" / "photodots.json").read_text(encoding="utf-8"))
    page = (ROOT / "nishio-go" / "photodot-credits.html").read_text(encoding="utf-8")
    licensed = [it for it in items if it.get("license")]
    assert page.count("<li>") == len(licensed), "ライセンスの ある 写真は ぜんぶ 載せる"
    assert subprocess.run([sys.executable, str(ROOT / "tools" / "make-photodot-credits.py"), "--check"], capture_output=True).returncode == 0, "台帳を 変えたら ページも 作りなおす"
    assert "<script" not in page.lower() and "javascript:" not in page.lower() and not __import__("re").search(r"<[^>]*\son\w+\s*=", page), "動く ものを 入れない"
    hrefs = set(__import__("re").findall(r'href="([^"]+)"', page))
    assert all(h.startswith("https://") or h == "../nishio-go.html" for h in hrefs)
    html = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    assert 'href="nishio-go/photodot-credits.html"' in html, "せっていの 出典から 行ける"


def test_today_picks_only_major_places(result):
    # 店主 2026-12-07「メジャーな 写真 のみ に 絞った 方が いい」「お寺は 有名な 建物 で ない 限り 除外」「メジャーな 場所で 決めて」
    m = result["major"]
    assert m, "isMajor が 無い"
    # 250：店主 2026-12-07「名前と 合って いない 写真 が ないか 確認して」で、絵から 場所が 分からない 91枚を 外した（387 → 296。docs/gotouchi-face.md）。前は 300
    assert 250 <= m["n"] <= 600 and m["aerial"] == 0 and m["noLic"] == 0, "空から 見た 写真・ライセンスの 無い 写真は 入れない"
    assert m["temples"] and all(any(k in t for k in ["華蔵寺", "金蓮寺", "実相寺", "紅樹院", "妙善寺", "常福寺", "伊文神社", "三ヶ根観音", "幡頭神社"]) for t in m["temples"]), m["temples"]
    assert m["jokenji"] is False and m["castle"] is True
    assert m["train"] >= 20, "名鉄の 電車は メジャー"
    assert m["is"] == [False, True, False, False, True, False, True, False]
    for key in ("station", "town"):
        assert len(m[key]) == 3 and all(p["major"] and not p["aerial"] for p in m[key]), f"{key}：3枚 とも メジャーな 場所"
        assert all(p["d"] <= m["farK"] for p in m[key])
    assert len(m["yonezu"]) == 3 and not any(p["aerial"] for p in m["yonezu"]), "メジャーな 場所が 遠い 所 でも 3枚 そろう・空から 見た 写真は えらばない"
    assert m["yonezu"][0]["major"] and all(p["d"] <= m["farK"] for p in m["yonezu"] if p["major"]), "メジャーな 場所（2km 以内）を 先に"
    src = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "{ prefer: c => c.major, far: TODAY_MAJOR_FAR, avoid: c => c.aerial }" in src
