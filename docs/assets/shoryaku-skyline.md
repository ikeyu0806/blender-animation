# 商略AI — 作戦の螺旋（Skyline）

16秒・1920×1080・24fps・音声なしのシネマティックCM。夕方の雲海の上で、散らばった紙の情報カードが螺旋に組み上がり、コーラルの作戦線がそれらを貫いて、雲の下から昇る「商略AI」のカードへ届く。カメラは1カットの連続した動きで、ヒーローカードの接写から引きの全景を経て、ブランドカードの正面で止まる。被写界深度とモーションブラーはBlender（EEVEE）で掛ける。

商品情報は[商略AI公式](https://shoryaku.net/)を2026-12-01に確認。「月額980円から使える、マーケティング特化AI。」は公式の見出し、¥980/月はライトプランの価格（税込・税抜の表記なし）。14日間の無料体験はスタンダードプラン。カードのGA4・Search Console・Instagram・Meta 広告・キーワード・クロスSWOT・STP・4P/4Cは公式サイトに掲載の連携先とフレームワーク。カードの棒グラフ・折れ線は情報整理のイメージで、実際の画面や成果数値ではない。

## 構成

- 0–4秒「情報は、いつも散らばっている。」右手前に「市場」のカード。背後で30枚のカードが漂う。
- 4–9秒「商略AIが読み取り、作戦に組み立てる。」カードが時差を付けて弧を描き、螺旋の段へ収まる。作戦線が下から伸び始める。
- 9–13秒「月額980円から使える、マーケティング特化AI。」カメラが上昇して螺旋の全景を捉える。太陽側の雲海が金色に照る。
- 13–16秒「あなたの、マーケティングパートナー。」雲の下から昇った商略AIのカードがカメラへ向き直り、作戦線が届いて静止する。

日本語のコピーは別Scene `Titles`（正射影カメラ・透過）で描き、`finish.py` で柔らかい影とともに重ねる。文字に被写界深度とモーションブラーを掛けないため。

## 見た目の作り方

- 空: Sky Texture（Multiple Scattering、太陽高度14°）。表示変換は Khronos PBR Neutral、露出 −1.4。空の青と紙の白を両立させる。
- 雲海: Worldシェーダー。視線を下方の仮想平面へ投影したfbmで雲の被覆を作り、地平線ほど霞ませ、太陽側を金色に照らす。EEVEEのSky TextureはVector入力を使わず、Volumeの雲海は遠方で灰色の板になり、近接面のシェーダー雲は雪原に見えたため、この方式にした。
- カード: 1.6×1.0mの紙。印刷（罫線・棒・折れ線・升目）は1つのMeshにまとめ、faceのmaterial_indexで色を分ける。ラベルはNoto Sans CJK JPをMesh化。
- カメラ: 制御点をCatmull-Rom接線のHermiteで補間し、毎フレームに鍵を打つ。注視点への合焦、F値の変化、ごく小さい揺れとロールを含む。

## 再生成

`blender-works` を起点に実行する。

```sh
blender -b --factory-startup --python-exit-code 1 -P assets/animations/shoryaku_skyline/build.py -- --preview --export
blender -b --factory-startup --python-exit-code 1 -P assets/animations/shoryaku_skyline/validate_export.py
blender -b output/shoryaku_skyline/blend/shoryaku_skyline.blend -S "Shoryaku Skyline" -a
blender -b output/shoryaku_skyline/blend/shoryaku_skyline.blend -S Titles -a
python3 assets/animations/shoryaku_skyline/finish.py
python3 assets/animations/shoryaku_skyline/sync_web.py
```

`Titles` は必ず `-S Titles` でアクティブSceneにして描く。非アクティブSceneの `frame_set` ではObjectのアニメーションが評価されない。M3で本編は約2.5秒/フレーム。

GLBはカード・ブランドカード・作戦線・カメラのみ。BlenderのglTF書き出しはObjectごとにanimationを分けるので、`glb_tools.py` で1本の `ShoryakuSkyline` clipへまとめる。作戦線の伸びる演出はglTFで表せないため、3D版では最初から全長を表示する。空と雲海の完成形はMP4を正とする。

## 検査

- `reports/build.json`: 30秒目のヒーローカードが画面内、最終フレームでブランドカードが全体表示（画面幅の約53%）、全カードの到着、カメラの1フレーム移動量と加速度の上限。
- `reports/validation.json`: 保存Blend（384フレーム・24fps・30枚・Titlesの9 Object・フォント内包）とGLB（1カメラ・1clip・32ノードのアニメーション・16秒・25,764三角形）。
- `reports/video.json`: 1080p・384フレーム・16秒・音声トラックなし。
- 代表フレーム（30・104・160・214・262・290・330・384）を目視。

## 素材・権利

- 人物は使わない。形状・材質・アニメーションはすべて `build.py` が生成する。
- 書体: Noto Sans CJK JP Medium、SIL Open Font License 1.1（`../shoryaku_promo/FONT-LICENSE.txt`、[公式配布元](https://github.com/notofonts/noto-cjk)）。build時に入力SHA-256を検査する。
- 商略AIの名前・訴求: 商略AIの広告用途。
- 演出は「1つの象徴的な立体を雲の上で連続カメラで見せる」スライド表現を参考にしたオリジナル構成。第三者の映像・画像・ロゴ・音声を転用しない。
