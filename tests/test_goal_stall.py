"""ゴールの 手前で 手本が 消えて 止まる（2026-12-10 の 検証で 再現した 2つ）。

直す 前：
- 390×844：ゴールの 人（伊文神社の おばあさん）の 1歩 手前で 手本が 100秒 以上 出ず、その 人を タップ しても 何も 起きなかった（4回中 4回）。
- 844×390：3つめの ゴール「西尾駅 52m」で、道すじの おわりの マスに 着いた のに 着いた ことに ならず、手本も 点線も 出ない まま 97秒（2回中 2回）。
直した あと：
- 人：手本の 置き場が 無い まま 3秒・のこり 1歩 なら、道すじの おわりに 着いた とき と 同じ（その 人が 寄って きて 話す）。遠い ゴールの 人の タップは 道すじの おわりへ 歩く。
- 名所・きょうの カード：道すじの おわりに 着いたら 着いた あつかい（近さの 1.6倍 まで）。
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PX = (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8')
GM = (ROOT / 'nishio-go' / 'game.js').read_text(encoding='utf-8')


def test_demo_remembers_when_it_has_no_place_to_point():
    assert re.search(r"\n  tapDemo\.noSp = tapDemo\.noSp \|\| now;[^\n]*\n  const sp = tapDemoSpot\(path, first\);", PX) and re.search(r"\n  else \{\n    tapDemo\.noSp = 0;\n", PX)
    assert re.search(r"if \(!ok\) tapDemo\.noSp = 0;\n  if \(!ok\) \{ tapDemoHide\(\); return; \}", PX)   # 出さない 間（窓・歩いて いる）は 数えない


def test_person_goal_one_step_away_without_demo_counts_as_route_end():
    m = re.search(r"const DEMO_NOSPOT_MS = (\d+);", PX)
    assert m and 2000 <= int(m.group(1)) <= 5000
    assert re.search(r"const stuck = !!\(tapDemo\.noSp && now - tapDemo\.noSp >= DEMO_NOSPOT_MS && mzRt\.path && mzRt\.path\.length === 2\);", PX)
    assert re.search(r"end = !!\(mzRt\.path && \(mzRt\.path\.length <= 1 \|\| stuck \|\| oneLeft\) && mzRt\.gid === g\.id\);", PX)

    # 2026-12-28：一色の 諏訪神社の おじいさんの 1歩 手前で、手本が 宝箱への 道を 指して いる 間は stuck が きかず 止まった。お米が 動かない 時間でも 見る（人の ゴール だけ）
    m = re.search(r"const MZ_NEAR_STOP_MS = (\d+);", PX)
    assert m and 2000 <= int(m.group(1)) <= 5000
    assert re.search(r"const oneLeft = !!\(mzRt\.path && mzRt\.path\.length === 2 && now - mzArrive\.stillT >= MZ_NEAR_STOP_MS\);", PX)
    assert "if (skip > 1000) mzArrive.stillT += skip;" in PX   # 窓が 出て いる 間は 数えない


def test_tapping_the_far_goal_person_walks_to_the_route_end():
    m = re.search(r"if \(h\.npc\) openNpc\(h\.npc, true\);\n    if \(h\.npc\) \{(.*?)\n    \}", PX, re.S)
    assert m
    b = m.group(1)
    assert "gg.kind === 'npc' && gg.id === h.npc.id" in b and 'G.dist(G.me, gg) > G.guideRadius(gg)' in b
    assert 'tapWalk(pe[0] * MZ_K + 1, pe[1] * MZ_K + 1)' in b


def test_spot_goal_arrives_at_the_route_end():
    assert re.search(r"if \(g && g\.kind !== 'npc' && G\.guideEnd && mzRt\.path && mzRt\.path\.length <= 1 && mzRt\.gid === g\.id && !tapS\.goal\) G\.guideEnd\(g\.id\);", PX)
    m = re.search(r"const guideEndAt = \{ id: '', card: '' \}, GUIDE_END_K = ([\d.]+);", GM)
    assert m and 1 < float(m.group(1)) <= 2            # 道すじと かかわり なく 遠くで 着いた ことに しない
    f = re.search(r"function guideEnd\(id\) \{(.*?)\n\}", GM, re.S).group(1)
    assert "g.kind === 'npc'" in f and 'g.id !== id' in f and '!demo' in f and 'checkGuide()' in f
    assert 'const atEnd = guideEndAt.id === g.id && guideEndAt.card === (g.card || \'\') && mazeNow() && dist(me, g) <= guideRadius(g) * GUIDE_END_K;' in GM
    assert 'if ((dist(me, g) > guideRadius(g) && !atEnd) || !fixOk()) return;' in GM
    assert re.search(r"guideRadius, guideEnd, renderGuide", GM)


def test_min_copies_have_the_fix():
    for f in ('pixel.js', 'game.js'):
        mn = (ROOT / 'nishio-go' / 'min' / f).read_text(encoding='utf-8')
        assert 'guideEnd' in mn


def test_tapping_a_person_on_the_route_also_walks():
    # 2026-12-28：黒壁集落の おばあさんが 道すじの 先の マスに 立ち、タップが 話しかけだけに なって 進めなかった
    assert "else if (!(gg && gg.kind === 'npc' && gg.id === h.npc.id)) npcOnRouteWalk(x, y);" in PX
    f = re.search(r"function npcOnRouteWalk\(px, py\) \{(.*?)\n\}", PX, re.S).group(1)
    assert 'i > 0 && q[0] === cx && q[1] === cy' in f and 'tapWalk(cx * MZ_K + 1, cy * MZ_K + 1)' in f and 'worldMode' in f


def test_next_spot_path_cell_is_walkable_by_tap():
    # 2026-12-29：福泉寺・西尾いきものふれあいの里で、すぐ となりの 参道を 押しても 1歩も 動かなかった
    f = PX[PX.index('function tapWalk(gx, gy) {'):]
    f = f[:f.index('\n}\n')]
    assert 'if (!path.length && !gate && mazeOn()' in f and 'planPath(sx, sy, gx, gy, 0, avoid), end = on[on.length - 1]' in f
    assert f.index('path = on;') < f.index('demoMissTap(); return false; }   // サイクル214：道の')


def test_islands_are_connected_and_unreachable_goals_are_replaced():
    # 2026-12-29：前島・竹島・くらがり渓谷で 行き先への 点線が 出なかった
    assert "if (pre && typeof umiMichi === 'function') umiMichi(pre, cx, cy);" in PX
    f = PX[PX.index('function umiMichi(g, cx, cy) {'):]
    f = f[:f.index('\n}\n')]
    assert "window.NSG_EDITION.id !== 'shop'" in f      # まちの 版は さわらない
    assert 'o === C.A || (c === C.D' in f               # 建物・もとの 道は かえない
    assert 'now - mzRt.unkT > 12000 && seen >= 600' in PX
    assert 'if (mzRt.askN++ < 4) mzRt.retry = now + 10000;' in PX   # いつまでも くりかえさない


def test_reopening_keeps_the_goal_you_were_heading_to():
    # 2026-12-29：はじめての ゴールに 着く 前に ひらきなおすと、だまって 別の 行き先に かわって いた
    i = PX.index('if (was && was.id === g.id && was.t < performance.timeOrigin) mzRt.simpleKey = gkey;')
    assert i < PX.index('  if (mzRt.simpleKey !== gkey) {')


def test_failed_map_can_be_read_again_by_tapping_the_message():
    # 2026-12-29：ひらいた ときに 電波が 途切れると 60秒 動けず、知らせを おしても 何も 起きなかった
    f = PX[PX.index('function chunksAgain() {'):]
    f = f[:f.index('\n}\n')]
    assert "c.state === 'fail'" in f and 'setTimeout' not in f and 'setInterval' not in f   # ひとりでに くりかえさない
    assert "$('pxMsg').onclick = st === 'fail' ? chunksAgain : null;" in PX


def test_phone_back_button_closes_the_open_window_first():
    # 2026-12-29：アルバムや とくてん で「戻る」を おすと、地図へ もどらず ゲームの 頁から 出て いた
    from pathlib import Path
    root = Path(__file__).resolve().parents[1]
    js = (root / 'nishio-go' / 'modoru.js').read_text(encoding='utf-8')
    assert '"modoru"' in (root / 'nishio-go.html').read_text(encoding='utf-8')
    assert "addEventListener('popstate'" in js and "history.pushState({ nsgMado: 1 }, '')" in js
    assert "$('gcDex')" in js and '.panel:not([hidden])' in js
    assert 'if (!m) return;' in js   # 窓が 無い ときは 引きとめない


def test_tapping_the_dotted_route_under_the_edge_arrow_walks():
    # 2026-12-29：点線の 上を おして いる だけで、縁の 矢印の 絵の はしに 入り、せかいちずに 切りかわって 転がせなく なった
    f = PX[PX.index('function arrowYields(px, py) {'):]
    f = f[:f.index('\n}\n')]
    assert 'Math.hypot(px - pin[0], py - pin[1]) <= pin[2] / 2) return false;' in f


def test_map_tab_leaves_the_world_map():
    # 2026-12-29：せかいちずを 見て いる とき 下の「マップ」を 何度 おしても 転がす 地図へ もどらなかった
    assert "if (worldMode && e.isTrusted && mapTab.classList.contains('on')) setWorld(false); }, true);" in PX


def test_course_list_repaints_when_spot_names_arrive():
    # 2026-12-29：コースの 一覧に「wakuwaku」「kezoji」の ような 内がわの 名前が 出た まま だった
    from pathlib import Path
    pr = (Path(__file__).resolve().parents[1] / 'nishio-go' / 'city-pr.js').read_text(encoding='utf-8')
    assert "const sig = names.size + '|' + list.map(" in pr
    assert 'names.get(s) || s' not in pr


def test_3d_player_comes_back_to_3d_from_card_album():
    # 2026-12-29：3D で 遊んで いた 人が カードアルバムを 見て もどると 2D に かわって いた
    from pathlib import Path
    ng = Path(__file__).resolve().parents[1] / 'nishio-go'
    assert "u.searchParams.set('v3d', '1')" in (ng / 'modoru.js').read_text(encoding='utf-8')
    assert "u.searchParams.set('v3d', '1')" in (ng / 'cards.html').read_text(encoding='utf-8')


def test_landscape_map_cards_fit_in_the_map():
    # 2026-12-29：横向きの スマホで カードが 地図より 高く、道を かくして 下が 切れて いた
    import json, subprocess
    from pathlib import Path
    js = Path(__file__).resolve().parents[1] / 'nishio-go' / 'gotouchi-cards.js'
    code = r"""
