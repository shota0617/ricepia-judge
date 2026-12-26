"""なぞときの 場所の 絵：名所の 種類で 行き先の ボタンと ヒントの 札の 頭の 絵が かわる。町の 名前の「安城」を 城と まちがえない。"""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "nishio-go" / "nazotoki.js"

PROBE = r"""
const fs = require('fs');
const s = fs.readFileSync(process.argv[1], 'utf8');
const i = s.indexOf('const PLACE_ICONS = '), j = s.indexOf(';', s.indexOf(']];', i));
const PLACE_ICONS = eval(s.slice(i + 'const PLACE_ICONS = '.length, j));
const icon = n => { const h = PLACE_ICONS.find(([re]) => re.test(n)); return h ? h[1] : '📍'; };
console.log(JSON.stringify(JSON.parse(process.argv[2]).map(icon)));
"""

CASES = {"岡崎城": "🏯", "安祥城址": "🏯", "西尾市歴史公園（西尾城跡）": "🏯", "三河安城駅": "🚉", "安城公園": "🌳", "安城市歴史博物館": "🏛",
         "桜城橋": "🌉", "明治川神社": "⛩", "実相寺": "🔔", "八丁味噌の蔵（カクキュー）": "🏺", "碧南市役所": "🏢", "徳川家康公像": "🗿",
         "近藤米穀店 本店（米津町）": "🍚", "らいすぴあ秀幸（永吉）": "🍚", "どこか": "📍"}


class NazoPlaceIcons(unittest.TestCase):
    def test_icons(self):
        out = subprocess.run(["node", "-e", PROBE, str(SRC), json.dumps(list(CASES))], capture_output=True, text=True, check=True).stdout
        self.assertEqual(json.loads(out), list(CASES.values()))

    def test_used_on_buttons_and_cards(self):
        s = SRC.read_text(encoding="utf-8")
        self.assertIn('<span class="nazo-go-icon" aria-hidden="true">${placeIcon(id)}</span>', s)
        self.assertIn('<b>${esc(name)}</b><small>${esc(kind)}の場所を地図で見る</small>', s)
        self.assertIn("(q.from ? placeIcon(q.from) : '🪧')", s)


if __name__ == "__main__":
    unittest.main()
