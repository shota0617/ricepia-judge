"""さんぽGO の 観光PR 部品（city-pr.js と pr.json）。

pr.json が 読めない・id が ちがう ときは 画面を 変えない。
3か所 めぐる 前は #prLinks を 出さない。値は innerHTML に 入れない。
"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CITIES = ("nishio", "okazaki", "anjo", "hekinan", "gamagori", "takahama", "kota")
COURSE = {"nishio", "gamagori", "takahama", "kota"}
FORBIDDEN = ("日本一", "最大", "最古", "最安", "No.1", "随一", "屈指", "唯一", "有数")


def test_pr_json_matches_spots_and_has_no_superlative():
    for city in CITIES:
        pr = json.loads((ROOT / f"{city}-go" / "pr.json").read_text(encoding="utf-8"))
        spots = {s["id"] for s in json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]}
        assert pr["version"] == 1 and pr["id"] == city
        blob = json.dumps(pr, ensure_ascii=False)
        for word in FORBIDDEN:
            assert word not in blob, (city, word)
        for s in pr["specialties"]:
            if s.get("spot"):
                assert s["spot"] in spots, (city, s["spot"])
        assert (len(pr["courses"]) > 0) == (city in COURSE)
        for c in pr["courses"]:
            assert len(c["spots"]) >= 2
            for sid in c["spots"]:
                assert sid in spots, (city, sid)
        for link in pr["official"]["links"] + [pr["closing"]]:
            assert link["url"].startswith("https://") and "utm_" not in link["url"]
        html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
        assert html.index('src="nishio-go/city-pr.js"') < html.index('src="nishio-go/analytics.js"')
    src = (ROOT / "nishio-go" / "city-pr.js").read_text(encoding="utf-8")
    assert ".innerHTML" not in src


def test_city_pr_stays_quiet_when_the_file_is_bad_and_waits_for_three_visits():
    subprocess.run(["node", "-e", r"""
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const src = fs.readFileSync('nishio-go/city-pr.js', 'utf8');
function load(id) {
  const document = { readyState: 'complete', body: {}, head: { appendChild() {} }, createElement: () => ({ appendChild() {}, setAttribute() {}, addEventListener() {}, dataset: {} }), createTextNode: () => ({}), getElementById: () => null, querySelector: () => null, addEventListener() {} };
  const window = { NSG_EDITION: { id }, document, localStorage: { getItem: () => null }, nsgEditionWalk: { load: (_i, s) => { try { return JSON.parse(s.getItem('k') || 'null'); } catch (e) { return null; } } } };
  vm.runInNewContext(src, { window, document, fetch: () => Promise.reject(new Error('off')), setInterval() {}, Date, Map, Set, Object, Array, Promise, JSON });
  return window.nsgCityPr;
}
const api = load('okazaki');
assert.equal(api.editionId(), 'okazaki');
assert.equal(load('shop').editionId(), 'nishio');
assert.equal(load('nope').editionId(), '');
const day = api.jstDay(new Date('2026-06-15T03:00:00Z'));
assert.equal(day.month, 6);
const list = [{ id: 'a', name: '通年', months: [], text: 'x' }, { id: 'b', name: '六月', months: [6], text: 'y' }];
const pick = api.pickSpecialty(list, 'okazaki', day.day, 6);
assert.ok(pick && (pick.id === 'a' || pick.id === 'b'));
assert.equal(api.pickSpecialty(list, 'okazaki', day.day, 1).id, 'a');
assert.equal(api.pickSpecialty(list, 'okazaki', '2026-06-15', 6).id, api.pickSpecialty(list, 'okazaki', '2026-06-15', 6).id);
assert.equal(api.safeUrl('http://example.com'), '');
assert.equal(api.safeUrl('https://example.com/a'), 'https://example.com/a');
const store = { getItem: () => '{' };
assert.equal(api.visitedIds('okazaki', store).size, 0);
const three = { getItem: () => JSON.stringify({ v: 1, visits: { a: { t: 1 }, b: { t: 2 }, c: { t: 3 }, d: {} } }) };
assert.equal(api.visitedIds('hekinan', three).size, 3);
assert.equal(api.visitedIds('hekinan', { getItem: () => JSON.stringify({ v: 1, visits: { a: { t: 1 } } }) }).size, 1);
"""], cwd=ROOT, check=True)


def test_no_shun_text_card_in_the_sheet():
    # 店主 2026-12-16「今が旬などの文字のカードは廃止」：下の 案内に「いまが 旬／名物」の 箱（#prNow）を 作らない（7つの 版 共通）。
    js = (ROOT / "nishio-go" / "city-pr.js").read_text(encoding="utf-8")
    assert "いまが 旬" not in js
    assert "'prNow'" not in js and '"prNow"' not in js and "#prNow" not in js
    assert "nowLine" not in js
