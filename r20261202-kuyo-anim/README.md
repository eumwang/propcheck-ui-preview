# r20261202-kuyo-anim（確認版のみ）

JA /report/（供養所）に、提出完了時の供養アニメーションを組み込んだ確認版です。本番・Netlify には出していません。

- 土台：本番 6b0d7fe055b73ed79c65a58b（2026-11-30 23:00:37 JST）の report/index.html
- 公開用ファイルの sha256 は `RELEASE_SHA256.tsv`（1件：report/index.html）。この確認版のHTMLは、次の4点だけ公開用と違います（確認版専用）。
  1. 相対パスの CSS/JS/ロゴを本番（https://propchecklab.com）へ付け替え（404 防止）
  2. GA4 のタグを外した（確認版のアクセスを集計に混ぜない）
  3. 送信先を本番に向けない：送信は fetch を差し替えて、実際には何も送りません（`allowedHost` も確認版では true にしてあります）
  4. 成功／失敗の切り替え：`?kuyo-test=ok`（成功）／`?kuyo-test=fail`（失敗。指定なしも失敗）
- 素材：kuyo-animation.html（sha256 ead4856a26fa5f6dadb1c0445a4129a0c70e913d9d37a59e44a9bc140a041390）。CSS／HTML／JS は素材のものをそのまま移植しています。

## ページ

- [成功版](report/?kuyo-test=ok)
- [失敗版](report/?kuyo-test=fail)

操作：「初めての報告」を選び、必要項目を入力し、画像を1枚追加して「内容を送信する」を押してください（送信は実際には行われません）。
