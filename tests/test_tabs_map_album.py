"""下の 帯は マップ・アルバム・とくてん だけ（運営者 2026-12-08「マップとアルバムのみ」「特典も入れる」）。

きろく・こえ・せってい は 帯に 出さない が、消しては いない（アルバムの 下の ボタン から ひらく）。
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HTML = (ROOT / 'nishio-go.html').read_text(encoding='utf-8')
CSS = (ROOT / 'nishio-go' / 'style.css').read_text(encoding='utf-8')
MIN = (ROOT / 'nishio-go' / 'min' / 'style.css').read_text(encoding='utf-8')
JS = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')


def _tabs():
    nav = HTML[HTML.index('<nav class="tabs"'):]
    nav = nav[:nav.index('</nav>')]
    return re.findall(r'<button type="button"([^>]*)>', nav)


def test_bar_shows_only_map_album_rewards():
    shown = [re.search(r'data-tab="(\w+)"', b).group(1) for b in _tabs() if 'tab-off' not in b]
    assert shown == ['map', 'album', 'rewards']


def test_log_voice_settings_stay_but_off_the_bar():
    off = [re.search(r'data-tab="(\w+)"', b).group(1) for b in _tabs() if 'tab-off' in b]
    assert off == ['log', 'voice', 'settings']
    for css in (CSS, MIN):
        assert '.tabs button.tab-off{display:none}' in css
    for t in ('log', 'voice', 'rewards', 'settings'):
        assert f'id="panel-{t}"' in HTML


def test_album_tab_opens_the_album_and_close_returns_to_map():
    assert """const at = document.querySelector('.tabs [data-tab="album"]');\n    if (at) at.addEventListener('click', openDex);""" in JS
    close = JS[JS.index('function closeDex(stay)'):]
    close = close[:close.index('\n  }') + 4]
    assert "if (stay !== true && at && m) m.click();" in close


def test_hidden_tabs_open_from_the_album():
    assert "[['log', 'きろく'], ['voice', 'こえ'], ['settings', 'せってい']]" in JS
    assert "x.textContent = name" in JS            # 字は textContent で 入れる
    assert "if (b.dataset.go) {" in JS and "closeDex(true); if (t) t.click(); return; }" in JS


def test_card_flies_to_the_album_tab():
    assert """const tab = document.querySelector('.tabs [data-tab="album"]') || document.querySelector('[data-tab="settings"]') || document.getElementById('cardsOpen')""" in JS


def test_album_buttons_are_wired_even_when_loaded_after_domcontentloaded():
    # にしおさんぽGO は この 部品を load の あとに 読む。DOMContentLoaded を 待つ だけ だと ボタンが つながらない
    assert "if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();" in JS
    assert "if (at && at.classList.contains('on')) openDex();" in JS
