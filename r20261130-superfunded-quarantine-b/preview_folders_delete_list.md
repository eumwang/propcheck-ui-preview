# 削除対象の完全一致一覧（削除前）

記録時刻: 2026-11-30 21:07:49 JST
リポジトリ: eumwang/propcheck-ui-preview / HEAD 2198799
承認: PONCHAI 20:48 JST 本人が確認カードで「消してOK」（Prop情報収集の確認カード経由、DECISIONS 1106〜1107行）
方法: 通常の削除コミット（force push なし、履歴の書き換えなし）。前方一致の glob は使わない。

## 消す8フォルダ（トップレベル名の完全一致）

- `r20261123-weekly1122-v77c/`  …  1576 ファイル
- `r20261123-weekly1122-v77d/`  …  1617 ファイル
- `r20261123-weekly1122-v77e/`  …  1618 ファイル
- `r20261130-weekly1129/`  …  1613 ファイル
- `r20261130-weekly1129b/`  …  1620 ファイル
- `r20261130-weekly1129-badge5/`  …  1633 ファイル
- `r20261111-k-diagram-c2/`  …  1412 ファイル
- `r20261112-k-topmeta-c/`  …  1414 ファイル

合計: 12503 ファイル

## 残す（完全一致で存在を確認）

- `r20261130-weekly1129-badge5-noic45/`  …  1633 ファイル（残す）
- `r20261130-tangem-cyber/`  …  27 ファイル（残す）
- `r20261130-superfunded-quarantine/`  …  223 ファイル（残す）

## 前方一致で巻き込まないことの確認
- `r20261130-weekly1129` を消しても `r20261130-weekly1129b` と `r20261130-weekly1129-badge5` は別エントリとして扱う（後者2つも今回の対象なので別途、名前の完全一致で消す）。
- `r20261130-weekly1129-badge5` を消しても `r20261130-weekly1129-badge5-noic45` は残す。glob（`r20261130-weekly1129*` など）は使わない。

## 削除前のトップレベル一覧

- `.nojekyll`
- `r20261108-weekly34-v2`
- `r20261108-weekly34`
- `r20261111-borrowed-prop-enko-v2`
- `r20261111-borrowed-prop-enko`
- `r20261111-borrowed-prop-headerfix`
- `r20261111-borrowed-prop-ja-v2`
- `r20261111-borrowed-prop-ja`
- `r20261111-headerfix-listback`
- `r20261111-k-borrowed-nolink`
- `r20261111-k-diagram-c2`  ← 削除
- `r20261111-k-thumbs-b`
- `r20261111-k-thumbs-c`
- `r20261111-k-thumbs-d`
- `r20261111-k-thumbs`
- `r20261111-kp-crumb-align`
- `r20261111-pitfalls-restyle-v2`
- `r20261111-pitfalls-restyle`
- `r20261111-tradingcult-concern-enko`
- `r20261111-tradingcult-concern-ja`
- `r20261111-whatis-restyle-v2`
- `r20261111-whatis-restyle`
- `r20261112-k-topmeta-c`  ← 削除
- `r20261112-tradingcult-concern-box`
- `r20261122-blueberry-concern-box`
- `r20261123-weekly1122-v77c`  ← 削除
- `r20261123-weekly1122-v77d`  ← 削除
- `r20261123-weekly1122-v77e`  ← 削除
- `r20261125-k-art-borrowed-prop-enko`
- `r20261125-k-art-borrowed-prop`
- `r20261125-k-art-prop-rule-pitfalls-v2`
- `r20261125-k-art-prop-rule-pitfalls`
- `r20261125-k-art-propcheck-launch-enko`
- `r20261125-k-art-propcheck-launch`
- `r20261125-k-art-what-is-a-prop-firm-v2`
- `r20261125-k-art-what-is-a-prop-firm`
- `r20261125-k-guidemeta-a`
- `r20261125-k-guidemeta-b`
- `r20261126-enten-ja`
- `r20261126-enten-ja2`
- `r20261126-seo1`
- `r20261126-tangem-enko`
- `r20261126-tangem-ja`
- `r20261127-bfcoupons`
- `r20261127-bfcoupons2`
- `r20261127-seo2`
- `r20261127-seo2b`
- `r20261127-seo2c`
- `r20261127-survive-model-enko`
- `r20261127-survive-model-enko2`
- `r20261127-survive-model`
- `r20261127-survive-model10`
- `r20261127-survive-model2`
- `r20261127-survive-model3`
- `r20261127-survive-model4`
- `r20261127-survive-model5`
- `r20261127-survive-model6`
- `r20261127-survive-model7`
- `r20261127-survive-model8`
- `r20261127-survive-model9`
- `r20261127-tangem-code`
- `r20261127-tangem-highlight`
- `r20261127-tangem-thumb-enko`
- `r20261128-aivis`
- `r20261128-aivis2`
- `r20261128-aivis3`
- `r20261128-aivis4`
- `r20261129-k-pr-badge`
- `r20261130-k-pr-badge2`
- `r20261130-k-pr-badge3`
- `r20261130-k-pr-badge4`
- `r20261130-k-pr-badge5`
- `r20261130-superfunded-quarantine`  ← 残す（指定）
- `r20261130-tangem-cyber`  ← 残す（指定）
- `r20261130-weekly1129-badge5-noic45`  ← 残す（指定）
- `r20261130-weekly1129-badge5`  ← 削除
- `r20261130-weekly1129`  ← 削除
- `r20261130-weekly1129b`  ← 削除
