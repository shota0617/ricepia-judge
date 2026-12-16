"""ぴょーん・ぽよん花・かくれ星（店主 2026-12-16「これも実装」→「Add all three」。nishio-go/pixel.js）。

よその ゲームの しくみ だけを 参考に した。名前・キャラクター・絵・面・敵・ボス・ミニゲームは つかわない。
やさしい 世界（店主 2026-12-16）：敵・ダメージ・時間切れ なし。まるい 形だけで 描く（四角・黒い ふち なし）。
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JS = (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8')
MIN = (ROOT / 'nishio-go' / 'min' / 'pixel.js').read_text(encoding='utf-8')
BLOCK = JS.split('/* ---------- ぴょーん・ぽよん花・かくれ星', 1)[1].split('function drawMzCrows(', 1)[0]
CODE = '\n'.join(l.split('//', 1)[0] for l in BLOCK.split('*/', 1)[1].split('\n'))   # 説明の コメントは 見ない


def test_wired_into_the_maze():
    assert JS.count('drawMzYasashi(tx0, ty0, tx1, ty1, ox, oy, T, now);') == 1
    assert 'mzArriveTick(now);\n      mzStarTick(now);' in JS
    assert "rp.x = nx; rp.y = ny;\n    mzFlowerStep(performance.now());" in JS
    hop = JS.split('function ricePlayHop() {', 1)[1].split('\n}\n', 1)[0]
    assert 'if (mazeOn()) mzHopNow(performance.now());' in hop   # スマホを ふる・お米を 2回 さわる
    assert "e.key === ' '" in JS and 'ricePlayHop(); return;' in JS   # スペースキー
    for name in ('mzHopNow', 'mzFlowerStep', 'mzStarTick', 'drawMzYasashi'):
        assert name in MIN, name   # ゲームが 読む コメントぬきの コピーにも


def test_gentle_round_shapes_only():
    for bad in ('fillRect', '#1a1a1a', '#000', '#222', 'damage', 'ダメージ', '時間切れ'):
        assert bad not in CODE, bad
    assert 'ctx.arc(' in CODE and 'softStar' in CODE


def test_no_other_games_names():
    for bad in ('カービィ', 'Kirby', 'ハネアゲ', 'デデデ', 'ワドルディ', 'ゴルドー', 'メガイター', 'クラッコ', 'ウィスピー', 'レッドスター', 'ブルースター', 'マキシムトマト'):
        assert bad not in JS, bad


def test_flowers_never_block_the_first_walk_or_the_road():
    assert 'if (mzFlowerOff()) return false;' in BLOCK   # はじめてのさんぽ（3ゴール）の 間は 咲かない
    assert 'mzFlowerFirst.v = cubeFirstGoal();' in BLOCK
    assert 'if (rp.x === null || tapS.path.length) return;' in BLOCK   # タップ歩きの 間は はね返さない
    assert 'MZ_FLOWER_SHUT = 2500' in BLOCK and 'mzFlower.shut.set(k, now + MZ_FLOWER_SHUT)' in BLOCK   # はね返った あとは とじて 通れる
    assert 'return (e && w && !s && !n) || (s && n && !e && !w);' in BLOCK   # まっすぐな 通路だけ（角・行き止まり・分かれ道には 咲かない）


def test_star_one_per_landmark_saved_per_edition():
    assert "return 'nsg_hoshi_' + ((e && e.id) || 'nishio');" in BLOCK
    assert 'if (!s.featured || s.shop' in BLOCK   # 名所だけ（お店は なし）
    assert "!mzStar.cells.has(cx + ',' + cy)" in BLOCK   # 同じ マスに 2つ 置かない
    assert re.search(r"floatText\(`⭐ かくれ星 みつけた！", BLOCK)
