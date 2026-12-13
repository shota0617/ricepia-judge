"""カメラの先読みだけを滑らかにする。お米の位置、曲がり、カードには触れない。"""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def probe(path):
    text = (ROOT / path).read_text(encoding="utf-8")
    match = re.search(
        r"if \(rolling\) \{[^\n]*\n\s*(const k = [^\n]+)\n\s*camLead\.x", text
    )
    assert match, "転がり中のカメラの先読みが見つからない"
    script = """
const source = %s;
const step = new Function('window', 'dt', source + '\\nreturn k;');
const simulate = (id, hz) => {
  let lead = 0;
  for (let i = 0; i < hz * 0.4; i++) {
    lead += (1 - lead) * step({ NSG_EDITION: id ? { id } : undefined }, 1 / hz);
  }
  return lead;
};
const results = {};
for (const id of ['anjo', 'hekinan', 'okazaki', '']) {
  results[id] = [10, 30, 60, 120].map(hz => simulate(id, hz));
  results[id].push(step({ NSG_EDITION: id ? { id } : undefined }, 0));
}
console.log(JSON.stringify(results));
""" % json.dumps(match.group(1))
    return json.loads(subprocess.check_output(["node", "-e", script], text=True))


def test_camera_follow_time_is_stable_in_anjo_and_hekinan():
    src = probe("nishio-go/pixel.js")
    assert src == probe("nishio-go/min/pixel.js")
    old60 = 1 - (1 - 2.5 / 60) ** 24
    for city in ("anjo", "hekinan"):
        assert max(src[city][:4]) - min(src[city][:4]) < 1e-12, src[city]
        assert abs(src[city][2] - old60) < 1e-12
        assert src[city][4] == 0  # 一時停止からの最初のこまは進まない
    for city in ("okazaki", ""):
        for hz, actual in zip((10, 30, 60, 120), src[city]):
            assert abs(actual - (1 - (1 - 2.5 / hz) ** int(hz * 0.4))) < 1e-12
