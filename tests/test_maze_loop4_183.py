"""第4弾サイクル183：起動の待ち時間。転がるのに要らない39本を、load のあとの後読みへ回す（同期 script 70本 → 31本）。"""
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")

LAZY_MOVED = [
    "komebanashi", "michikusa", "otomo", "nimotsu", "yume", "deai", "kobore", "otedama", "kasa", "meguri",
    "tsun", "kage", "nedoko", "yuami", "horidashi", "chasetsu", "shimatabi", "isshiki", "chochinyoru", "hazusanpo",
    "kawabe", "tombolo", "mangekyo", "youkoso", "shirushi", "monosashi", "okaeri", "furusato", "jokamachi",
    "chatsumi", "tsutsumi", "kiri", "shopmap", "shomai", "idlecard",
]
LAZY_OLD = ["movie", "dots", "photodots", "dotlike", "godot-field", "gotouchi-cards"]   # ご当地カード：末尾に足した
LAZY_AI = [
    "ai-narabe", "ai-mekubase", "ai-sakimawari", "ai-kotoba", "ai-kotoba-btn",
    "ai-kangaeru", "ai-aizuchi", "ai-sanpocho", "ai-kirehashi", "ai-otetsudai", "ai-shiori",
]   # 10機能。ご当地カードの うしろ。前の 並びは そのまま
SYNC = [
    "icons", "analytics", "events", "npcs", "meibutsu", "shizen", "kome", "sangyo", "machi", "edition", "region", "landmark-art",
    "season", "weather", "osm-query", "gochiso", "kometalk", "course", "daystamp", "rollsync",
    "rolltrail", "landscape", "biglandmark", "postcard", "shogo", "game", "landmark-gen", "korostyle", "pixel",
    "share",
]
CORE = ["leaflet", "icons", "region", "game", "pixel", "rollsync", "rolltrail", "landscape", "biglandmark", "gochiso"]


def sync_scripts():
    return re.findall(r'<script src="([^"]+)"', HTML)


def lazy_files():
    m = re.search(r"var files = \[([^\]]*)\]", HTML)
    return re.findall(r'"([\w-]+)"', m.group(1))


