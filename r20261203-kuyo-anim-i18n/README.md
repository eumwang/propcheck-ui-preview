# r20261203-kuyo-anim-i18n（確認版のみ）

供養所の提出完了演出を、JA・EN・KO の /report/ に組み込んだ確認版です。本番・Netlify には出していません。

- 土台：本番 6b0d7fe055b73ed79c65a58b（2026-11-30 23:00:37 JST）
- 公開用ファイルの sha256 は `RELEASE_SHA256.tsv`（9件：report 3ページ＋assets/fonts/kuyo の woff2 3本とライセンス3本）。この確認版のHTMLは、次の点だけ公開用と違います（確認版専用）。
  1. 相対パスの CSS/JS/ロゴを本番（https://propchecklab.com）へ付け替え（404 防止）。フォントは確認版のこのフォルダの assets/fonts/kuyo/ から読みます（本番にはまだ無いため）。
  2. GA4 のタグを外した（確認版のアクセスを集計に混ぜない）
  3. 送信先を本番に向けない：fetch を差し替えて何も送りません（`allowedHost` も確認版では true）
  4. 成功／失敗の切り替え：`?kuyo-test=ok`（成功）／`?kuyo-test=fail`（失敗。指定なしも失敗）
- フォント：Google Fonts などの外部フォントは使いません。woff2 をサイト内から配信します（JA: Yuji Syuku、EN: Caveat Brush、KO: Yeon Sung。いずれも SIL OFL 1.1。ライセンスは同じフォルダの OFL-*.txt）。

## ページ

| 言語 | 成功版 | 失敗版 |
|---|---|---|
| JA | [ok](report/?kuyo-test=ok) | [fail](report/?kuyo-test=fail) |
| EN | [ok](en/report/?kuyo-test=ok) | [fail](en/report/?kuyo-test=fail) |
| KO | [ok](ko/report/?kuyo-test=ok) | [fail](ko/report/?kuyo-test=fail) |

操作：「初めての報告」（EN: new report／KO: 新規）を選び、必要項目を入力し、画像を1枚追加して送信ボタンを押してください（送信は実際には行われません）。
