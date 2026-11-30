# r20261130-superfunded-quarantine-c（確認版）

土台：本番 6b0d3e0164d1415d5ded717c。前版 r20261130-superfunded-quarantine-b（commit 13f6e6e、TSV 23e65625…）の【K】ダブルチェック不合格（既存 perf-data ローダーの同名上書き）と、確認版のヘッダー崩れを直した版。本番公開・Netlify デプロイはしていない。

公開用の実ファイル（本番 URL のまま）は /tmp/r20261130-superfunded-quarantine-c/site。この確認版フォルダは変更ファイルだけを置き、変更していない CSS／画像／JS は本番（https://propchecklab.com/）を参照する。相対パスの CSS・ロゴも本番へ付け替えてある。ランタイムの `/data` や `/perf-data` なども、このフォルダに無いものは本番へ向ける。

EN/KO の文言は【K】ダブルチェックが必要（新しい TSV なので最初から確認し直す）。
