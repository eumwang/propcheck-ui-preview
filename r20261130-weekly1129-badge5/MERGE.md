# 統合確認版 r20261130-weekly1129-badge5

週次直し版 r20261130-weekly1129b と【K】PROPCHECK の確認版 r20261130-k-pr-badge5 を合わせた確認用プレビューです。本番公開ではありません。badge5 の元ファイルは変更していません。

- 土台: 本番 `6b0ae3d2a74d76e63b52ad2e`
- 週次 TSV: 211 ファイル `ea8859008a0a2514099b37f0f7b295a3ce58d2c1d8e0348567d863c64de66a0b`
- badge5 TSV: 49 ファイル `d938997126ee5ae9489586291f786c2e611329bb816615d04e831d4fdba3a4cc`
- 統合 TSV: 236 ファイル `b0fe9da01a64595a7dfc49a05ff4b3818d5aa01b1e9afb73c41d75c9bab34bf8`

## 重なるパス（24）

すべて会社ページまたはトップ（JA/EN/KO）です。ガイドは週次 TSV に無く、badge5 のままコピーしています。

| パス | 合わせ方 |
|---|---|
| `companies/fundedhive-onchain/index.html` | 3者マージ（差分の位置が重ならない） |
| `companies/fundora-fx-cfd/index.html` | 3者マージ（差分の位置が重ならない） |
| `companies/hypernova-onchain/index.html` | 3者マージ（差分の位置が重ならない） |
| `companies/icfunded-fx-cfd/index.html` | 同じ行の script/link を両方残す（中身の衝突なし） |
| `companies/monetafunded-fx-cfd/index.html` | 3者マージ（差分の位置が重ならない） |
| `companies/propr-onchain/index.html` | 3者マージ（差分の位置が重ならない） |
| `companies/rzr-funded/index.html` | 3者マージ（差分の位置が重ならない） |
| `en/companies/fundedhive-onchain/index.html` | 3者マージ（差分の位置が重ならない） |
| `en/companies/fundora-fx-cfd/index.html` | 3者マージ（差分の位置が重ならない） |
| `en/companies/hypernova-onchain/index.html` | 3者マージ（差分の位置が重ならない） |
| `en/companies/icfunded-fx-cfd/index.html` | 同じ行の script/link を両方残す（中身の衝突なし） |
| `en/companies/monetafunded-fx-cfd/index.html` | 3者マージ（差分の位置が重ならない） |
| `en/companies/propr-onchain/index.html` | 3者マージ（差分の位置が重ならない） |
| `en/companies/rzr-funded/index.html` | 3者マージ（差分の位置が重ならない） |
| `en/index.html` | 同じ行の script/link を両方残す（中身の衝突なし） |
| `index.html` | 同じ行の script/link を両方残す（中身の衝突なし） |
| `ko/companies/fundedhive-onchain/index.html` | 3者マージ（差分の位置が重ならない） |
| `ko/companies/fundora-fx-cfd/index.html` | 3者マージ（差分の位置が重ならない） |
| `ko/companies/hypernova-onchain/index.html` | 3者マージ（差分の位置が重ならない） |
| `ko/companies/icfunded-fx-cfd/index.html` | 同じ行の script/link を両方残す（中身の衝突なし） |
| `ko/companies/monetafunded-fx-cfd/index.html` | 3者マージ（差分の位置が重ならない） |
| `ko/companies/propr-onchain/index.html` | 3者マージ（差分の位置が重ならない） |
| `ko/companies/rzr-funded/index.html` | 3者マージ（差分の位置が重ならない） |
| `ko/index.html` | 同じ行の script/link を両方残す（中身の衝突なし） |

## 合わせ方の要点

- 週次側: 点・順位・本人報告・口コミ・日付（11/29）・週次 JS/JSON の差し替えを残す。
- badge5 側: PR 表記用の CSS/JS 追加、IC Funded のオファー JS を 20261129 版へ（BLACKIC45 を含む）。ガイド12本と資産13本は badge5 のバイトのまま。
- 6本（3言語のトップと IC Funded 会社ページ）は、末尾（または head）の同じ行を双方が触っていただけなので、週次の差し替えを残したうえに badge5 のタグを足した。

注意: IC Funded の BLACKIC45（45%OFF）は 11/30 まで。公開が 12/1 以降になる場合はこの統合版を出さず、【K】PROPCHECK に外した版を依頼する。

このフォルダは確認用です。本番・Netlify には出していません。
