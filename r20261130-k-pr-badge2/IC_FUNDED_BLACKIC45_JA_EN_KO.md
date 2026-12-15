# IC Funded 評価ページ 特典の対応表（ダブルチェック用）【K】PROPCHECK 2026-11-29

出典：IC Funded 公式 LinkedIn 投稿（2026-11-02）https://www.linkedin.com/posts/ic-funded_black-friday-came-early-from-november-activity-7523074556610138113-rm23
原文：「From November 2 through November 30, use code BLACKIC45 at checkout to get 45% off our 1-Step and 2-Step challenges.」
- 対象：公式の表現どおり「1-Step・2-Step のチャレンジ」（第三者サイトの「全チャレンジ・Instant も」は使わない）。
- 終了時刻・タイムゾーン：公式サイト（icfunded.com は JS 描画で本文を取れず）・公式 LinkedIn に記載なし → 時刻は作らず「11/30まで」。11/30（月）の曜日は 2026-11-30 で確認。
- 期限が過ぎても自動では消えない（approved-provider-offers の offers は固定で、期限の判定がない。TREAT40 が残っていたのと同じ）。

| 項目 | JA | EN | KO |
|---|---|---|---|
| コード | BLACKIC45 | BLACKIC45 | BLACKIC45 |
| 特典の文 | 1-Step・2-Stepのチャレンジ 45%OFF · 11/30（月）まで | 45%OFF 1-Step and 2-Step challenges · Until 11/30 | 1-Step·2-Step 챌린지 45%OFF · 11/30(월)까지 |
| 旧（TREAT40） | 全チャレンジ 40%OFF · 11/1（日）7:59まで（日本時間） | 40%OFF all challenges · Until 10/31 23:59 CET | 전 챌린지 40%OFF · 11/1(일) 7:59까지(한국 시간) |

- 文の形は旧文（「対象 割引 · 期限まで」）に合わせた。EN は旧文と同じ「NN%OFF 対象 · Until 日付」、KO は旧文と同じ「대상 NN%OFF · 날짜(요일)까지」。
- 変えたファイル：/assets/approved-provider-offers-20261129-ja.js（JA）・/assets/approved-provider-offers-enko-r20261129.js（EN/KO）。旧ファイルの写しで、IC Funded の1行だけ変更。読むのは companies/icfunded-fx-cfd/ の JA/EN/KO だけ。