global.window=global;global.document={addEventListener(){},getElementById(){return null},querySelector(){return null},createElement(){return {style:{},classList:{add(){}}}},readyState:'loading'};
global.localStorage={getItem(){return null},setItem(){}};global.location={search:'',pathname:'/nishio-go.html',hostname:'localhost'};
try{require(process.argv[1])}catch(e){}
const it=[{d2:1,file:'a',cx:200,cy:200,c:{file:'a',name:'A'}}],G=window.nishioGotouchiCards;
console.log(JSON.stringify([[844,280],[568,210],[390,734]].map(([w,h])=>{const o=G.richMarkPlan(it,{w,h,gum:true})[0];return [o.w,o.h,o.y0+o.h]})));process.exit(0)
"""
    r = subprocess.run(['node', '-e', code, str(js)], capture_output=True, text=True, timeout=60)
    yoko, chiisai, tate = json.loads(r.stdout.strip().splitlines()[-1])
    assert yoko[2] <= 280 and yoko[0] >= 110
    assert chiisai[1] < 210 and chiisai[0] >= 100
    assert 190 <= tate[0] <= 196   # 縦向きは 今までと 同じ


def test_nishio_has_no_door_to_closed_towns():
    # 2026-12-29：公開を やめた 町の「鉄道」の 切符や なぞの 図鑑を 押すと、西尾の はじめの 画面へ もどされて いた
    from pathlib import Path
    ng = Path(__file__).resolve().parents[1] / 'nishio-go'
    adv = (ng / 'adventure.js').read_text(encoding='utf-8')
    assert "const hitotsu = city === 'nishio';" in adv
    assert "(hitotsu ? '' : '<button data-trip=\"train\">鉄道</button>')" in adv
    assert "townId !== 'nishio' || z.town === townId || zukanHas(z)" in (ng / 'nazotoki.js').read_text(encoding='utf-8')


def test_season_pictures_page_area_buttons():
    # 2026-12-29：「西尾の四季ドット絵」の 地区の ボタンが「isshiki」と 出て、おすと 絵が 全部 消えて いた
    from pathlib import Path
    ng = Path(__file__).resolve().parents[1] / 'nishio-go'
    pr = (ng / 'pr.html').read_text(encoding='utf-8')
    assert "key === 'area' ? AREA[l] : l" in pr and "key === 'area' ? esc(l) : i" in pr
    for n in ('pr', 'minna', 'privacy'):   # 写真の 作者の 一覧には 動く ものを 入れない 決まり
        assert 'modoru-3d.js' in (ng / (n + '.html')).read_text(encoding='utf-8'), n
