# r20261130-weekly1129-badge5-noic45 が b0fe9da0 から変わったファイル

土台は統合確認版 r20261130-weekly1129-badge5（TSV sha256 `b0fe9da01a64595a7dfc49a05ff4b3818d5aa01b1e9afb73c41d75c9bab34bf8`、236本）。
変えたのは IC Funded の BLACKIC45（45%OFF、11/30まで）の表示だけです。TREAT40 には戻していません。特典の枠は Propr・Fundora と同じく出ません。新しい文言は足していません。

新しい TSV は 236 本、sha256 `794070b8af960ecfd98c96c7627014905dd3a0267114b7b0f933e78a5e659673`。

## 一覧

| パス | 変化 | 内容 |
|---|---|---|
| `assets/approved-provider-offers-20261129-ja.js` | 削除（新TSVに無し） | overlay から外した（中身は BLACKIC45 の特典データ。本番には無い新規ファイルだった） |
| `assets/approved-provider-offers-enko-r20261129.js` | 削除（新TSVに無し） | overlay から外した（中身は BLACKIC45 の特典データ。本番には無い新規ファイルだった） |
| `assets/approved-provider-offers-20261130-ja.js` | 新規 | 20261129 版の写しから、offers の IC Funded（BLACKIC45）の行だけを削除。ヘッダコメントを更新。ほかの社の特典はそのまま |
| `assets/approved-provider-offers-enko-r20261130.js` | 新規 | 20261129 版の写しから、offers の IC Funded（BLACKIC45）の行だけを削除。ヘッダコメントを更新。ほかの社の特典はそのまま |
| `companies/icfunded-fx-cfd/index.html` | sha256 変更 `6a35f7a0e80c…` → `0bb3683d2673…` | 読み込む特典 JS を 20261129 版から 20261130 版へ付け替えただけ |
| `en/companies/icfunded-fx-cfd/index.html` | sha256 変更 `3d146a0e805a…` → `830947de54b3…` | 読み込む特典 JS を 20261129 版から 20261130 版へ付け替えただけ |
| `ko/companies/icfunded-fx-cfd/index.html` | sha256 変更 `8a94c0dc7c4b…` → `600fd6c96d5e…` | 読み込む特典 JS を 20261129 版から 20261130 版へ付け替えただけ |

## 変更前→後（特典データ）

JA/EN/KO 共通の `offers['icfunded-fx-cfd']`：

- 変更前: `[['BLACKIC45', { ja: '1-Step・2-Stepのチャレンジ 45%OFF · 11/30（月）まで', en: '45%OFF 1-Step and 2-Step challenges · Until 11/30', ko: '1-Step·2-Step 챌린지 45%OFF · 11/30(월)까지' }[lang]]]`
- 変更後: キーごと無し（Propr・Fundora と同じく特典の枠を出さない。紹介リンクのボタンと PR マークは残る）

HTML の script src：

- JA: `/assets/approved-provider-offers-20261129-ja.js?v=1` → `/assets/approved-provider-offers-20261130-ja.js?v=1`
- EN/KO: `/assets/approved-provider-offers-enko-r20261129.js` → `/assets/approved-provider-offers-enko-r20261130.js`

クーポンJS `assets/coupons/featured-card-offers-20261123rzr45.js`（sha256 ccd68a7b…0e57）は未変更。
