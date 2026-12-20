# にしおさんぽGO 第2弾の 前半（#11〜#15）

きろくの タブに、通信しない 5つの 札を 足した。どれも `nishio-go/ai2-*.js` で、`nishio-go.html` の 遅延読み込みの いちばん 後ろで 読む。`pixel.js`・`game.js`・`meiro.js`・`style.css` は 変えて いない。

- 保存は `nsg_ai2_*` だけ。`nsg_state`（と `nsg_state_demo` など）は 行った かどうか を 読む だけ。
- 保存が こわれて いる・`localStorage` が 使えない・容量が いっぱいでも、画面は 落ちない。書けた ときは メモリに 残す。
- 画面の 文字は `textContent` で 置く。近藤米穀店らいすぴあ制作・非公式。賞品や 最上級の 言い方は しない。
- せまい 画面（320×568）では、札の 中が スクロールし、とじる ボタンは 画面の 中に 残る。

| # | 札 | ファイル | キー |
| --- | --- | --- | --- |
| 11 | つながり図 | `nishio-go/ai2-tsunagari.js` | `nsg_ai2_tsunagari` |
| 12 | てのひら ミニ図鑑 | `nishio-go/ai2-tenohira.js` | `nsg_ai2_tenohira` |
| 13 | れんさ さんぽリレー | `nishio-go/ai2-rensa.js` | `nsg_ai2_rensa` |
| 14 | お米の うごき わざ帳 | `nishio-go/ai2-waza.js` | `nsg_ai2_waza` |
| 15 | ぐるっと ほうい盤 | `nishio-go/ai2-houiban.js` | `nsg_ai2_houiban` |

名所の 座標と 短い 事実は、同梱の `nishio-go/spots.json` と、すでに ゲーム内で 使って いる 公開の 案内（Aichi Now、旅する愛知、インターネットミュージアム）を 短く 言い換えた もの。GPS・電子コンパス・カメラ・マイク・外部の API は 使わない。

ほうい盤の 基準は、つながり図で さいごに 見た 名所。まだ 見て いなければ 西尾駅。距離は「だいたい」と 出す。
