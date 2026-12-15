# 判定: ✅ PASS（指示外の変更なし）

- FAIL: **0件** / WARN: **0件**
- 作成: 2026-11-30 12:25:21 JST
- 土台（本番）: `/workspace/work/prod_20261129_k_prbadge`
- 候補: `/workspace/work/r20261130-k-pr-badge3/candfull`
- 依頼spec: `/workspace/work/r20261130-k-pr-badge3/guard_spec.json`（注目4社の紹介記事（RZR Funded・Propr・FundedHive、JA/EN/KO）のPR表記を Hypernova 記事と同じ「PRマークだけ」にそろえる＋トップ注目4社カードの特典枠「特典」ラベル横にPRマーク（YAMAAN 2026-11-29 21:43〜21:50）。FundedHive の「公式サイトへのリンクです。」は残す。 追加：各社の評価ページの特典枠「特典」横にPRマーク（21:54）、IC Funded 評価ページの特典 TREAT40→BLACKIC45（21:56）。 追加：評価ページの紹介リンク・報酬コードにつながる公式サイトボタンのそばにPRマーク（22:00）。 追加：トップ31社比較表の公式HPリンク6社にPRマーク（22:02）。 追加の直し（YAMAAN 2026-11-30, r20261130-k-pr-badge2）：Hypernova 記事の一番上・途中ボタンに他記事と同じ薄緑の枠（記事内 <style data-article-restore> の枠消しルール1行を削除）／RZR 記事ボタン「購入する→登録する」（EN Buy→Sign up、KO 구매하기→가입하기）／トップ比較表の PR を「公式HP ↗」の後ろへ（新ファイル comparison-pr-marker-20261130）／FundedHive 評価ページ「公式サイト ↗」横 PR 削除／Hypernova・Propr 評価ページの「公式サイト ↗」を紹介リンクに＋PR（新ファイル provider-offer-pr-marker-20261130.js）／RZR 記事「人気No.1」ラベルを見やすく（新ファイル guide-popular-label-20261130.css）。 追加（YAMAAN 11/30 t203u）：Propr・Hypernova 記事の NEXT STEP を RZR と同じ縦並びにし、ボタンの下に RZR と同じ注記 p.note を追加（FundedHive は変えない）。 追加（YAMAAN 11/30 t206u・t208u・t209u、r20261130-k-pr-badge3）：FundedHive 記事の PR をボタンの上から「クーポンコード」枠のすぐ上へ（一番上・サイドバー・NEXT STEP、新ファイル guide-coupon-pr-marker-20261130.css）／トップ比較表の「比較データを開く」の重複（rank-delta-h20261123v77.js が ThinkCapital・Funded Trading Plus の行だけ消して fold-footer が残る）を外す（新ファイル comparison-fold-dedupe-20261130.js）／新3社（Tradeify FX・Eightcap Challenges・Upcomers）に公式HP ↗（新ファイル comparison-official-new3-20261130.js）。）
- 土台の取得方式: netlify_api / deploy_id: `6b0ae3d2a74d76e63b52ad2e` / 公開: 2026-11-28T14:23:54.600Z

## 1. ファイル差分一覧
変更なし: 1531件 / 変更: 36件 / 追加: 13件 / 削除: 0件

- [変更] `companies/fundedhive-onchain/index.html`  ← 依頼対象
- [変更] `companies/fundora-fx-cfd/index.html`  ← 依頼対象
- [変更] `companies/hypernova-onchain/index.html`  ← 依頼対象
- [変更] `companies/icfunded-fx-cfd/index.html`  ← 依頼対象
- [変更] `companies/monetafunded-fx-cfd/index.html`  ← 依頼対象
- [変更] `companies/propr-onchain/index.html`  ← 依頼対象
- [変更] `companies/rzr-funded/index.html`  ← 依頼対象
- [変更] `en/companies/fundedhive-onchain/index.html`  ← 依頼対象
- [変更] `en/companies/fundora-fx-cfd/index.html`  ← 依頼対象
- [変更] `en/companies/hypernova-onchain/index.html`  ← 依頼対象
- [変更] `en/companies/icfunded-fx-cfd/index.html`  ← 依頼対象
- [変更] `en/companies/monetafunded-fx-cfd/index.html`  ← 依頼対象
- [変更] `en/companies/propr-onchain/index.html`  ← 依頼対象
- [変更] `en/companies/rzr-funded/index.html`  ← 依頼対象
- [変更] `en/guides/fundedhive/index.html`  ← 依頼対象
- [変更] `en/guides/hypernova/index.html`  ← 依頼対象
- [変更] `en/guides/propr/index.html`  ← 依頼対象
- [変更] `en/guides/rzr-funded/index.html`  ← 依頼対象
- [変更] `en/index.html`  ← 依頼対象
- [変更] `guides/fundedhive/index.html`  ← 依頼対象
- [変更] `guides/hypernova/index.html`  ← 依頼対象
- [変更] `guides/propr/index.html`  ← 依頼対象
- [変更] `guides/rzr-funded/index.html`  ← 依頼対象
- [変更] `index.html`  ← 依頼対象
- [変更] `ko/companies/fundedhive-onchain/index.html`  ← 依頼対象
- [変更] `ko/companies/fundora-fx-cfd/index.html`  ← 依頼対象
- [変更] `ko/companies/hypernova-onchain/index.html`  ← 依頼対象
- [変更] `ko/companies/icfunded-fx-cfd/index.html`  ← 依頼対象
- [変更] `ko/companies/monetafunded-fx-cfd/index.html`  ← 依頼対象
- [変更] `ko/companies/propr-onchain/index.html`  ← 依頼対象
- [変更] `ko/companies/rzr-funded/index.html`  ← 依頼対象
- [変更] `ko/guides/fundedhive/index.html`  ← 依頼対象
- [変更] `ko/guides/hypernova/index.html`  ← 依頼対象
- [変更] `ko/guides/propr/index.html`  ← 依頼対象
- [変更] `ko/guides/rzr-funded/index.html`  ← 依頼対象
- [変更] `ko/index.html`  ← 依頼対象
- [追加] `assets/approved-provider-offers-20261129-ja.js`  ← 依頼対象
- [追加] `assets/approved-provider-offers-enko-r20261129.js`  ← 依頼対象
- [追加] `assets/comparison-fold-dedupe-20261130.js`  ← 依頼対象
- [追加] `assets/comparison-official-new3-20261130.js`  ← 依頼対象
- [追加] `assets/comparison-pr-marker-20261130.css`  ← 依頼対象
- [追加] `assets/comparison-pr-marker-20261130.js`  ← 依頼対象
- [追加] `assets/featured-pr-marker-20261129.css`  ← 依頼対象
- [追加] `assets/featured-pr-marker-20261129.js`  ← 依頼対象
- [追加] `assets/guide-coupon-pr-marker-20261130.css`  ← 依頼対象
- [追加] `assets/guide-popular-label-20261130.css`  ← 依頼対象
- [追加] `assets/guide-pr-marker-20261129.css`  ← 依頼対象
- [追加] `assets/provider-offer-pr-marker-20261129.css`  ← 依頼対象
- [追加] `assets/provider-offer-pr-marker-20261130.js`  ← 依頼対象

## 2. 巻き戻しチェック
依頼対象外のファイルは全て本番とバイト一致（巻き戻しなし）。

## 3. 指定文の一字一句照合

（指定文なし）

## 4. ❌ FAIL（指示外の変更）（0件）

なし

## 5. ⚠ WARN（目視確認が必要）（0件）

なし

## 6. ✅ 指示どおりの変更（許可範囲内）（1087件）

