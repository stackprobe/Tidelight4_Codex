# 画像サイズ規格と制作記録

## 共通方針（今後の追加・修正にも適用）

**元画像を約90％に縮小して描画すると、ゲーム内の想定表示サイズになる寸法で保存します。** 画像サイズは「想定描画サイズ ÷ 0.9」で計算します。画面占有率を90％に変更する指示ではありません。基準はスマホの物理解像度ではなく、ゲーム内部の720×1280pxのCanvasです。

| 用途 | ゲーム内の想定描画サイズ | 保存する画像サイズ | 描画時の倍率 |
| --- | --- | --- | --- |
| 背景 | 720×1280px（画面全体） | 800×1422px | 約90％ |
| 通常倍率の立ち絵 | 高さ921.6px（画面高さの72％） | 高さ1024px。ミオ・レン・サヨは480×1024px | 90％ |

- 背景の高さは1280÷0.9＝1422.222…を整数に丸めて1422pxとします。現在の `cover` 描画では約90.014％で表示され、幅には整数丸め分のごく小さな見切れが生じます。
- 人物の幅は元の縦横比を保って決めます。整数のキャンバスへ収める際は必要最小限の透過余白を加え、顔や体型を引き伸ばしません。背景は構図を保って縮小し、比率の端数は中央のごく小さなトリミングで合わせます。
- 立ち絵の倍率 `visual.defaultScale` が1以外の場合、保存する高さは `round(1280 × 0.72 × defaultScale ÷ 0.9)` とします。通常は1を使います。
- 表情差分は同一人物の顔立ち・頭身・衣装・画風とキャンバス寸法を統一し、足元と画面内の大まかな位置を揃えます。感情に合う手の仕草、体の向き、首の傾き、衣服の形は変えて構いません。頭の位置や輪郭の完全一致、顔だけの合成は必須としません。透過PNGを維持し、全身画像として差し替えます。
- 生成・入手した画像が規格より大きい場合は、描き直さず寸法だけを整えてから配置します。小さい画像は拡大して寸法を満たすだけにせず、必要な解像度の元画像を用意します。
- 編集用 PNG は `assets-source/images/` に保存します。`DocRoot/images/` には同じ相対パスとベース名で実行用画像を出力します。背景は JPEG、立ち絵は透過 PNG です。手順は [画像の編集と出力](../development.md#画像の編集と出力)を参照してください。
- `node tools/validate.mjs` は背景の800×1422px、人物の想定倍率に対応した高さを検証し、規格外をエラーにします。表情差分の寸法違いも確認します。人物位置や画質は目視で確認します。
- Canvasの寸法や人物の描画高さの割合を将来変更する場合は、この規格・実画像・`tools/validate.mjs` の寸法基準も併せて更新します。ブラウザによる画面全体のCSS拡縮は、この内部描画倍率とは別です。

## 和風ファンタジー版の画像

背景2点は圧縮前の PNG を確認できなかったため、既存 JPEG をデコードした画素を編集用 PNG に保存しました。元の解像度や JPEG 圧縮で失われた情報は復元されません。画素が編集用 PNG と一致する間は既存 JPEG をそのまま使い、編集後は PNG から JPEG を書き出します。立ち絵の編集用 PNG は既存の規格寸法の透過 PNG を複製したものです。

| ファイル | 保存寸法 | 形式 |
| --- | --- | --- |
| DocRoot/images/town-morning.jpg | 800×1422px | JPEG |
| DocRoot/images/lighthouse-dusk.jpg | 800×1422px | JPEG |
| DocRoot/images/mio-normal.png | 480×1024px | 透過PNG |
| DocRoot/images/mio-smile.png | 480×1024px | 透過PNG |
| DocRoot/images/ren-normal.png | 480×1024px | 透過PNG |
| DocRoot/images/sayo-normal.png | 480×1024px | 透過PNG |

内蔵 ImageGen で全点を制作。ミオを基準に、レンはミオ、サヨはミオとレンを参照し、同じ水彩・鉛筆の画風、約7〜7.5頭身の成人の体格、和装に統一した。ミオは灯台の鍵、レンは海図と磁針盤、サヨは名札と小鈴で役割を表す。既存の通常・笑顔・背景の参照パスは維持し、サヨのPNGのみ追加した。

[最終生成プロンプトと差分処理](image-prompts.md)に各画像の指示・参照関係・保存先を記録した。[3人の立ち絵比較](characters-preview.png)と[ミオの通常・笑顔比較](mio-expressions-preview.png)は制作確認用であり、ゲームには読み込まない。

各人物の設定ページでは、現在の実行用画像を表情ごとに確認できる。[ミオ](characters/mio.md#立ち絵プレビュー)・[レン](characters/ren.md#立ち絵プレビュー)・[サヨ](characters/sayo.md#立ち絵プレビュー)

### サイズ調整

立ち絵の元画像は全点1024×1536px。縦横を同じ倍率（2/3）で高さ1024pxへ縮小し、左右の透過余白を整理して480px幅に配置した。人物を横に圧縮していない。頭部や草履を切らず、同一の座標変換を使用した。

背景の生成寸法は朝1051×1497px、夕1086×1448px。比率を保って縮小し、800×1422pxへトリミング。朝は中央、夕は灯楼の屋根を残すため右寄せで切り出した。朝の祠と石段、夕の帰船と灯楼が画面に残ることを確認した。背景は港と岬を描く共通の情景画として使い、灯室・記録小屋の細部は地の文で示す。

### 透過・位置・表情の確認

アルファ200超の輪郭範囲は、ミオ通常 y=9〜1014、レン y=7〜1017、サヨ y=8〜1016。通常絵3人の頭頂と足底の差を最大3pxに収めた。新しいミオ笑顔は x=61〜410、y=11〜1017。480×1024pxの透過PNGで、通常と同程度の全身サイズ・足元を維持する。背景に透明画素があり、輪郭がキャンバス端に接していないことを確認。頭身・同一人物らしさ・手の仕草・体の傾きは比較画像で目視確認した。

ミオの笑顔は、通常絵を参照して全身を描き直したポーズ差分。微笑みながら片手を軽く口元へ寄せ、胴体を少し斜めにする。袖や手、体の輪郭もポーズに合わせて変える。通常絵の口元だけを合成する旧方式は使用しない。同じ人物・頭身・衣装・画風・キャンバス寸法・足元の基準を保ち、感情に応じた姿勢の変化として見せる。

実行用の `images/mio-smile.png` を置き換えたため、既存の `smile` 指定で新しい全身ポーズへ切り替わる。画像切替は既存の全身クロスフェードを使用する。画像規格の検証と全10経路・236会話・280保存地点の再開テストを再実行し、いずれも成功した。

node tools/validate.mjs で全画像の規格と参照を検証。ブラウザの目視確認は内蔵ブラウザのローカル接続タイムアウト、Chromeの現在URL判定失敗で実施できなかった。画像単体と立ち絵比較の目視確認、および簡易DOM上の全経路・全会話の保存再開テストを実施した。

## 記録小屋の朝（part_031）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 |
| --- | --- | --- | --- |
| record_hut_morning | assets-source/images/record-hut-morning.png | DocRoot/images/record-hut-morning.jpg | 800×1422px・JPEG |

朝の港（DocRoot/images/town-morning.jpg）を参照して制作。戸口から差す朝の光と、帳面を広げる机、戸外の敷石を描いた背景。part_031 の第2場面で、戸口の光に便箋の写しを透かす場面に使う。

## 潮の祠と花壇への道（part_022）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 | 使用場面 |
| --- | --- | --- | --- | --- |
| tide_shrine_shelf_morning | assets-source/images/tide-shrine-shelf-morning.png | DocRoot/images/tide-shrine-shelf-morning.jpg | 800×1422px・JPEG | 潮の祠の内部。サヨが測量図の写しを受け取り、ここに預かる場面。 |
| tide_shrine_lane_morning | assets-source/images/tide-shrine-lane-morning.png | DocRoot/images/tide-shrine-lane-morning.jpg | 800×1422px・JPEG | 祠の戸口から、板塀の二つの切れ目と、脇窓の下から見える白い敷石を確かめる場面。 |
| flowerbed_wall_corner_morning | assets-source/images/flowerbed-wall-corner-morning.png | DocRoot/images/flowerbed-wall-corner-morning.jpg | 800×1422px・JPEG | 花壇の祠寄りの角。白い敷石が隠れる帰りの視点と、低い石壁の二つの欠き込みを調べる場面。 |

朝の港（DocRoot/images/town-morning.jpg）を3点の制作参照に使用し、祠の棚には記録小屋の朝（DocRoot/images/record-hut-morning.jpg）も参照に使用した。

## 坂の辻の夕暮れ（part_030）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 | 使用場面 |
| --- | --- | --- | --- | --- |
| slope_junction_dusk | assets-source/images/slope-junction-dusk.png | DocRoot/images/slope-junction-dusk.jpg | 800×1422px・JPEG | 冒頭と岸壁から帰った場面の坂の辻。 |

夕暮れの灯楼（DocRoot/images/lighthouse-dusk.jpg）を参照して制作。海を遮る板塀、知らせを置く腰掛け、表坂と荷置き場裏へ折れる苔の角への入口を描いた。

## 花壇の表道の朝（part_038）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 | 使用場面 |
| --- | --- | --- | --- | --- |
| flowerbed_cart_road_morning | assets-source/images/flowerbed-cart-road-morning.png | DocRoot/images/flowerbed-cart-road-morning.jpg | 800×1422px・JPEG | 花壇の外縁から回った表道。轍の外から石壁の欠き込みを調べ、荷渡しを見届ける場面。 |

花壇の祠寄りの角（DocRoot/images/flowerbed-wall-corner-morning.jpg）を参照し、同じ板塀の柱と石壁を表道側から描いた背景。

## 灯守の家の土間の宵（part_032）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 | 使用場面 |
| --- | --- | --- | --- | --- |
| keeper_house_doma_dusk | assets-source/images/keeper-house-doma-dusk.png | DocRoot/images/keeper-house-doma-dusk.jpg | 800×1422px・JPEG | ミオの祖父の家で修繕控えの聞き取りをし、敷石の継ぎ目から出る水を確かめる場面。 |

制作参照は坂の辻の夕暮れ（DocRoot/images/slope-junction-dusk.jpg）と記録小屋の朝（DocRoot/images/record-hut-morning.jpg）。灯皿の明かり、半開きの木戸、敷居の内側の乾いた石と、継ぎ目に残る細い水の光を描く。

## 港の古い石段の夕暮れ（part_021）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 | 使用場面 |
| --- | --- | --- | --- | --- |
| harbor_stone_steps_dusk | assets-source/images/harbor-stone-steps-dusk.png | DocRoot/images/harbor-stone-steps-dusk.jpg | 800×1422px・JPEG | 夕方の干潮に、古い石段を見下ろす乾いた道でレンと測り直す全編。 |

制作参照は朝の港（DocRoot/images/town-morning.jpg）と夕暮れの灯楼（DocRoot/images/lighthouse-dusk.jpg）。欠け角のある柱と花壇寄りの柱、潮結びのある段石、継ぎ目と重なる夕方の影を描く。

## 曇りの夕方の記録小屋（part_066）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 | 使用場面 |
| --- | --- | --- | --- | --- |
| record_hut_dusk | assets-source/images/record-hut-dusk.png | DocRoot/images/record-hut-dusk.jpg | 800×1422px・JPEG | 記録小屋に入ってから二択まで。灯皿のそばで見取図を描き分ける。 |

制作参照は記録小屋の朝（DocRoot/images/record-hut-morning.jpg）と港の古い石段の夕暮れ（DocRoot/images/harbor-stone-steps-dusk.jpg）。板壁と帳面棚、木机、戸口の構図を引き継ぎ、曇りの戸外から差す青灰色の光と、二枚の和紙を照らす灯皿を描く。

## 港の板塀際の夕暮れ（part_065）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 | 使用場面 |
| --- | --- | --- | --- | --- |
| harbor_fence_view_dusk | assets-source/images/harbor-fence-view-dusk.png | DocRoot/images/harbor-fence-view-dusk.jpg | 800×1422px・JPEG | レンと板塀際の横長の敷石に着いてから二択まで。 |

制作参照は港の古い石段の夕暮れ（DocRoot/images/harbor-stone-steps-dusk.jpg）と坂の辻の夕暮れ（DocRoot/images/slope-junction-dusk.jpg）。板塀の横木の便箋、柱脚の横長の敷石、欠け角の石柱と潮結びを同じ視点に収める構図。便箋の文面は本文で表示する。

## 表坂の名札の家の炊事場（part_071）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 | 使用場面 |
| --- | --- | --- | --- | --- |
| slope_house_hearth_dusk | assets-source/images/slope-house-hearth-dusk.png | DocRoot/images/slope-house-hearth-dusk.jpg | 800×1422px・JPEG | 名札の家の敷居から釜のそばへ進み、知らせを伝えて板端で書き置きを作る全編。 |

制作参照は灯守の家の土間の宵（DocRoot/images/keeper-house-doma-dusk.jpg）と坂の辻の夕暮れ（DocRoot/images/slope-junction-dusk.jpg）。戸口の灯皿、真鍮の掛け金がある小窓、奥の釜と乾いた板端を見渡す構図。

## 声渡し場の夕暮れ（part_073）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 | 使用場面 |
| --- | --- | --- | --- | --- |
| voice_relay_quay_dusk | assets-source/images/voice-relay-quay-dusk.png | DocRoot/images/voice-relay-quay-dusk.jpg | 800×1422px・JPEG | part_073。奥の板敷きに面した軒を出た主人公が椀を預かる場面から、声渡し場で白布の見える敷石を見つけ、二択を迎えるまで。 |

制作参照は夕暮れの灯楼（DocRoot/images/lighthouse-dusk.jpg）と港の板塀際の夕暮れ（DocRoot/images/harbor-fence-view-dusk.jpg）。木椀の棚、柱脚の横長の敷石、積み荷の角から入江へ抜ける細い視界を描く。白布とそれを持つ指は本文で示す。

## 坂上の家の板塀の角（part_064）

| 背景 ID | 編集用 PNG | 実行用画像 | 保存寸法・形式 | 使用場面 |
| --- | --- | --- | --- | --- |
| slope_house_corner_dusk | assets-source/images/slope-house-corner-dusk.png | DocRoot/images/slope-house-corner-dusk.jpg | 800×1422px・JPEG | 冒頭の板塀の角と、表坂と裏の小路から書き置きの見え方を確かめる場面。 |

制作参照は表坂の名札の家の炊事場（DocRoot/images/slope-house-hearth-dusk.jpg）と坂の辻の夕暮れ（DocRoot/images/slope-junction-dusk.jpg）。戸柱脇の板、井戸へ折れる小路、濡れ跡を避けて立てる乾いた敷石と、浅いくぼみに映る灯皿の火を描く。書き置きの文面は本文で表示し、土間の場面には既存の `slope_house_hearth_dusk` を使う。