class Lazy183(unittest.TestCase):
    def test_sync_list_fixed(self):
        names = [re.sub(r"^nishio-go/(?:min/)?|\.js$", "", s) for s in sync_scripts()]
        self.assertTrue(names[0].startswith("https://unpkg.com/leaflet"))
        self.assertEqual(names[1:], SYNC)
        self.assertEqual(len(names), 31)   # Leaflet + 30。形合わせは地図上で動き、後から読み込む。
        self.assertEqual(re.findall(r'<script defer src="([^"]+)"', HTML),
                         ["nishio-go/adventure.js", "nishio-go/path-puzzle.js"])
        removed = {"runner", "harvest", "dankyu", "hiryoyama", "nazonazo", "kirara", "yatsumushi",
                   "meiro", "photoquiz", "card-puzzle"}
        self.assertTrue(removed.isdisjoint(names + lazy_files()))
        # 同期から外した当初の対象には、後に読み込み自体をやめた3本も含む。
        moved = sum((ROOT / "nishio-go" / (m + ".js")).stat().st_size
                    for m in LAZY_MOVED + ["nazonazo", "kirara", "yatsumushi"])
        self.assertGreater(moved, 150_000)   # 変更前の同期合計 2,174,795 バイトから、これだけ起動の道から外れた

    def test_moved_not_sync_and_lazy_in_order(self):
        sync = set(re.sub(r"^nishio-go/(?:min/)?|\.js$", "", s) for s in sync_scripts())
        for m in LAZY_MOVED:
            self.assertNotIn(m, sync, m)
            self.assertTrue((ROOT / "nishio-go" / (m + ".js")).exists(), m)
        self.assertEqual(lazy_files(), LAZY_MOVED + LAZY_OLD + LAZY_AI)

    def test_runtime_order_survives_a_failed_script(self):
        # 配列の宣言だけでは、先読みの順番やエラー後の再開が壊れても分からない。
        loader, = [s for s in re.findall(r"<script>(.*?)</script>", HTML, re.S) if "var files = [" in s]
        run = """
const assert = require('node:assert/strict'), vm = require('node:vm');
const paths = [], pending = [];
let load;
const window = { addEventListener(event, fn) { assert.equal(event, 'load'); load = fn; } };
const document = { readyState: 'loading', createElement(tag) { assert.equal(tag, 'script'); return {}; },
  body: { appendChild(el) { assert.equal(el.async, false); paths.push(el.src); pending.push(el); } } };
vm.runInNewContext(require('node:fs').readFileSync(0, 'utf8'), {window, document}, {timeout: 1000});
assert.equal(paths.length, 0);
load();
while (pending.length) {
  assert.equal(pending.length, 1);
  const el = pending.shift();
  if (paths.length === 1) el.onerror(); else el.onload();
}
assert.equal(window.__nsgLazyDone, true);
console.log(JSON.stringify(paths));
"""
        result = subprocess.run(["node", "-e", run], input=loader, text=True, capture_output=True,
                                check=True, timeout=5)
        first = ["photodots", "gotouchi-cards"]
        order = first + [s for s in LAZY_MOVED + LAZY_OLD + LAZY_AI if s not in first]
        got = json.loads(result.stdout)
        want = []
        for s in order:
            src = f"nishio-go/{s}.js" + ("?v=ai12" if s.startswith("ai-") else "")
            if not want:
                want.append(src)
                want.append(src + ("&r=1" if "?" in src else "?r=1"))
            else:
                want.append(src)
        self.assertEqual(got, want)

    def test_loader_behaviour_kept(self):
        for s in ["el.async = false;", "el.onload = next;", "el.onerror = function ()", "window.__nsgLazyDone = true;",
                  "window.addEventListener('load', next)"]:
            self.assertIn(s, HTML)

    def test_core_still_sync(self):
        names = [re.sub(r"^nishio-go/(?:min/)?|\.js$", "", s) for s in sync_scripts()]
        for c in CORE:
            self.assertTrue(any(n == c or n.startswith("https://unpkg.com/" + c) for n in names), c)

    def test_load_time_captures_stay_sync(self):
        # game.js / pixel.js が読み込み時に window.X を掴むモジュールは同期のまま
        for m in ["kometalk", "course", "postcard", "shogo", "landmark-gen", "korostyle", "share", "daystamp"]:
            self.assertIn(m, SYNC)

    def _git(self, *a):
        r = subprocess.run(["git", *a], cwd=ROOT, capture_output=True, text=True)
        return r.stdout if r.returncode == 0 else None

    def test_added_lines_have_no_banned_words(self):
        base = (self._git("merge-base", "HEAD", "origin/main") or "").strip()
        d = self._git("diff", base, "--", "nishio-go.html") if base else None
        if d is None:
            self.skipTest("origin/main なし")
        added = "\n".join(l for l in d.splitlines() if l.startswith("+") and not l.startswith("+++"))
        for w in ["ぼ" + "く", "だ" + "に", "約" + "20%"]:
            self.assertNotIn(w, added)

    def test_changed_files_limited(self):
        # この制約は後読みを導入した #1044 の差分に対するもの。後続の全PRを対象にしない。
        merge = "8b7c937af91cf1008143926cc9262dded8bccb1e"
        d = self._git("diff", "--name-only", merge + "^1", merge)
        if d is None:
            self.skipTest("#1044 の履歴がないチェックアウト")
        self.assertIn("nishio-go.html", d.splitlines())
        for f in d.splitlines():
            self.assertTrue(f == "nishio-go.html" or f.startswith("tests/"), f)


if __name__ == "__main__":
    unittest.main()