| ファイル | 種別 | 内容 | 場所 | 変更前 | 変更後 |
|---|---|---|---|---|---|
| `assets/approved-provider-offers-20261129-ja.js` | file | ファイルの追加 | — | — | — |
| `assets/approved-provider-offers-enko-r20261129.js` | file | ファイルの追加 | — | — | — |
| `assets/comparison-fold-dedupe-20261130.js` | file | ファイルの追加 | — | — | — |
| `assets/comparison-official-new3-20261130.js` | file | ファイルの追加 | — | — | — |
| `assets/comparison-pr-marker-20261130.css` | file | ファイルの追加 | — | — | — |
| `assets/comparison-pr-marker-20261130.js` | file | ファイルの追加 | — | — | — |
| `assets/featured-pr-marker-20261129.css` | file | ファイルの追加 | — | — | — |
| `assets/featured-pr-marker-20261129.js` | file | ファイルの追加 | — | — | — |
| `assets/guide-coupon-pr-marker-20261130.css` | file | ファイルの追加 | — | — | — |
| `assets/guide-popular-label-20261130.css` | file | ファイルの追加 | — | — | — |
| `assets/guide-pr-marker-20261129.css` | file | ファイルの追加 | — | — | — |
| `assets/provider-offer-pr-marker-20261129.css` | file | ファイルの追加 | — | — | — |
| `assets/provider-offer-pr-marker-20261130.js` | file | ファイルの追加 | — | — | — |
| `companies/fundedhive-onchain/index.html` | structure | 要素の追加 <link> | html > body.company-route > link:nth-of-type(2) | — | <link href="/assets/provider-offer-pr-marker-20261129.css" rel="stylesheet"/> |
| `companies/fundedhive-onchain/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -52 +52,2 @@⏎ ⏎+ |
| `companies/fundora-fx-cfd/index.html` | structure | 要素の追加 <link> | html > body.company-route > link:nth-of-type(2) | — | <link href="/assets/provider-offer-pr-marker-20261129.css" rel="stylesheet"/> |
| `companies/fundora-fx-cfd/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -50 +50,2 @@⏎ ⏎+ |
| `companies/hypernova-onchain/index.html` | structure | 要素の追加 <link> | html > body.company-route > link:nth-of-type(2) | — | <link href="/assets/provider-offer-pr-marker-20261129.css" rel="stylesheet"/> |
| `companies/hypernova-onchain/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -52 +52,2 @@⏎ ⏎+ |
| `companies/icfunded-fx-cfd/index.html` | structure | 要素の追加 <link> | html > body.company-route > link:nth-of-type(2) | — | <link href="/assets/provider-offer-pr-marker-20261129.css" rel="stylesheet"/> |
| `companies/icfunded-fx-cfd/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -22 +22,2 @@⏎ ⏎+ |
| `companies/monetafunded-fx-cfd/index.html` | structure | 要素の追加 <link> | html > body.company-route > link:nth-of-type(2) | — | <link href="/assets/provider-offer-pr-marker-20261129.css" rel="stylesheet"/> |
| `companies/monetafunded-fx-cfd/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -50 +50,2 @@⏎ ⏎+ |
| `companies/propr-onchain/index.html` | structure | 要素の追加 <link> | html > body.company-route > link:nth-of-type(2) | — | <link href="/assets/provider-offer-pr-marker-20261129.css" rel="stylesheet"/> |
| `companies/propr-onchain/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -52 +52,2 @@⏎ ⏎+ |
| `companies/rzr-funded/index.html` | structure | 要素の追加 <link> | html > body.company-route > link:nth-of-type(2) | — | <link href="/assets/provider-offer-pr-marker-20261129.css" rel="stylesheet"/> |
| `companies/rzr-funded/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -53 +53,2 @@⏎ ⏎+ |
| `en/companies/fundedhive-onchain/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(6) | — | <link href="/favicon.ico" rel="icon" sizes="48x48"/> |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(7) | /favicon.ico | /favicon-32.png |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(7) | 48x48 | 32x32 |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(7) | — | image/png |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(8) | /favicon-32.png | /favicon-16.png |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(8) | 32x32 | 16x16 |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(9) | /favicon-16.png | /apple-touch-icon.png |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(9) | icon | apple-touch-icon |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(9) | 16x16 | 180x180 |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(9) | image/png | — |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(10) | /apple-touch-icon.png | /styles.css?candidate=0fa2b3ce4df0 |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(10) | apple-touch-icon | stylesheet |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(10) | 180x180 | — |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(11) | /styles.css?candidate=0fa2b3ce4df0 | /ja-phase15.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(12) | /ja-phase15.css | /detail-ui-v162.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(13) | /detail-ui-v162.css | /notice-v178.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(14) | /notice-v178.css | /rule-history-v182.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(15) | /rule-history-v182.css | /css/company-cls-fix-r20261020.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(16) | /css/company-cls-fix-r20261020.css | /foundation-v194.css?v=195 |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(17) | /foundation-v194.css?v=195 | /common-rules-v200.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(18) | /common-rules-v200.css | /scoped-rules-v202.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(19) | /scoped-rules-v202.css | /preview-v217.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(20) | /preview-v217.css | /preview-v217-r2.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(21) | /preview-v217-r2.css | /ordinary-evidence-v222.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(22) | /ordinary-evidence-v222.css | /translation-v227.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(23) | /translation-v227.css | /release-polish.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(24) | /release-polish.css | /w7-header.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(25) | /w7-header.css | /assets/affiliate-featured.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(26) | /assets/affiliate-featured.css | /assets/detail-report-fold.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(27) | /assets/detail-report-fold.css | /assets/compact-disclosures.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(28) | /assets/compact-disclosures.css | /assets/header-x-link-20261017.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(29) | /assets/header-x-link-20261017.css | /assets/footer-reference-20261018.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(30) | /assets/footer-reference-20261018.css | /assets/company-links-B2-20261021.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(31) | /assets/company-links-B2-20261021.css | /assets/method-pill-r20261021.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(32) | /assets/method-pill-r20261021.css | /assets/enko-fit-r20261021v3.css |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(33) | /assets/enko-fit-r20261021v3.css | /assets/provider-coupon-ja-20261019.css?v=1 |
| `en/companies/fundedhive-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(34) | /assets/provider-coupon-ja-20261019.css?v=1 | /assets/provider-offer-pr-marker-20261129.css |
| `en/companies/fundedhive-onchain/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -55 +55,2 @@⏎ ⏎+ |
| `en/companies/fundora-fx-cfd/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(6) | — | <link href="/favicon.ico" rel="icon" sizes="48x48"/> |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(7) | /favicon.ico | /favicon-32.png |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(7) | 48x48 | 32x32 |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(7) | — | image/png |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(8) | /favicon-32.png | /favicon-16.png |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(8) | 32x32 | 16x16 |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(9) | /favicon-16.png | /apple-touch-icon.png |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(9) | icon | apple-touch-icon |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(9) | 16x16 | 180x180 |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(9) | image/png | — |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(10) | /apple-touch-icon.png | /styles.css?candidate=0fa2b3ce4df0 |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(10) | apple-touch-icon | stylesheet |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(10) | 180x180 | — |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(11) | /styles.css?candidate=0fa2b3ce4df0 | /ja-phase15.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(12) | /ja-phase15.css | /detail-ui-v162.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(13) | /detail-ui-v162.css | /notice-v178.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(14) | /notice-v178.css | /rule-history-v182.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(15) | /rule-history-v182.css | /css/company-cls-fix-r20261020.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(16) | /css/company-cls-fix-r20261020.css | /foundation-v194.css?v=195 |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(17) | /foundation-v194.css?v=195 | /common-rules-v200.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(18) | /common-rules-v200.css | /scoped-rules-v202.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(19) | /scoped-rules-v202.css | /preview-v217.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(20) | /preview-v217.css | /preview-v217-r2.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(21) | /preview-v217-r2.css | /ordinary-evidence-v222.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(22) | /ordinary-evidence-v222.css | /translation-v227.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(23) | /translation-v227.css | /release-polish.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(24) | /release-polish.css | /w7-header.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(25) | /w7-header.css | /assets/detail-report-fold.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(26) | /assets/detail-report-fold.css | /assets/compact-disclosures.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(27) | /assets/compact-disclosures.css | /assets/header-x-link-20261017.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(28) | /assets/header-x-link-20261017.css | /assets/footer-reference-20261018.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(29) | /assets/footer-reference-20261018.css | /assets/company-links-B2-20261021.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(30) | /assets/company-links-B2-20261021.css | /assets/method-pill-r20261021.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(31) | /assets/method-pill-r20261021.css | /assets/enko-fit-r20261021v3.css |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(32) | /assets/enko-fit-r20261021v3.css | /assets/provider-coupon-ja-20261019.css?v=1 |
| `en/companies/fundora-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(33) | /assets/provider-coupon-ja-20261019.css?v=1 | /assets/provider-offer-pr-marker-20261129.css |
| `en/companies/fundora-fx-cfd/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -53 +53,2 @@⏎ ⏎+ |
| `en/companies/hypernova-onchain/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(6) | — | <link href="/favicon.ico" rel="icon" sizes="48x48"/> |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(7) | /favicon.ico | /favicon-32.png |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(7) | 48x48 | 32x32 |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(7) | — | image/png |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(8) | /favicon-32.png | /favicon-16.png |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(8) | 32x32 | 16x16 |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(9) | /favicon-16.png | /apple-touch-icon.png |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(9) | icon | apple-touch-icon |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(9) | 16x16 | 180x180 |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(9) | image/png | — |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(10) | /apple-touch-icon.png | /styles.css?candidate=0fa2b3ce4df0 |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(10) | apple-touch-icon | stylesheet |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(10) | 180x180 | — |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(11) | /styles.css?candidate=0fa2b3ce4df0 | /ja-phase15.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(12) | /ja-phase15.css | /detail-ui-v162.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(13) | /detail-ui-v162.css | /notice-v178.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(14) | /notice-v178.css | /rule-history-v182.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(15) | /rule-history-v182.css | /css/company-cls-fix-r20261020.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(16) | /css/company-cls-fix-r20261020.css | /foundation-v194.css?v=195 |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(17) | /foundation-v194.css?v=195 | /common-rules-v200.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(18) | /common-rules-v200.css | /scoped-rules-v202.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(19) | /scoped-rules-v202.css | /preview-v217.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(20) | /preview-v217.css | /preview-v217-r2.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(21) | /preview-v217-r2.css | /ordinary-evidence-v222.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(22) | /ordinary-evidence-v222.css | /translation-v227.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(23) | /translation-v227.css | /release-polish.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(24) | /release-polish.css | /w7-header.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(25) | /w7-header.css | /assets/affiliate-featured.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(26) | /assets/affiliate-featured.css | /assets/detail-report-fold.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(27) | /assets/detail-report-fold.css | /assets/compact-disclosures.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(28) | /assets/compact-disclosures.css | /assets/header-x-link-20261017.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(29) | /assets/header-x-link-20261017.css | /assets/footer-reference-20261018.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(30) | /assets/footer-reference-20261018.css | /assets/company-links-B2-20261021.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(31) | /assets/company-links-B2-20261021.css | /assets/method-pill-r20261021.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(32) | /assets/method-pill-r20261021.css | /assets/enko-fit-r20261021v3.css |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(33) | /assets/enko-fit-r20261021v3.css | /assets/provider-coupon-ja-20261019.css?v=1 |
| `en/companies/hypernova-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(34) | /assets/provider-coupon-ja-20261019.css?v=1 | /assets/provider-offer-pr-marker-20261129.css |
| `en/companies/hypernova-onchain/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -55 +55,2 @@⏎ ⏎+ |
| `en/companies/icfunded-fx-cfd/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(6) | — | <link href="/favicon.ico" rel="icon" sizes="48x48"/> |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(7) | /favicon.ico | /favicon-32.png |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(7) | 48x48 | 32x32 |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(7) | — | image/png |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(8) | /favicon-32.png | /favicon-16.png |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(8) | 32x32 | 16x16 |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(9) | /favicon-16.png | /apple-touch-icon.png |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(9) | icon | apple-touch-icon |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(9) | 16x16 | 180x180 |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(9) | image/png | — |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(10) | /apple-touch-icon.png | /styles.css?candidate=0fa2b3ce4df0 |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(10) | apple-touch-icon | stylesheet |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(10) | 180x180 | — |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(11) | /styles.css?candidate=0fa2b3ce4df0 | /ja-phase15.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(12) | /ja-phase15.css | /detail-ui-v162.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(13) | /detail-ui-v162.css | /notice-v178.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(14) | /notice-v178.css | /rule-history-v182.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(15) | /rule-history-v182.css | /css/company-cls-fix-r20261020.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(16) | /css/company-cls-fix-r20261020.css | /foundation-v194.css?v=209 |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(17) | /foundation-v194.css?v=209 | /common-rules-v200.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(18) | /common-rules-v200.css | /scoped-rules-v202.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(19) | /scoped-rules-v202.css | /preview-v217.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(20) | /preview-v217.css | /preview-v217-r2.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(21) | /preview-v217-r2.css | /ordinary-evidence-v222.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(22) | /ordinary-evidence-v222.css | /translation-v227.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(23) | /translation-v227.css | /release-polish.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(24) | /release-polish.css | /w7-header.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(25) | /w7-header.css | /assets/detail-report-fold.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(26) | /assets/detail-report-fold.css | /assets/compact-disclosures.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(27) | /assets/compact-disclosures.css | /assets/header-x-link-20261017.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(28) | /assets/header-x-link-20261017.css | /assets/footer-reference-20261018.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(29) | /assets/footer-reference-20261018.css | /assets/company-links-B2-20261021.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(30) | /assets/company-links-B2-20261021.css | /assets/method-pill-r20261021.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(31) | /assets/method-pill-r20261021.css | /assets/enko-fit-r20261021v3.css |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(32) | /assets/enko-fit-r20261021v3.css | /assets/provider-coupon-ja-20261019.css?v=1 |
| `en/companies/icfunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(33) | /assets/provider-coupon-ja-20261019.css?v=1 | /assets/provider-offer-pr-marker-20261129.css |
| `en/companies/icfunded-fx-cfd/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -25 +25,2 @@⏎ ⏎+ |
| `en/companies/monetafunded-fx-cfd/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(6) | — | <link href="/favicon.ico" rel="icon" sizes="48x48"/> |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(7) | /favicon.ico | /favicon-32.png |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(7) | 48x48 | 32x32 |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(7) | — | image/png |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(8) | /favicon-32.png | /favicon-16.png |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(8) | 32x32 | 16x16 |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(9) | /favicon-16.png | /apple-touch-icon.png |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(9) | icon | apple-touch-icon |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(9) | 16x16 | 180x180 |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(9) | image/png | — |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(10) | /apple-touch-icon.png | /styles.css?candidate=0fa2b3ce4df0 |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(10) | apple-touch-icon | stylesheet |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(10) | 180x180 | — |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(11) | /styles.css?candidate=0fa2b3ce4df0 | /ja-phase15.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(12) | /ja-phase15.css | /detail-ui-v162.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(13) | /detail-ui-v162.css | /notice-v178.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(14) | /notice-v178.css | /rule-history-v182.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(15) | /rule-history-v182.css | /css/company-cls-fix-r20261020.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(16) | /css/company-cls-fix-r20261020.css | /foundation-v194.css?v=195 |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(17) | /foundation-v194.css?v=195 | /common-rules-v200.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(18) | /common-rules-v200.css | /scoped-rules-v202.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(19) | /scoped-rules-v202.css | /preview-v217.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(20) | /preview-v217.css | /preview-v217-r2.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(21) | /preview-v217-r2.css | /ordinary-evidence-v222.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(22) | /ordinary-evidence-v222.css | /translation-v227.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(23) | /translation-v227.css | /release-polish.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(24) | /release-polish.css | /w7-header.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(25) | /w7-header.css | /assets/detail-report-fold.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(26) | /assets/detail-report-fold.css | /assets/compact-disclosures.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(27) | /assets/compact-disclosures.css | /assets/header-x-link-20261017.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(28) | /assets/header-x-link-20261017.css | /assets/footer-reference-20261018.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(29) | /assets/footer-reference-20261018.css | /assets/company-links-B2-20261021.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(30) | /assets/company-links-B2-20261021.css | /assets/method-pill-r20261021.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(31) | /assets/method-pill-r20261021.css | /assets/enko-fit-r20261021v3.css |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(32) | /assets/enko-fit-r20261021v3.css | /assets/provider-coupon-ja-20261019.css?v=1 |
| `en/companies/monetafunded-fx-cfd/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(33) | /assets/provider-coupon-ja-20261019.css?v=1 | /assets/provider-offer-pr-marker-20261129.css |
| `en/companies/monetafunded-fx-cfd/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -53 +53,2 @@⏎ ⏎+ |
| `en/companies/propr-onchain/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(6) | — | <link href="/favicon.ico" rel="icon" sizes="48x48"/> |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(7) | /favicon.ico | /favicon-32.png |
| `en/companies/propr-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(7) | 48x48 | 32x32 |
| `en/companies/propr-onchain/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(7) | — | image/png |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(8) | /favicon-32.png | /favicon-16.png |
| `en/companies/propr-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(8) | 32x32 | 16x16 |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(9) | /favicon-16.png | /apple-touch-icon.png |
| `en/companies/propr-onchain/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(9) | icon | apple-touch-icon |
| `en/companies/propr-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(9) | 16x16 | 180x180 |
| `en/companies/propr-onchain/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(9) | image/png | — |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(10) | /apple-touch-icon.png | /styles.css?candidate=0fa2b3ce4df0 |
| `en/companies/propr-onchain/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(10) | apple-touch-icon | stylesheet |
| `en/companies/propr-onchain/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(10) | 180x180 | — |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(11) | /styles.css?candidate=0fa2b3ce4df0 | /ja-phase15.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(12) | /ja-phase15.css | /detail-ui-v162.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(13) | /detail-ui-v162.css | /notice-v178.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(14) | /notice-v178.css | /rule-history-v182.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(15) | /rule-history-v182.css | /css/company-cls-fix-r20261020.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(16) | /css/company-cls-fix-r20261020.css | /foundation-v194.css?v=195 |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(17) | /foundation-v194.css?v=195 | /common-rules-v200.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(18) | /common-rules-v200.css | /scoped-rules-v202.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(19) | /scoped-rules-v202.css | /preview-v217.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(20) | /preview-v217.css | /preview-v217-r2.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(21) | /preview-v217-r2.css | /ordinary-evidence-v222.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(22) | /ordinary-evidence-v222.css | /translation-v227.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(23) | /translation-v227.css | /release-polish.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(24) | /release-polish.css | /w7-header.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(25) | /w7-header.css | /assets/affiliate-featured.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(26) | /assets/affiliate-featured.css | /assets/detail-report-fold.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(27) | /assets/detail-report-fold.css | /assets/compact-disclosures.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(28) | /assets/compact-disclosures.css | /assets/header-x-link-20261017.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(29) | /assets/header-x-link-20261017.css | /assets/footer-reference-20261018.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(30) | /assets/footer-reference-20261018.css | /assets/company-links-B2-20261021.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(31) | /assets/company-links-B2-20261021.css | /assets/method-pill-r20261021.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(32) | /assets/method-pill-r20261021.css | /assets/enko-fit-r20261021v3.css |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(33) | /assets/enko-fit-r20261021v3.css | /assets/provider-coupon-ja-20261019.css?v=1 |
| `en/companies/propr-onchain/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(34) | /assets/provider-coupon-ja-20261019.css?v=1 | /assets/provider-offer-pr-marker-20261129.css |
| `en/companies/propr-onchain/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -55 +55,2 @@⏎ ⏎+ |
| `en/companies/rzr-funded/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(6) | — | <link href="/favicon.ico" rel="icon" sizes="48x48"/> |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(7) | /favicon.ico | /favicon-32.png |
| `en/companies/rzr-funded/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(7) | 48x48 | 32x32 |
| `en/companies/rzr-funded/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(7) | — | image/png |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(8) | /favicon-32.png | /favicon-16.png |
| `en/companies/rzr-funded/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(8) | 32x32 | 16x16 |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(9) | /favicon-16.png | /apple-touch-icon.png |
| `en/companies/rzr-funded/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(9) | icon | apple-touch-icon |
| `en/companies/rzr-funded/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(9) | 16x16 | 180x180 |
| `en/companies/rzr-funded/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(9) | image/png | — |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(10) | /apple-touch-icon.png | /styles.css?candidate=0fa2b3ce4df0 |
| `en/companies/rzr-funded/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(10) | apple-touch-icon | stylesheet |
| `en/companies/rzr-funded/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(10) | 180x180 | — |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(11) | /styles.css?candidate=0fa2b3ce4df0 | /ja-phase15.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(12) | /ja-phase15.css | /detail-ui-v162.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(13) | /detail-ui-v162.css | /notice-v178.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(14) | /notice-v178.css | /rule-history-v182.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(15) | /rule-history-v182.css | /css/company-cls-fix-r20261020.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(16) | /css/company-cls-fix-r20261020.css | /foundation-v194.css?v=195 |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(17) | /foundation-v194.css?v=195 | /common-rules-v200.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(18) | /common-rules-v200.css | /scoped-rules-v202.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(19) | /scoped-rules-v202.css | /preview-v217.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(20) | /preview-v217.css | /preview-v217-r2.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(21) | /preview-v217-r2.css | /ordinary-evidence-v222.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(22) | /ordinary-evidence-v222.css | /translation-v227.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(23) | /translation-v227.css | /release-polish.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(24) | /release-polish.css | /w7-header.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(25) | /w7-header.css | /assets/affiliate-featured.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(26) | /assets/affiliate-featured.css | /assets/detail-report-fold.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(27) | /assets/detail-report-fold.css | /assets/compact-disclosures.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(28) | /assets/compact-disclosures.css | /assets/header-x-link-20261017.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(29) | /assets/header-x-link-20261017.css | /assets/footer-reference-20261018.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(30) | /assets/footer-reference-20261018.css | /assets/company-links-B2-20261021.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(31) | /assets/company-links-B2-20261021.css | /assets/method-pill-r20261021.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(32) | /assets/method-pill-r20261021.css | /assets/enko-fit-r20261021v3.css |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(33) | /assets/enko-fit-r20261021v3.css | /assets/provider-coupon-ja-20261019.css?v=1 |
| `en/companies/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(34) | /assets/provider-coupon-ja-20261019.css?v=1 | /assets/provider-offer-pr-marker-20261129.css |
| `en/companies/rzr-funded/index.html` | script | <script> の中身が変更（1ブロック） | script | — | --- ⏎+++ ⏎@@ -55 +55,2 @@⏎ ⏎+ |
| `en/guides/fundedhive/index.html` | text | 文言の追加 | …iv.hero:nth-of-type(2) > div:nth-of-type(1) > div.af-cta.af-guide-placement:nth-of-type(2) | — | PRLink to the official site. |
| `en/guides/fundedhive/index.html` | text | 文言の削除 | …iv.hero:nth-of-type(2) > div:nth-of-type(1) > div.af-cta.af-guide-placement:nth-of-type(2) | Link to the official site. | — |
| `en/guides/fundedhive/index.html` | text | 文言の追加 | … > main > div.wrap.layout:nth-of-type(2) > article.article > div.af-cta.af-guide-placement | — | PRLink to the official site. |
| `en/guides/fundedhive/index.html` | text | 文言の削除 | … > main > div.wrap.layout:nth-of-type(2) > article.article > div.af-cta.af-guide-placement | Link to the official site. | — |
| `en/guides/fundedhive/index.html` | text | 文言の変更 | …> main > div.wrap.layout:nth-of-type(2) > article.article > section.end-cta:nth-of-type(9) | Visit the official site ↗See reviews, scoring basis and detailed rules → | Visit the official site ↗PRSee reviews, scoring basis and detailed rules → |
| `en/guides/fundedhive/index.html` | text | 文言の変更 | html > body > main > div.wrap.layout:nth-of-type(2) > aside.side | FundedHiveVisit the official site ↗See reviews and ratings | FundedHiveVisit the official site ↗PRSee reviews and ratings |
| `en/guides/fundedhive/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(2) | — | <link href="https://propchecklab.com/guides/fundedhive/" hreflang="ja" rel="alternate"/> |
| `en/guides/fundedhive/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(3) | — | <link href="https://propchecklab.com/en/guides/fundedhive/" hreflang="en" rel="alternate"/> |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(4) | https://propchecklab.com/guides/fundedhive/ | https://propchecklab.com/ko/guides/fundedhive/ |
| `en/guides/fundedhive/index.html` | attr | 属性 hreflang の変更 | html > head > link:nth-of-type(4) | ja | ko |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(5) | https://propchecklab.com/en/guides/fundedhive/ | https://propchecklab.com/guides/fundedhive/ |
| `en/guides/fundedhive/index.html` | attr | 属性 hreflang の変更 | html > head > link:nth-of-type(5) | en | x-default |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(6) | https://propchecklab.com/ko/guides/fundedhive/ | /favicon.ico |
| `en/guides/fundedhive/index.html` | attr | 属性 hreflang の変更 | html > head > link:nth-of-type(6) | ko | — |
| `en/guides/fundedhive/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(6) | alternate | icon |
| `en/guides/fundedhive/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(6) | — | 48x48 |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(7) | https://propchecklab.com/guides/fundedhive/ | /favicon-32.png |
| `en/guides/fundedhive/index.html` | attr | 属性 hreflang の変更 | html > head > link:nth-of-type(7) | x-default | — |
| `en/guides/fundedhive/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(7) | alternate | icon |
| `en/guides/fundedhive/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(7) | — | 32x32 |
| `en/guides/fundedhive/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(7) | — | image/png |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(8) | /favicon.ico | /favicon-16.png |
| `en/guides/fundedhive/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(8) | 48x48 | 16x16 |
| `en/guides/fundedhive/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(8) | — | image/png |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(9) | /favicon-32.png | /apple-touch-icon.png |
| `en/guides/fundedhive/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(9) | icon | apple-touch-icon |
| `en/guides/fundedhive/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(9) | 32x32 | 180x180 |
| `en/guides/fundedhive/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(9) | image/png | — |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(10) | /favicon-16.png | /guides/guides.css |
| `en/guides/fundedhive/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(10) | icon | stylesheet |
| `en/guides/fundedhive/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(10) | 16x16 | — |
| `en/guides/fundedhive/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(10) | image/png | — |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(11) | /apple-touch-icon.png | /guides/guide-visuals.css |
| `en/guides/fundedhive/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(11) | apple-touch-icon | stylesheet |
| `en/guides/fundedhive/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(11) | 180x180 | — |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(12) | /guides/guides.css | /assets/affiliate-featured.css |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(13) | /guides/guide-visuals.css | /assets/compact-disclosures.css |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(14) | /assets/affiliate-featured.css | /assets/ui-approved-fundedhive-20261012.css |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(15) | /assets/compact-disclosures.css | /assets/header-x-link-20261017.css |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(16) | /assets/ui-approved-fundedhive-20261012.css | /assets/header-ja-guides-20261019.css |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(17) | /assets/header-x-link-20261017.css | /assets/footer-reference-20261018.css |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(18) | /assets/header-ja-guides-20261019.css | /assets/guide-back-btn-20261019.css |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(19) | /assets/footer-reference-20261018.css | /assets/guide-pr-marker-20261129.css |
| `en/guides/fundedhive/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(20) | /assets/guide-back-btn-20261019.css | /assets/guide-coupon-pr-marker-20261130.css |
| `en/guides/fundedhive/index.html` | structure | 要素の追加 <small> | …type(1) > div.af-cta.af-guide-placement:nth-of-type(2) > small.af-pr-marker:nth-of-type(1) | — | <small class="af-pr-marker">PR</small> |
| `en/guides/fundedhive/index.html` | structure | 要素の追加 <small> | …e(2) > article.article > div.af-cta.af-guide-placement > small.af-pr-marker:nth-of-type(1) | — | <small class="af-pr-marker">PR</small> |
| `en/guides/fundedhive/index.html` | structure | 要素の追加 <small> | …out:nth-of-type(2) > article.article > section.end-cta:nth-of-type(9) > small.af-pr-marker | — | <small class="af-pr-marker">PR</small> |
| `en/guides/fundedhive/index.html` | structure | 要素の追加 <small> | html > body > main > div.wrap.layout:nth-of-type(2) > aside.side > small.af-pr-marker | — | <small class="af-pr-marker">PR</small> |
| `en/guides/hypernova/index.html` | text | 文言の追加 | …:nth-of-type(2) > article.article > section.end-cta:nth-of-type(6) > p.note:nth-of-type(3) | — | Referral link. Check discounts, purchase amount and applicable rules on the final screen. |
| `en/guides/hypernova/index.html` | structure | 要素の追加 <p> | …:nth-of-type(2) > article.article > section.end-cta:nth-of-type(6) > p.note:nth-of-type(3) | — | <p class="note">Referral link. Check discounts, purchase amount and applicable rules on the final screen.</p> |
| `en/guides/hypernova/index.html` | css | CSSルールの削除 | <style> .af-cta.af-guide-placement | {"padding": "0", "border": "0", "background": "transparent"} | — |
| `en/guides/propr/index.html` | text | 文言の追加 | …iv.hero:nth-of-type(2) > div:nth-of-type(1) > div.af-cta.af-guide-placement:nth-of-type(2) | — | PR |
| `en/guides/propr/index.html` | text | 文言の追加 | … > main > div.wrap.layout:nth-of-type(2) > article.article > div.af-cta.af-guide-placement | — | PR |
| `en/guides/propr/index.html` | text | 文言の変更 | …> main > div.wrap.layout:nth-of-type(2) > article.article > section.end-cta:nth-of-type(6) | Sign up ↗See reviews, scoring basis and detailed rules → | PRSign up ↗See reviews, scoring basis and detailed rules → |
| `en/guides/propr/index.html` | text | 文言の変更 | …:nth-of-type(2) > article.article > section.end-cta:nth-of-type(6) > p.note:nth-of-type(3) | ProprSign up ↗See reviews and ratings | Referral link. Check discounts, purchase amount and applicable rules on the final screen. |
| `en/guides/propr/index.html` | text | 文言の追加 | html > body > main > div.wrap.layout:nth-of-type(2) > aside.side | — | ProprPRSign up ↗See reviews and ratings |
| `en/guides/propr/index.html` | text | 文言の削除 | html > body > main > div.wrap.layout:nth-of-type(2) > aside.side > p:nth-of-type(2) | The operator may receive a commission when you sign up through a referral link. | — |
| `en/guides/propr/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(2) | — | <link href="https://propchecklab.com/guides/propr/" hreflang="ja" rel="alternate"/> |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(3) | https://propchecklab.com/guides/propr/ | https://propchecklab.com/en/guides/propr/ |
| `en/guides/propr/index.html` | attr | 属性 hreflang の変更 | html > head > link:nth-of-type(3) | ja | en |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(4) | https://propchecklab.com/en/guides/propr/ | https://propchecklab.com/ko/guides/propr/ |
| `en/guides/propr/index.html` | attr | 属性 hreflang の変更 | html > head > link:nth-of-type(4) | en | ko |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(5) | https://propchecklab.com/ko/guides/propr/ | https://propchecklab.com/guides/propr/ |
| `en/guides/propr/index.html` | attr | 属性 hreflang の変更 | html > head > link:nth-of-type(5) | ko | x-default |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(6) | https://propchecklab.com/guides/propr/ | /favicon.ico |
| `en/guides/propr/index.html` | attr | 属性 hreflang の変更 | html > head > link:nth-of-type(6) | x-default | — |
| `en/guides/propr/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(6) | alternate | icon |
| `en/guides/propr/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(6) | — | 48x48 |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(7) | /favicon.ico | /favicon-32.png |
| `en/guides/propr/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(7) | 48x48 | 32x32 |
| `en/guides/propr/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(7) | — | image/png |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(8) | /favicon-32.png | /favicon-16.png |
| `en/guides/propr/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(8) | 32x32 | 16x16 |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(9) | /favicon-16.png | /apple-touch-icon.png |
| `en/guides/propr/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(9) | icon | apple-touch-icon |
| `en/guides/propr/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(9) | 16x16 | 180x180 |
| `en/guides/propr/index.html` | attr | 属性 type の変更 | html > head > link:nth-of-type(9) | image/png | — |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(10) | /apple-touch-icon.png | /guides/guides.css |
| `en/guides/propr/index.html` | attr | 属性 rel の変更 | html > head > link:nth-of-type(10) | apple-touch-icon | stylesheet |
| `en/guides/propr/index.html` | attr | 属性 sizes の変更 | html > head > link:nth-of-type(10) | 180x180 | — |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(11) | /guides/guides.css | /guides/guide-visuals.css |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(12) | /guides/guide-visuals.css | /assets/affiliate-featured.css |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(13) | /assets/affiliate-featured.css | /assets/compact-disclosures.css |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(14) | /assets/compact-disclosures.css | /assets/header-x-link-20261017.css |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(15) | /assets/header-x-link-20261017.css | /assets/header-ja-guides-20261019.css |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(16) | /assets/header-ja-guides-20261019.css | /assets/footer-reference-20261018.css |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(17) | /assets/footer-reference-20261018.css | /assets/guide-back-btn-20261019.css |
| `en/guides/propr/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(18) | /assets/guide-back-btn-20261019.css | /assets/guide-pr-marker-20261129.css |
| `en/guides/propr/index.html` | structure | 要素の追加 <small> | …) > div:nth-of-type(1) > div.af-cta.af-guide-placement:nth-of-type(2) > small.af-pr-marker | — | <small class="af-pr-marker">PR</small> |
| `en/guides/propr/index.html` | structure | 要素の追加 <small> | …yout:nth-of-type(2) > article.article > div.af-cta.af-guide-placement > small.af-pr-marker | — | <small class="af-pr-marker">PR</small> |
| `en/guides/propr/index.html` | structure | 要素の追加 <small> | …out:nth-of-type(2) > article.article > section.end-cta:nth-of-type(6) > small.af-pr-marker | — | <small class="af-pr-marker">PR</small> |
| `en/guides/propr/index.html` | structure | 要素の追加 <p> | …:nth-of-type(2) > article.article > section.end-cta:nth-of-type(6) > p.note:nth-of-type(3) | — | <p class="note">Referral link. Check discounts, purchase amount and applicable rules on the final screen.</p> |
| `en/guides/propr/index.html` | structure | 要素の追加 <small> | html > body > main > div.wrap.layout:nth-of-type(2) > aside.side > small.af-pr-marker | — | <small class="af-pr-marker">PR</small> |
| `en/guides/propr/index.html` | structure | 要素の削除 <p> | html > body > main > div.wrap.layout:nth-of-type(2) > aside.side > p:nth-of-type(2) | <p>The operator may receive a commission when you sign up through a referral link.</p> | — |
| `en/guides/rzr-funded/index.html` | text | 文言の変更 | …iv.hero:nth-of-type(2) > div:nth-of-type(1) > div.af-cta.af-guide-placement:nth-of-type(2) | Buy ↗ | PR |
| `en/guides/rzr-funded/index.html` | text | 文言の追加 | …-of-type(1) > div.af-cta.af-guide-placement:nth-of-type(2) > div.af-buttons:nth-of-type(1) | — | Sign up ↗ |
| `en/guides/rzr-funded/index.html` | text | 文言の削除 | …iv.hero:nth-of-type(2) > div:nth-of-type(1) > div.af-cta.af-guide-placement:nth-of-type(2) | Referral link. Check the application terms on the official site. | — |
| `en/guides/rzr-funded/index.html` | text | 文言の変更 | … > main > div.wrap.layout:nth-of-type(2) > article.article > div.af-cta.af-guide-placement | Buy ↗ | PR |
| `en/guides/rzr-funded/index.html` | text | 文言の追加 | …-type(2) > article.article > div.af-cta.af-guide-placement > div.af-buttons:nth-of-type(1) | — | Sign up ↗ |
| `en/guides/rzr-funded/index.html` | text | 文言の削除 | … > main > div.wrap.layout:nth-of-type(2) > article.article > div.af-cta.af-guide-placement | Referral link. Check the application terms on the official site. | — |
| `en/guides/rzr-funded/index.html` | text | 文言の変更 | … main > div.wrap.layout:nth-of-type(2) > article.article > section.end-cta:nth-of-type(10) | Buy ↗See reviews, scoring basis and detailed rules → | PRSign up ↗See reviews, scoring basis and detailed rules → |
| `en/guides/rzr-funded/index.html` | text | 文言の変更 | html > body > main > div.wrap.layout:nth-of-type(2) > aside.side | RZR FundedBuy ↗See reviews and ratings | RZR FundedPRSign up ↗See reviews and ratings |
| `en/guides/rzr-funded/index.html` | text | 文言の削除 | html > body > main > div.wrap.layout:nth-of-type(2) > aside.side > p:nth-of-type(2) | Links to the official site are referral links. | — |
| `en/guides/rzr-funded/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(2) | — | <link href="https://propchecklab.com/guides/rzr-funded/" hreflang="ja" rel="alternate"/> |
| `en/guides/rzr-funded/index.html` | structure | 要素の追加 <link> | html > head > link:nth-of-type(3) | — | <link href="https://propchecklab.com/en/guides/rzr-funded/" hreflang="en" rel="alternate"/> |
| `en/guides/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(4) | https://propchecklab.com/guides/rzr-funded/ | https://propchecklab.com/ko/guides/rzr-funded/ |
| `en/guides/rzr-funded/index.html` | attr | 属性 hreflang の変更 | html > head > link:nth-of-type(4) | ja | ko |
| `en/guides/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(5) | https://propchecklab.com/en/guides/rzr-funded/ | https://propchecklab.com/guides/rzr-funded/ |
| `en/guides/rzr-funded/index.html` | attr | 属性 hreflang の変更 | html > head > link:nth-of-type(5) | en | x-default |
| `en/guides/rzr-funded/index.html` | attr | 属性 href の変更 | html > head > link:nth-of-type(6) | https://propchecklab.com/ko/guides/rzr-funded/ | /favicon.ico |
…ほか 687 件（report.json 参照）

## 7. 参考情報（60件）

| ファイル | 種別 | 内容 | 場所 | 変更前 | 変更後 |
|---|---|---|---|---|---|
| `companies/fundedhive-onchain/index.html` | visual | ページの高さが変化（1280px幅）: 3635→3683px | 1280px | 3635 | 3683 |
| `companies/fundedhive-onchain/index.html` | visual | ページの高さが変化（390px幅）: 6233→6284px | 390px | 6233 | 6284 |
| `companies/hypernova-onchain/index.html` | visual | ページの高さが変化（1280px幅）: 3616→3667px | 1280px | 3616 | 3667 |
| `companies/hypernova-onchain/index.html` | visual | ページの高さが変化（390px幅）: 6041→6092px | 390px | 6041 | 6092 |
| `companies/icfunded-fx-cfd/index.html` | visual | ページの高さが変化（390px幅）: 5456→5458px | 390px | 5456 | 5458 |
| `companies/propr-onchain/index.html` | visual | ページの高さが変化（1280px幅）: 3731→3779px | 1280px | 3731 | 3779 |
| `companies/propr-onchain/index.html` | visual | ページの高さが変化（390px幅）: 6511→6559px | 390px | 6511 | 6559 |
| `companies/rzr-funded/index.html` | visual | ページの高さが変化（1280px幅）: 3647→3695px | 1280px | 3647 | 3695 |
| `companies/rzr-funded/index.html` | visual | ページの高さが変化（390px幅）: 6277→6325px | 390px | 6277 | 6325 |
| `en/companies/fundedhive-onchain/index.html` | visual | ページの高さが変化（1280px幅）: 3746→3794px | 1280px | 3746 | 3794 |
| `en/companies/fundedhive-onchain/index.html` | visual | ページの高さが変化（390px幅）: 6677→6728px | 390px | 6677 | 6728 |
| `en/companies/hypernova-onchain/index.html` | visual | ページの高さが変化（1280px幅）: 3727→3778px | 1280px | 3727 | 3778 |
| `en/companies/hypernova-onchain/index.html` | visual | ページの高さが変化（390px幅）: 6385→6436px | 390px | 6385 | 6436 |
| `en/companies/icfunded-fx-cfd/index.html` | visual | ページの高さが変化（390px幅）: 5767→5770px | 390px | 5767 | 5770 |
| `en/companies/propr-onchain/index.html` | visual | ページの高さが変化（1280px幅）: 3681→3729px | 1280px | 3681 | 3729 |
| `en/companies/propr-onchain/index.html` | visual | ページの高さが変化（390px幅）: 6544→6592px | 390px | 6544 | 6592 |
| `en/companies/rzr-funded/index.html` | visual | ページの高さが変化（1280px幅）: 3706→3754px | 1280px | 3706 | 3754 |
| `en/companies/rzr-funded/index.html` | visual | ページの高さが変化（390px幅）: 6584→6632px | 390px | 6584 | 6632 |
| `en/guides/fundedhive/index.html` | visual | ページの高さが変化（1280px幅）: 13304→13380px | 1280px | 13304 | 13380 |
| `en/guides/fundedhive/index.html` | visual | ページの高さが変化（390px幅）: 18651→18727px | 390px | 18651 | 18727 |
| `en/guides/hypernova/index.html` | visual | ページの高さが変化（1280px幅）: 8813→8951px | 1280px | 8813 | 8951 |
| `en/guides/hypernova/index.html` | visual | ページの高さが変化（390px幅）: 12275→12434px | 390px | 12275 | 12434 |
| `en/guides/propr/index.html` | visual | ページの高さが変化（1280px幅）: 7365→7514px | 1280px | 7365 | 7514 |
| `en/guides/propr/index.html` | visual | ページの高さが変化（390px幅）: 10020→10190px | 390px | 10020 | 10190 |
| `en/guides/rzr-funded/index.html` | visual | ページの高さが変化（1280px幅）: 9989→10026px | 1280px | 9989 | 10026 |
| `en/guides/rzr-funded/index.html` | visual | ページの高さが変化（390px幅）: 13626→13663px | 390px | 13626 | 13663 |
| `en/index.html` | visual | ページの高さが変化（1280px幅）: 9889→9826px | 1280px | 9889 | 9826 |
| `en/index.html` | visual | ページの高さが変化（390px幅）: 8392→8318px | 390px | 8392 | 8318 |
| `guides/fundedhive/index.html` | visual | ページの高さが変化（1280px幅）: 12426→12502px | 1280px | 12426 | 12502 |
| `guides/fundedhive/index.html` | visual | ページの高さが変化（390px幅）: 16952→17028px | 390px | 16952 | 17028 |
| `guides/hypernova/index.html` | visual | ページの高さが変化（1280px幅）: 8285→8422px | 1280px | 8285 | 8422 |
| `guides/hypernova/index.html` | visual | ページの高さが変化（390px幅）: 11278→11407px | 390px | 11278 | 11407 |
| `guides/propr/index.html` | visual | ページの高さが変化（1280px幅）: 6962→7111px | 1280px | 6962 | 7111 |
| `guides/propr/index.html` | visual | ページの高さが変化（390px幅）: 9346→9487px | 390px | 9346 | 9487 |
| `guides/rzr-funded/index.html` | visual | ページの高さが変化（1280px幅）: 9443→9480px | 1280px | 9443 | 9480 |
| `guides/rzr-funded/index.html` | visual | ページの高さが変化（390px幅）: 12115→12152px | 390px | 12115 | 12152 |
| `index.html` | visual | ページの高さが変化（1280px幅）: 8838→8775px | 1280px | 8838 | 8775 |
| `index.html` | visual | ページの高さが変化（390px幅）: 8121→8047px | 390px | 8121 | 8047 |
| `ko/companies/fundedhive-onchain/index.html` | visual | ページの高さが変化（1280px幅）: 3635→3683px | 1280px | 3635 | 3683 |
| `ko/companies/fundedhive-onchain/index.html` | visual | ページの高さが変化（390px幅）: 6049→6100px | 390px | 6049 | 6100 |
| `ko/companies/hypernova-onchain/index.html` | visual | ページの高さが変化（1280px幅）: 3616→3667px | 1280px | 3616 | 3667 |
| `ko/companies/hypernova-onchain/index.html` | visual | ページの高さが変化（390px幅）: 5878→5929px | 390px | 5878 | 5929 |
| `ko/companies/icfunded-fx-cfd/index.html` | visual | ページの高さが変化（390px幅）: 5284→5287px | 390px | 5284 | 5287 |
| `ko/companies/propr-onchain/index.html` | visual | ページの高さが変化（1280px幅）: 3708→3756px | 1280px | 3708 | 3756 |
| `ko/companies/propr-onchain/index.html` | visual | ページの高さが変化（390px幅）: 6312→6360px | 390px | 6312 | 6360 |
| `ko/companies/rzr-funded/index.html` | visual | ページの高さが変化（1280px幅）: 3635→3683px | 1280px | 3635 | 3683 |
| `ko/companies/rzr-funded/index.html` | visual | ページの高さが変化（390px幅）: 6051→6099px | 390px | 6051 | 6099 |
| `ko/guides/fundedhive/index.html` | visual | ページの高さが変化（1280px幅）: 12288→12364px | 1280px | 12288 | 12364 |
| `ko/guides/fundedhive/index.html` | visual | ページの高さが変化（390px幅）: 16355→16431px | 390px | 16355 | 16431 |
| `ko/guides/hypernova/index.html` | visual | ページの高さが変化（1280px幅）: 8208→8345px | 1280px | 8208 | 8345 |
| `ko/guides/hypernova/index.html` | visual | ページの高さが変化（390px幅）: 10831→10960px | 390px | 10831 | 10960 |
| `ko/guides/propr/index.html` | visual | ページの高さが変化（1280px幅）: 6885→7034px | 1280px | 6885 | 7034 |
| `ko/guides/propr/index.html` | visual | ページの高さが変化（390px幅）: 9207→9349px | 390px | 9207 | 9349 |
| `ko/guides/rzr-funded/index.html` | visual | ページの高さが変化（1280px幅）: 9266→9302px | 1280px | 9266 | 9302 |
| `ko/guides/rzr-funded/index.html` | visual | ページの高さが変化（390px幅）: 11874→11911px | 390px | 11874 | 11911 |
| `ko/index.html` | visual | ページの高さが変化（1280px幅）: 8833→8770px | 1280px | 8833 | 8770 |
| `ko/index.html` | visual | ページの高さが変化（390px幅）: 7996→7922px | 390px | 7996 | 7922 |
| `index.html` | data | 比較表の行数・業者数が本番と同じ（candidate・10状態、例 {'rows': 64, 'firms': 31}） | #comparison-table | — | — |
| `en/index.html` | data | 比較表の行数・業者数が本番と同じ（candidate・7状態、例 {'rows': 64, 'firms': 31}） | #comparison-table | — | — |
| `ko/index.html` | data | 比較表の行数・業者数が本番と同じ（candidate・7状態、例 {'rows': 64, 'firms': 31}） | #comparison-table | — | — |

## 8. 見た目の差分（ヘッドレスChromium）

- `companies/fundedhive-onchain/index.html` 1280px: 変化画素 13740 / 変化領域 64（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3635→3683 / 差分画像 `guard/screenshots/companies__fundedhive-onchain__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/fundedhive-onchain/index.html` 390px: 変化画素 40462 / 変化領域 229（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6233→6284 / 差分画像 `guard/screenshots/companies__fundedhive-onchain__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/fundora-fx-cfd/index.html` 1280px: 変化画素 152 / 変化領域 1（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3394→3394 / 差分画像 `guard/screenshots/companies__fundora-fx-cfd__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/fundora-fx-cfd/index.html` 390px: 変化画素 2178 / 変化領域 2（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 5791→5791 / 差分画像 `guard/screenshots/companies__fundora-fx-cfd__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/hypernova-onchain/index.html` 1280px: 変化画素 35740 / 変化領域 143（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3616→3667 / 差分画像 `guard/screenshots/companies__hypernova-onchain__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/hypernova-onchain/index.html` 390px: 変化画素 36715 / 変化領域 241（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6041→6092 / 差分画像 `guard/screenshots/companies__hypernova-onchain__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/icfunded-fx-cfd/index.html` 1280px: 変化画素 5686 / 変化領域 1（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3217→3217 / 差分画像 `guard/screenshots/companies__icfunded-fx-cfd__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/icfunded-fx-cfd/index.html` 390px: 変化画素 42428 / 変化領域 164（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 5456→5458 / 差分画像 `guard/screenshots/companies__icfunded-fx-cfd__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/monetafunded-fx-cfd/index.html` 1280px: 変化画素 5886 / 変化領域 1（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3479→3479 / 差分画像 `guard/screenshots/companies__monetafunded-fx-cfd__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/monetafunded-fx-cfd/index.html` 390px: 変化画素 2787 / 変化領域 4（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 5950→5950 / 差分画像 `guard/screenshots/companies__monetafunded-fx-cfd__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/propr-onchain/index.html` 1280px: 変化画素 15544 / 変化領域 84（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3731→3779 / 差分画像 `guard/screenshots/companies__propr-onchain__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/propr-onchain/index.html` 390px: 変化画素 7109 / 変化領域 65（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6511→6559 / 差分画像 `guard/screenshots/companies__propr-onchain__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/rzr-funded/index.html` 1280px: 変化画素 15662 / 変化領域 62（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3647→3695 / 差分画像 `guard/screenshots/companies__rzr-funded__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `companies/rzr-funded/index.html` 390px: 変化画素 6903 / 変化領域 30（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6277→6325 / 差分画像 `guard/screenshots/companies__rzr-funded__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/fundedhive-onchain/index.html` 1280px: 変化画素 2628 / 変化領域 56（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3746→3794 / 差分画像 `guard/screenshots/en__companies__fundedhive-onchain__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/fundedhive-onchain/index.html` 390px: 変化画素 47143 / 変化領域 300（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6677→6728 / 差分画像 `guard/screenshots/en__companies__fundedhive-onchain__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/fundora-fx-cfd/index.html` 1280px: 変化画素 150 / 変化領域 1（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3446→3446 / 差分画像 `guard/screenshots/en__companies__fundora-fx-cfd__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/fundora-fx-cfd/index.html` 390px: 変化画素 1831 / 変化領域 2（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6164→6164 / 差分画像 `guard/screenshots/en__companies__fundora-fx-cfd__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/hypernova-onchain/index.html` 1280px: 変化画素 55504 / 変化領域 171（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3727→3778 / 差分画像 `guard/screenshots/en__companies__hypernova-onchain__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/hypernova-onchain/index.html` 390px: 変化画素 38464 / 変化領域 236（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6385→6436 / 差分画像 `guard/screenshots/en__companies__hypernova-onchain__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/icfunded-fx-cfd/index.html` 1280px: 変化画素 5408 / 変化領域 1（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3269→3269 / 差分画像 `guard/screenshots/en__companies__icfunded-fx-cfd__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/icfunded-fx-cfd/index.html` 390px: 変化画素 33944 / 変化領域 169（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 5767→5770 / 差分画像 `guard/screenshots/en__companies__icfunded-fx-cfd__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/monetafunded-fx-cfd/index.html` 1280px: 変化画素 6230 / 変化領域 1（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3561→3561 / 差分画像 `guard/screenshots/en__companies__monetafunded-fx-cfd__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/monetafunded-fx-cfd/index.html` 390px: 変化画素 2487 / 変化領域 4（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6372→6372 / 差分画像 `guard/screenshots/en__companies__monetafunded-fx-cfd__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/propr-onchain/index.html` 1280px: 変化画素 4951 / 変化領域 41（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3681→3729 / 差分画像 `guard/screenshots/en__companies__propr-onchain__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/propr-onchain/index.html` 390px: 変化画素 8151 / 変化領域 60（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6544→6592 / 差分画像 `guard/screenshots/en__companies__propr-onchain__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/rzr-funded/index.html` 1280px: 変化画素 9315 / 変化領域 31（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3706→3754 / 差分画像 `guard/screenshots/en__companies__rzr-funded__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/companies/rzr-funded/index.html` 390px: 変化画素 6155 / 変化領域 43（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6584→6632 / 差分画像 `guard/screenshots/en__companies__rzr-funded__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/guides/fundedhive/index.html` 1280px: 変化画素 130574 / 変化領域 53（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 13304→13380 / 差分画像 `guard/screenshots/en__guides__fundedhive__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/guides/fundedhive/index.html` 390px: 変化画素 1084 / 変化領域 19（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 18651→18727 / 差分画像 `guard/screenshots/en__guides__fundedhive__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/guides/hypernova/index.html` 1280px: 変化画素 65451 / 変化領域 25（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 8813→8951 / 差分画像 `guard/screenshots/en__guides__hypernova__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/guides/hypernova/index.html` 390px: 変化画素 56925 / 変化領域 22（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 12275→12434 / 差分画像 `guard/screenshots/en__guides__hypernova__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/guides/propr/index.html` 1280px: 変化画素 117486 / 変化領域 48（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 7365→7514 / 差分画像 `guard/screenshots/en__guides__propr__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/guides/propr/index.html` 390px: 変化画素 26130 / 変化領域 24（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 10020→10190 / 差分画像 `guard/screenshots/en__guides__propr__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/guides/rzr-funded/index.html` 1280px: 変化画素 331595 / 変化領域 176（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 9989→10026 / 差分画像 `guard/screenshots/en__guides__rzr-funded__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/guides/rzr-funded/index.html` 390px: 変化画素 67296 / 変化領域 208（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 13626→13663 / 差分画像 `guard/screenshots/en__guides__rzr-funded__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/index.html` 1280px: 変化画素 109187 / 変化領域 83（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 9889→9826 / 差分画像 `guard/screenshots/en__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `en/index.html` 390px: 変化画素 5339 / 変化領域 18（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 8392→8318 / 差分画像 `guard/screenshots/en__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `guides/fundedhive/index.html` 1280px: 変化画素 151620 / 変化領域 40（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 12426→12502 / 差分画像 `guard/screenshots/guides__fundedhive__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `guides/fundedhive/index.html` 390px: 変化画素 7383 / 変化領域 21（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 16952→17028 / 差分画像 `guard/screenshots/guides__fundedhive__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `guides/hypernova/index.html` 1280px: 変化画素 87957 / 変化領域 27（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 8285→8422 / 差分画像 `guard/screenshots/guides__hypernova__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `guides/hypernova/index.html` 390px: 変化画素 43464 / 変化領域 30（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 11278→11407 / 差分画像 `guard/screenshots/guides__hypernova__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `guides/propr/index.html` 1280px: 変化画素 88147 / 変化領域 42（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6962→7111 / 差分画像 `guard/screenshots/guides__propr__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `guides/propr/index.html` 390px: 変化画素 17330 / 変化領域 34（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 9346→9487 / 差分画像 `guard/screenshots/guides__propr__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `guides/rzr-funded/index.html` 1280px: 変化画素 247631 / 変化領域 167（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 9443→9480 / 差分画像 `guard/screenshots/guides__rzr-funded__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `guides/rzr-funded/index.html` 390px: 変化画素 51686 / 変化領域 169（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 12115→12152 / 差分画像 `guard/screenshots/guides__rzr-funded__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `index.html` 1280px: 変化画素 103894 / 変化領域 90（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 8838→8775 / 差分画像 `guard/screenshots/index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `index.html` 390px: 変化画素 6817 / 変化領域 15（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 8121→8047 / 差分画像 `guard/screenshots/index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/fundedhive-onchain/index.html` 1280px: 変化画素 12970 / 変化領域 64（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3635→3683 / 差分画像 `guard/screenshots/ko__companies__fundedhive-onchain__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/fundedhive-onchain/index.html` 390px: 変化画素 40211 / 変化領域 193（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6049→6100 / 差分画像 `guard/screenshots/ko__companies__fundedhive-onchain__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/fundora-fx-cfd/index.html` 1280px: 変化画素 152 / 変化領域 1（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3394→3394 / 差分画像 `guard/screenshots/ko__companies__fundora-fx-cfd__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/fundora-fx-cfd/index.html` 390px: 変化画素 1794 / 変化領域 2（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 5633→5633 / 差分画像 `guard/screenshots/ko__companies__fundora-fx-cfd__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/hypernova-onchain/index.html` 1280px: 変化画素 33869 / 変化領域 163（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3616→3667 / 差分画像 `guard/screenshots/ko__companies__hypernova-onchain__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/hypernova-onchain/index.html` 390px: 変化画素 31528 / 変化領域 188（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 5878→5929 / 差分画像 `guard/screenshots/ko__companies__hypernova-onchain__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/icfunded-fx-cfd/index.html` 1280px: 変化画素 5522 / 変化領域 1（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3217→3217 / 差分画像 `guard/screenshots/ko__companies__icfunded-fx-cfd__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/icfunded-fx-cfd/index.html` 390px: 変化画素 35096 / 変化領域 226（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 5284→5287 / 差分画像 `guard/screenshots/ko__companies__icfunded-fx-cfd__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/monetafunded-fx-cfd/index.html` 1280px: 変化画素 5917 / 変化領域 1（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3479→3479 / 差分画像 `guard/screenshots/ko__companies__monetafunded-fx-cfd__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/monetafunded-fx-cfd/index.html` 390px: 変化画素 2359 / 変化領域 4（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 5752→5752 / 差分画像 `guard/screenshots/ko__companies__monetafunded-fx-cfd__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/propr-onchain/index.html` 1280px: 変化画素 12906 / 変化領域 54（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3708→3756 / 差分画像 `guard/screenshots/ko__companies__propr-onchain__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/propr-onchain/index.html` 390px: 変化画素 4608 / 変化領域 27（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6312→6360 / 差分画像 `guard/screenshots/ko__companies__propr-onchain__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/rzr-funded/index.html` 1280px: 変化画素 14090 / 変化領域 63（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 3635→3683 / 差分画像 `guard/screenshots/ko__companies__rzr-funded__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/companies/rzr-funded/index.html` 390px: 変化画素 4701 / 変化領域 36（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6051→6099 / 差分画像 `guard/screenshots/ko__companies__rzr-funded__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/guides/fundedhive/index.html` 1280px: 変化画素 157677 / 変化領域 63（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 12288→12364 / 差分画像 `guard/screenshots/ko__guides__fundedhive__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/guides/fundedhive/index.html` 390px: 変化画素 6441 / 変化領域 41（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 16355→16431 / 差分画像 `guard/screenshots/ko__guides__fundedhive__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/guides/hypernova/index.html` 1280px: 変化画素 54531 / 変化領域 29（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 8208→8345 / 差分画像 `guard/screenshots/ko__guides__hypernova__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/guides/hypernova/index.html` 390px: 変化画素 41812 / 変化領域 27（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 10831→10960 / 差分画像 `guard/screenshots/ko__guides__hypernova__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/guides/propr/index.html` 1280px: 変化画素 62629 / 変化領域 55（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 6885→7034 / 差分画像 `guard/screenshots/ko__guides__propr__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/guides/propr/index.html` 390px: 変化画素 17664 / 変化領域 31（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 9207→9349 / 差分画像 `guard/screenshots/ko__guides__propr__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/guides/rzr-funded/index.html` 1280px: 変化画素 181592 / 変化領域 159（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 9266→9302 / 差分画像 `guard/screenshots/ko__guides__rzr-funded__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/guides/rzr-funded/index.html` 390px: 変化画素 55847 / 変化領域 164（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 11874→11911 / 差分画像 `guard/screenshots/ko__guides__rzr-funded__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/index.html` 1280px: 変化画素 100391 / 変化領域 92（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 8833→8770 / 差分画像 `guard/screenshots/ko__index.html_1280_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）
- `ko/index.html` 390px: 変化画素 5230 / 変化領域 25（指示範囲外 0 / 周辺追従 0 / 1-4px揺れ 0） / 高さ 7996→7922 / 差分画像 `guard/screenshots/ko__index.html_390_diff.png`（赤=範囲外, 緑=指示範囲, 青=同じブロック内の追従, 黄=1-4px揺れ, 灰=再描画でも変わる不安定領域）

