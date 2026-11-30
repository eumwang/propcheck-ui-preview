# r20261130-k-pr-badge5（【K】PROPCHECK、2026-11-30、確認版のみ・未公開）※ badge4 の内容（OK済み）＋下の 13
依頼：YAMAANさん 11/30（t191u〜t204u）。土台：本番 6b0ae3d2a74d76e63b52ad2e ＋ 確認版 r20261129-k-pr-badge（前回分はOKとのこと）。
1. Hypernova 記事（JA/EN/KO）：一番上・途中のボタンに RZR・Propr と同じ薄緑の枠（途中の箱は 13 で削除）（記事内 <style data-article-restore="hypernova"> の枠消しルール1行を削除）。
2. RZR 記事（JA/EN/KO）：ボタン4か所（上・途中・NEXT STEP・サイドバー。途中は 13 で削除）「購入する ↗→登録する ↗」「Buy ↗→Sign up ↗」「구매하기 ↗→가입하기 ↗」。
3. トップ31社比較表：PR を「公式HP ↗」の後ろへ（業者詳細 → | 公式HP ↗ | PR）。6社・スマホの複製リンクも。新ファイル comparison-pr-marker-20261130.css/.js。
4. FundedHive 評価ページ：上の「公式サイト ↗」横の PR を削除（特典横の PR は残す。下の登録ボタン枠の PR は 12 で削除）。
5. Hypernova・Propr 評価ページ：上の「公式サイト ↗」を同じページの「公式サイトで登録する ↗」と同じ紹介リンクにして PR。新ファイル provider-offer-pr-marker-20261130.js。
6. RZR 記事「人気No.1」ラベル：文字を濃く・太く・少し大きく、細い枠（新ファイル guide-popular-label-20261130.css）。
7. Propr・Hypernova 記事の NEXT STEP：RZR と同じ縦並びにし、ボタンの下に RZR と同じ注記（class="note"）を追加。FundedHive は変えない。
変えていない：RZR NEXT STEP の注記、BLACKIC45、既存の共有 JS/CSS。
8. FundedHive 記事（JA/EN/KO）：PR をボタンの上から「クーポンコード PONCHAI」枠のすぐ上へ（一番上・サイドバー・NEXT STEP の3か所）。すき間だけ新ファイル guide-coupon-pr-marker-20261130.css。（途中の No.05 の後ろの箱は 11 で削除）
9. トップ31社比較表：「比較データを開く ▾」の重複（持ち主のない2本）を見えなくする（本番でも発生。rank-delta-h20261123v77.js が ThinkCapital・Funded Trading Plus の行だけ消し、collapse-*.js が作った fold-footer が残るのが原因）。新ファイル comparison-fold-dedupe-20261130.js。
10. トップ31社比較表：新3社（Tradeify FX https://www.tradeifyfx.co/ ・Eightcap Challenges https://challenges.eightcap.com/ ・Upcomers https://www.upcomers.com/）に「公式HP ↗」（ふつうのURL、PRなし）。新ファイル comparison-official-new3-20261130.js。
11. FundedHive 記事（JA/EN/KO）：No.05 の後ろ（06 Classic 2STEP の前）の箱（PR・公式サイトを見る ↗・クーポンコード PONCHAI の枠・「公式サイトへのリンクです。」）を丸ごと削除（YAMAANさん t211u「箱ごと消して」）。
12. FundedHive 評価ページ（JA/EN/KO）：「紹介記事を読む → ／公式サイトで登録する ↗ ／公式サイトへのリンクです。」の枠（ページ上部 af-detail-top と一番下 af-detail-bottom の2つ）の左上の PR を外す。ボタン・注記・枠と「特典」横の PR は残す（YAMAANさん t215u・t216u・t217u）。共有 JS は上書きせず新ファイル provider-offer-pr-marker-20261130b.js に差し替え（20261130.js は使わない）。ほかの会社の PR は変えていない。
13. RZR・Propr・Hypernova 記事（JA/EN/KO）：記事の途中の「PR＋登録する ↗」の箱を丸ごと削除（各記事1つずつ。RZR は 04 Endurance 3STEP・人気No.1 の上で NEW35 のクーポン枠付き、Propr は 04 の見出しの前、Hypernova は 05 の見出しの前）。YAMAANさん t218u・t219u「記事の途中にはいらない」。一番上・サイドバー・NEXT STEP は残す。FundedHive の途中の箱は 11 で削除済み（確認のみ）。これで4記事とも途中のボタンの箱はなし。
