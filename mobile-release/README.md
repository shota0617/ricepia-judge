# にしおさんぽGO 2D・3Dの配信

各OSで jp.ricepia.nishiogo の1本に同梱。main に取り込み後、Actions の Nishio GO mobile を main で手動実行する。both で両方、ios または android で片方。OS間で成功・失敗は独立する。

## 初回準備

App Store Connect・Play Console の登録、契約、掲載情報、プライバシー、審査情報、輸出申告、対象国、価格、テスター、必要なテストと製品版アクセスを確認する。Google Play は初回バンドル登録を手動で済ませ、同じアップロード鍵を使う。詳細は ios-nishio-go/APP_STORE_CONNECT.md と android-nishio-go/GOOGLE_PLAY_CONSOLE.md を参照。公開済みのバージョンを更新する際は先にプロジェクトの表示バージョンとストアの申請内容を揃える。

GitHub Settings → Environments で main 限定にし、mobile-production には承認者を設定する。秘密は環境別 Secrets だけに保存する。チャット・ログ・リポジトリに値を書かない。

- mobile-check には鍵不要。
- mobile-test の署名用に IOS_TEAM_ID、IOS_P12_B64（Apple Distribution 秘密鍵付き）、IOS_P12_PASSWORD、IOS_PROFILE_B64（App Store用）、ANDROID_KEYSTORE_B64、NISHIOGO_KEYSTORE_PASSWORD、NISHIOGO_KEY_ALIAS、NISHIOGO_KEY_PASSWORD。
- mobile-test と mobile-production に各環境の権限に合わせて ASC_KEY_ID、ASC_ISSUER_ID、ASC_P8_B64（チームAPIキー）、PLAY_SERVICE_JSON（サービスアカウントのJSON原文）。B64 は改行なしのBase64。テスト用には本番公開権限を与えない。

## 実行順

1. check で検査とビルドを確認。build は正の整数（9桁以内）。
2. test で両ストアの既存番号より大きい未使用番号を指定。署名後にTestFlightへアップロード、Playは内部テストへ送る。処理完了とテスターへの配布を各管理画面で確認する。
3. 実機で機内モード起動、2D→3D→2D、地図の描画、傾き、記録復元、共有、復帰を確認。該当実行のSHA・番号・ストア表示を照合。3Dが2Dへ自動で戻っていないかも確認する。
4. production は同じ番号と確認欄 RELEASE-番号（例 RELEASE-42）を指定。再ビルドなし。iOSは現在の表示バージョンと指定番号で審査に提出し承認後に自動公開。Playは内部テストの番号が指定した1件だけのとき製品版に昇格する。ストアの審査と公開状態は別途確認する。

片方だけ失敗したら、ストアに既に届いたかを確認し、失敗側だけを選ぶ。テストを新しい番号でやり直した場合は本番もOS別に番号を指定。審査中の再送は避ける。