## 9. 参考（公開判定には使わない）

この節は報告専用です。判定（PASS/FAIL）・FAIL/WARN件数・終了コードには一切影響しません。

### 9-1. 主要ページの定点撮影（--core-pages）

- `guides/index.html` 1280px: 変化画素 0 / 変化領域 0 / 高さ 1749→1749 / 差分画像 `guard/core/screenshots/guides__index.html_1280_diff.png`
- `guides/index.html` 390px: 変化画素 0 / 変化領域 0 / 高さ 3351→3351 / 差分画像 `guard/core/screenshots/guides__index.html_390_diff.png`
- `articles/index.html` 1280px: 変化画素 74783 / 変化領域 1 / 高さ 2861→2861 / 差分画像 `guard/core/screenshots/articles__index.html_1280_diff.png`
- `articles/index.html` 390px: 変化画素 208981 / 変化領域 4 / 高さ 4682→4682 / 差分画像 `guard/core/screenshots/articles__index.html_390_diff.png`
- `companies/ftmo-fx-cfd/index.html` 1280px: 変化画素 0 / 変化領域 0 / 高さ 3382→3382 / 差分画像 `guard/core/screenshots/companies__ftmo-fx-cfd__index.html_1280_diff.png`
- `companies/ftmo-fx-cfd/index.html` 390px: 変化画素 0 / 変化領域 0 / 高さ 5713→5713 / 差分画像 `guard/core/screenshots/companies__ftmo-fx-cfd__index.html_390_diff.png`


---
種別: text=文言, bold=太字, color=色/背景/枠線, class=class属性, style=その他スタイル, attr=属性, structure=要素追加削除, css=CSSルール, script=JS, rollback=巻き戻し疑い, visual=画素差分
