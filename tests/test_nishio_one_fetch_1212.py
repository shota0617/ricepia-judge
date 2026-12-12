"""西尾：写真ドットの 表（JSON）は 1回の 起動で 1回 だけ 取る（実プレイ検証 #023・#046）。

前は ドット絵帳・地図（photodots.js）と ご当地カード（gotouchi-cards.js）と ページの 先取り（window.__nsgWarm）が べつべつに 取り、
photodots.json（1.6MB）を 3回・ほかの 表 5つを 2回ずつ 取って いた（はかった 数：開いて 20秒で 123件 8.79MB → 116件 4.79MB。圧縮なし）。
"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = (ROOT / "nishio-go/photodots.js").read_text(encoding="utf-8")

JS = r"""
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync('nishio-go/photodots.js', 'utf8');
const pick = head => src.split('\n').find(l => l.trim().startsWith(head));
const code = pick('const fetchJ = ') + '\n' + pick('const warmJ = ');
(async () => {
  const run = async warm => { const calls = [];
    const fetch = u => { calls.push(u); return Promise.resolve({ ok: true, json: () => Promise.resolve({ from: 'net' }) }); };
    const v = await vm.runInNewContext(code + '\nwarmJ("nishio-go/photodots.json")', { window: warm === undefined ? {} : { __nsgWarm: { 'nishio-go/photodots.json': warm } }, fetch, JSON, Promise });
    return { v, calls: calls.length }; };
  console.log(JSON.stringify({ warm: await run(Promise.resolve('{"from":"warm"}')), none: await run(undefined), failed: await run(Promise.resolve(null)), broken: await run(Promise.resolve('{oops')), rejected: await run(Promise.reject(new Error('x'))) }));
})();
"""


def test_uses_the_table_the_page_already_started_fetching():
    got = json.loads(subprocess.run(["node", "-e", JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    assert got["warm"] == {"v": {"from": "warm"}, "calls": 0}            # 先取りが あれば 取り直さない
    for case in ("none", "failed", "broken", "rejected"):               # 無い・読めない・こわれて いる ときは 自分で 取る
        assert got[case] == {"v": {"from": "net"}, "calls": 1}, case


def test_album_and_map_both_go_through_it():
    assert "fetch('nishio-go/photodots.json')" not in SRC
    assert "warmJ('nishio-go/photodots.json').then(list => {" in SRC
    assert "const J = warmJ;" in SRC
    html = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    line = next(l for l in html.splitlines() if "nishio-go/photodots.json" in l and "forEach" in l)
    for name in ("photodots.json", "spots.json", "osm-spots.json", "landmarks.json", "photodot-places.json", "photodot-pins.json"):
        assert '"nishio-go/%s"' % name in line and "J('nishio-go/%s')" % name in SRC
