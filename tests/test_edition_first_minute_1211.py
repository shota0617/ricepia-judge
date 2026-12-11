"""まちの 版（碧南・岡崎・安城）の 最初の 1分（2026-12-11 の 通し遊び）：
・名所で ない 建物の タップで 窓が 開き、とじる まで お米が 動かなかった（指摘 64・67）
・歩きだして 3秒で カードの 札が 3回 つづけて 出た（指摘 54）"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
GC = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")


def test_building_tap_walks_in_city_editions():
    i = PX.index("    const poiWalk = ")
    blk = PX[i:PX.index("  if (G.demo) tapWalk(", i)]
    first = blk.split("\n")[0]
    assert "window.NSG_EDITION && window.NSG_EDITION.id" in first       # 西尾は 今まで どおり 窓を 開く
    assert "h.poi && !h.spot && !h.npc && !h.rival" in first            # 名所・人の 窓は 今まで どおり
    assert blk.split("\n")[1].startswith("    if (poiWalk) { const lab = ") and blk.split("\n")[1].endswith("if (lab) G.toast(lab); }") and blk.split("\n")[2] == "    else {"
    assert "    return;\n    }\n  }\n" in blk                          # 窓を 開いた ときは 歩かない（今まで どおり）。建物は 下の tapWalk へ
    assert "poiWalk" in (ROOT / "nishio-go" / "min" / "pixel.js").read_text(encoding="utf-8")


def test_auto_pickup_waits_for_the_last_pop_in_city_editions():
    i = GC.index("    let paceAt = 0;")
    blk = GC[i:GC.index("      const roll = P.roll;", i) + 200]
    assert "const PACE_MS = SHOW_MS + 1500;" in blk
    assert "const paceQuiet = () => !!ED.id && !!paceAt && performance.now() - paceAt < PACE_MS;" in blk   # 西尾は 変えない
    assert "if ((!take || pacedTouch) && paceQuiet()) { paceHeld = true; return; }" in blk                                    # タップで 取る・行き先の カードは 待たせない
    assert "pacedTouch = true;" in GC and "pacedTouch = false;" in GC                                      # お米が さわって 取る ときも 待つ
    assert "if (!gotSet.has(f)) collect(P, f);" in GC                                     # タップした カードは すぐ
    j = GC.index("for (const [, c] of hits) { gotSet.add(c.file); when[c.file] = dayNow; }")
    assert GC[j:j + 200].count("paceAt = performance.now();") == 1
    assert "const COLLECT_MAX = 3, COLLECT_LEAVE = 4;" in GC                             # 1回に 取る 枚数は 店主の 決めた まま
