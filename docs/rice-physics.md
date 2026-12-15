# 米つぶの 物理（重さの ある 転がり）

運営者 2026-12-14「もっと転がる米粒に重量感を持たせたい」「物理学の法則を取り入れて」。
4つの ゲーム（西尾・岡崎・安城・碧南。同じ エンジン `nishio-go/pixel.js` を 使う 蒲郡・高浜・幸田 も 同じ）の 転がりを、教科書の 式で 説明できる 形に した。

- 単位：長さ は マス、時間 は 秒（ゲームの 中の 単位。1マス は 地図で 約8m だが、転がりは ゲームの 大きさ で 考える）
- 変えない もの：いちばん 速い 速さ `ROLL_MAX` 4.2 マス/秒、押す 力 `ROLL_ACC` 7 マス/秒²、傾きの 感じ方（`tiltCurve`・`TILT_DEGS`）、向きの 変わり方の 上限 `TURN_PER_SEC` 3.8 rad/秒
- 数は `pixel.js` の `RICE_PHYS`（`ROLL_CRR` の すぐ 下）に まとめた

| | 法則 | 式 | ゲームでの 数 | 出典 |
|---|---|---|---|---|
| ① | 斜面の 重力 | a = g·sinθ | 傾きの 強さ s（0〜1）を 仮想の 坂の sinθ と みなす。g = 9.8 マス/秒² | [斜面 (Wikipedia)](https://ja.wikipedia.org/wiki/%E6%96%9C%E9%9D%A2)、[Inclined plane (Wikipedia)](https://en.wikipedia.org/wiki/Inclined_plane) |
| ② | すべらずに 転がる 物 | a = g·sinθ / (1 + I/(m r²))、中が つまった 球 I = (2/5)mr² → a = (5/7)·g·sinθ。回る 角度 φ = 道のり ÷ r | (5/7) × 9.8 = 7 ＝ これまでの `ROLL_ACC`。回る 角度は `rollsync.js` の `advance`（半径 0.42 マス） | [Rolling (Wikipedia)](https://en.wikipedia.org/wiki/Rolling)、[List of moments of inertia (Wikipedia)](https://en.wikipedia.org/wiki/List_of_moments_of_inertia) |
| ③ | ころがり抵抗 ＋ 速さに よる 抵抗 | F = C_rr·m·g（一定の 減速 C_rr·g）＋ b·v ＋ c·v² | C_rr·g = 0.9（C_rr ≒ 0.092）。b = 0.28 × 0.5、c = 0.12 × 0.6（重い ほど 速さに よる 抵抗は 小さく 効く → 惰性が 長い）。低い 速さ では `glideSpeed` で なめらかに 0 へ | [Rolling resistance (Wikipedia)](https://en.wikipedia.org/wiki/Rolling_resistance)、[Drag (physics) (Wikipedia)](https://en.wikipedia.org/wiki/Drag_(physics)) |
| ④ | はね返り係数・摩擦の 力積 | 法線：v_n' = −e·v_n。接線：Δv_t ≤ μ(1+e)·v_n（それ より 小さければ 0 で 止まる） | ふつうの かべ e = 0.25（`ROLL_BOUNCE`）、生け垣 e = 0.3（`RICE_PHYS.eHedge`。ばねの へこみ と ぽよんの 音は そのまま、はなれる 速さ だけ e 倍 まで。e 倍 に するのは ばねが 押しもどす ぶん だけ で、びゅんパネル・傾きで もとから もって いた 速さ は けずらない）。μ = 0.25。生け垣に こすれる 減速は 前から 押す 力に 比べる（μ·N。`MZ_RUB`） | [Coefficient of restitution (Wikipedia)](https://en.wikipedia.org/wiki/Coefficient_of_restitution)、[Collision response (Wikipedia)](https://en.wikipedia.org/wiki/Collision_response) |
| ⑤ | 曲がる ときの 摩擦円 | 向心加速度 v²/R ≤ μ·g → ω = v/R ≤ μg/v | μg = 7 マス/秒²（μ ≒ 0.71）。`TURN_PER_SEC` と 小さい ほうを 使う | [Centripetal force (Wikipedia)](https://en.wikipedia.org/wiki/Centripetal_force)、[Friction (Wikipedia)](https://en.wikipedia.org/wiki/Friction) |
| ⑥ | 着地の 速さ | v = √(2gh) | とぶ ときの 重力は これまでの 22 マス/秒²（`riceFeel`）。着いた 速さで つぶれ・どすんの 音・画面の 寄り を 決める | [Free fall (Wikipedia)](https://en.wikipedia.org/wiki/Free_fall)、[Equations of motion (Wikipedia)](https://en.wikipedia.org/wiki/Equations_of_motion) |

## 重さの 見え方・聞こえ方（式で 決まる 速さ に 比べる）

- どすん：かべ・生け垣に 当たった 法線の 速さ v_n、着地の √(2gh) が 1.2 マス/秒 を こえると、低い 音（110Hz → 45Hz、0.18秒。`kotoSound` の thud。🔇・音の 設定オフ・画面が かくれて いる とき は 鳴らない）と 地面の 色の ほこり
- 画面の 寄り：当たった 向きへ 1回 だけ 寄って もどる（t/τ·e^(1−t/τ)、τ = 0.04秒、0.2秒 で おわり。大きさは v_n × 0.035 マス、0.16 マス まで）。ゆらゆら しない
- 強い 当たり（2.4 マス/秒 より 速い）：0.04秒 だけ 止める（ヒットストップ）・10〜20ms ふるわせる（`navigator.vibrate` が ある 端末）
- 動きだし：止まって いた つぶが 押されて 動く しゅんかん、進む 向きに ぐっと つぶれる（ためる）。絵 だけ で、お米の 箱（`roll.box`。町名の 札・名所の 絵が よける はんい）は 動かさない（タップの のび・息 と 同じ）
- 止まる：速かった つぶが 止まった しゅんかん、地面に ずしっと 沈んで ぷるんと もどる（タップの 歩きでも）
- 影：こく（.28 → .34）、つぶの 真下に こい 接地の 影（とぶと うすく）

## 動きを へらす 設定（`prefers-reduced-motion`）

画面の 寄り・ゆれ（前から あった 当たりの ゆれ も）・ふるえ・ほこりの 足し は なし。つぶれ は 半分。読む・ごほうび・押す 時間 は 変えない。音は 🔊 の とおり。

## はかった こと

`tests/test_rice_heavy.py`（式の 確かめ・平地の 転がり）と、ブラウザでの 計測（PR の 本文）。本物の スマホ・ふるえ・音の 聞こえ方 は 実機では 未確認。
