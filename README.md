# Blender映像作品集

Blenderで制作したCMや短い映像作品を鑑賞するカタログです。現在は4本を掲載しています。各作品にムービーと、同じBlenderアニメーションを再生する3D版があります。音声はありません。

- 01 [商略AI シネマティックCM](https://blender-animation.pages.dev/works/shoryaku-skyline/)（16秒）: 雲海の上で情報カードが螺旋に組み上がり、商略AIのカードへ昇る1カットの上昇。
- 02 [ミミックのおやつ](https://blender-animation.pages.dev/works/mimic-snack/)（12秒）: 宝箱をのぞき込んだスライムがミミックに飲み込まれ、吐き出されるコメディ。
- 03 [ぜんまいティラノの横断歩道](https://blender-animation.pages.dev/works/rex-crossing/)（12秒）: ぜんまいが切れて横断歩道の途中で止まったティラノを、スライムが巻き直す。
- 04 [墜落UFOができるまで](https://blender-animation.pages.dev/works/ufo-crash/)（12秒）: 夜の神社に落ちたUFOが、モデルカタログの「墜落UFO」と同じ姿勢で止まるまで。

02〜04は [Blender Worksのモデルカタログ](https://blender-works.pages.dev/) のモデルだけで作った短編です（道路・信号機・ぜんまい鍵はこの映像のためにカタログへ追加）。

焚き火・湖畔・夜の花園は、視点を操作できる空間として [`threejs-worlds`](../threejs-worlds/README.md) に移しました。旧作品URLから新しいワールドへ転送します。これらの3Dモデルの正本とモデルカタログは [`blender-works`](../blender-works/README.md) にあります。

## ローカルで見る

Node.js 22.12以降を使い、`npm ci` の後に `npm run dev` を実行します。`/` で映像一覧、`/works/shoryaku-skyline/` でCMを開けます。公開用の確認は `npm run build` と `npm run preview` です。

## 制作

01の正本は `blender-works/assets/animations/shoryaku_skyline/` にあります。`build.py` で雲海・カード・カメラ・コピーのSceneを生成し、手順は[制作記録](docs/assets/shoryaku-skyline.md)にあります。02〜04の正本は `blender-works/assets/animations/{mimic_snack,rex_crossing,ufo_crash}/` と共通処理 `catalog_shorts/` にあり、制作記録は [docs/assets](docs/assets/) にコピーしています。制作・掲載の手順は [開発ガイド](docs/skills/blender-animation.md) を参照してください。

02（青いワンピースの女の子のプロモーション）は品質を理由に掲載を取り下げ、旧URLはトップへ転送します。

## 公開

[blender-animation.pages.dev](https://blender-animation.pages.dev/) に `dist/` を配信します。`main` へのpush時はGitHub Actionsがbuildを確認し、Cloudflare Pagesの認証シークレットがあれば公開します。手元からの公開は認証済み環境で `npm run build` の後に `npx wrangler pages deploy dist --project-name blender-animation --branch main` を実行します。
