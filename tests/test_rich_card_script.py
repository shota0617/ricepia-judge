"""リッチカードの 台本の ことば（運営者 2026-12-08「このリッチカードを作成するスクリプト言語を一から作成」）。"""
import importlib.util
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('make_rich_cards', ROOT / 'tools' / 'make-rich-cards.py')
M = importlib.util.module_from_spec(spec)
spec.loader.exec_module(M)

GOOD = """
まち 碧南   # メモ
カード Kokonoe_Mirin_Head_Office_dot.png
  写真 Kokonoe_Mirin_Head_Office.JPG
  切る 左 200 上 0 幅 960
"""


def test_parses_a_card():
    c = M.parse(GOOD)[0]
    assert (c['city'], c['card'], c['photo'], c['left'], c['top'], c['width']) == ('hekinan', 'Kokonoe_Mirin_Head_Office_dot.png', 'Kokonoe_Mirin_Head_Office.JPG', 200, 0, 960)
    assert c['color'] == 1.08 and c['contrast'] == 1.04
    assert M.out_name(c['card']) == 'Kokonoe_Mirin_Head_Office_dot.jpg'
    assert M.out_name('Hekinan-Rinkai-park-004_dot.png') == 'Hekinan_Rinkai_park_004_dot.jpg'


@pytest.mark.parametrize('bad', [
    'カード a_dot.png',                                             # まち が 先
    'まち 東京',                                                    # 知らない まち
    'まち 碧南\nカード ../x.png',                                   # ファイル名 では ない
    'まち 碧南\nカード a_dot.png\n  写真 https://example.com/a.jpg',  # URL は 書けない
    'まち 碧南\nカード a_dot.png\n  写真 a.jpg\n  切る 左 900 上 0 幅 960',   # 幅を はみ出す
    'まち 碧南\nカード a_dot.png\n  写真 a.jpg',                     # 切る が 無い
    'まち 碧南\nカード a_dot.png\n  写真 a.jpg\n  切る 左 0 上 0 幅 900\n  走る rm',   # 知らない ことば
    'まち 碧南\nカード a_dot.png\nカード a_dot.png',                 # 同じ カード
])
def test_rejects_bad_scripts(bad):
    with pytest.raises(M.ScriptError):
        M.parse(bad)


def test_photo_must_be_the_cards_own_source():
    M.validate(M.parse(GOOD))
    with pytest.raises(M.ScriptError):   # 別の カードの 写真は 使えない
        M.validate(M.parse(GOOD.replace('写真 Kokonoe_Mirin_Head_Office.JPG', '写真 Kokonoe1.jpg')))
    with pytest.raises(M.ScriptError):   # 登録に 無い カード
        M.validate(M.parse(GOOD.replace('Kokonoe_Mirin_Head_Office_dot.png', 'Nothing_dot.png')))


def test_only_fetches_from_wikimedia_over_https():
    for url in ('http://commons.wikimedia.org/x', 'https://example.com/x', 'https://commons.wikimedia.org.evil.example/x'):
        with pytest.raises(M.ScriptError):
            M._get(url)
    assert 'go.ricepia.jp' in M.AGENT and '@' not in M.AGENT      # サイト名 だけ を 名のる


def test_the_checked_in_script_is_complete():
    cards = M.validate(M.parse(M.SCRIPT.read_text(encoding='utf-8')))
    assert len(cards) >= 4
    for c in cards:
        assert M.out_path(c).is_file(), c['card']
        assert M.table_has(c), c['card']
    assert M.main(['--check']) == 0


def test_photo_names_allow_commons_marks_but_no_paths():
    # Commons の 名前は「,」「ō」「(1)」も 使う。道・URL の 記号は 通さない
    for ok in ('Mikawa-Anjō_Station.jpg', 'Daiju-ji_Temple_Sammon_01,_Kamoda-cho_Okazaki_2019.jpg', 'Inariyama_Tea_Garden_Park_ac_(1).jpg'):
        assert M.PHOTO.match(ok), ok
    for bad in ('a/b.jpg', '../a.jpg', 'a..b.jpg', 'a?b.jpg', 'a%2Fb.jpg', 'https://e.example/a.jpg', 'a b.jpg', 'a.webp'):
        assert not M.PHOTO.match(bad), bad
    assert M.NAME.match('okazaki-fca8ceb98b8cffadafb7.webp')   # 岡崎の カードは .webp
