"""2026-12-11 の 通し遊びで 出た「まちがった 中身」の 直し：
・お寺（〜院）や「東海道」が「海」に 分かれて いた（岡崎に 海 0/23）
・写真の 元の ファイル名（英語）が カードの「まめちしき」「ひとこと」に 出て いた
・「西尾の おまつり」に まわりの まちの 行事が まざり、過ぎた 年の ただし書き（2025年度）が 残って いた"""
import json
import re
import subprocess
from pathlib import Path

from test_edition_cards import STUB, ADDON, node_run

ROOT = Path(__file__).resolve().parents[1]
GAME = (ROOT / "nishio-go" / "game.js").read_text(encoding="utf-8")


def cards_run(expr, ed="undefined"):
    code = (STUB % ed) + ADDON + "\nconst G = window.nishioGotouchiCards;\nconsole.log(JSON.stringify(%s));" % expr
    return json.loads(node_run(code).stdout)


def test_temples_and_tokaido_are_not_sea():
    r = cards_run("['龍海院（岡崎市）', '東海道の岡崎を描いた版画', '宝珠院（西尾市）', '西尾市民病院', '碧南海浜水族館', '一色漁港', '東海道の港'].map(n => G.themeOf(n, ''))")
    assert r == ["jinja", "machi", "jinja", "machi", "sea", "sea", "sea"], r


def test_okazaki_has_no_sea_cards():
    photos = json.loads((ROOT / "okazaki-go" / "photodots.json").read_text(encoding="utf-8"))
    names = sorted({p["name"] for p in photos})
    r = cards_run("%s.filter(n => G.themeOf(n, '') === 'sea')" % json.dumps(names, ensure_ascii=False), "{ id: 'okazaki' }")
    assert r == [], r


def test_file_names_are_not_card_text():
    photos = [
        {"file": "a_dot.png", "name": "岡崎城", "subject": "Keep tower of Okazaki Castle.jpg", "caption": "Okazaki Castle 01.JPG", "category": "その他"},
        {"file": "b_dot.png", "name": "安城駅", "subject": "駅の券売所（窓口と券売機）", "caption": "駅の切符うりば。", "category": "その他"},
    ]
    r = cards_run("G.buildCards(%s, [], []).sort((a, b) => (a.file < b.file ? -1 : 1)).map(c => [c.subject, c.caption, G.cardBackFields(c).find(x => x[0] === 'ひとこと')[1]])" % json.dumps(photos, ensure_ascii=False), "{ id: 'okazaki' }")
    assert r[0] == ["", "", ""], r
    assert r[1] == ["駅の券売所（窓口と券売機）", "駅の切符うりば。", "駅の切符うりば。"], r


def game_fn(src):
    i = GAME.index("const evWhenText = ")
    j = GAME.index("function evWhen(e, d = new Date()) {", i)
    return GAME[i:j] + src


def node(js):
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


def test_past_year_notes_are_dropped():
    r = node(game_fn("""
const d = new Date(2026, 11, 11);
console.log(JSON.stringify([
  evWhenText('11月下旬〜1月中旬（2025年度は11月21日〜1月12日）', d), evWhenText('7月下旬（2025年は7月26日）', d),
  evWhenText('8月はじめの土曜日（2026年は8月1日）', d), evWhenText('3月上旬から（貝の育ちぐあいで変わります）', d), evWhenText('8月はじめの土曜日（2026年は8月1日）', new Date(2027, 0, 5)),
]));"""))
    assert r == ["11月下旬〜1月中旬", "7月下旬", "8月はじめの土曜日（2026年は8月1日）", "3月上旬から（貝の育ちぐあいで変わります）", "8月はじめの土曜日"], r


def test_nearby_town_events_come_after_nishio_with_the_town_name():
    r = node(game_fn("""
const ev = [{ e: { id: 'a', area: 'okazaki' } }, { e: { id: 'b' } }, { e: { id: 'c', area: 'anjo' } }, { e: { id: 'd' } }];
console.log(JSON.stringify([evListOrder(ev).map(x => x.e.id), ev.map(x => evCity(x.e)), evCity({ area: 'nowhere' })]));"""))
    assert r == [["b", "d", "a", "c"], ["岡崎", "", "安城", ""], ""], r
    areas = set(re.findall(r'"area": "([a-z]+)"', (ROOT / "nishio-go" / "events.js").read_text(encoding="utf-8")))
    city = node(game_fn("console.log(JSON.stringify(Object.keys(EV_CITY)));"))
    assert areas <= set(city), areas - set(city)      # events.js の まちは ぜんぶ 名前が 出る
    assert "const ev = evListOrder(upcomingEvents());" in GAME and "まわりの まちの 行事" in GAME
