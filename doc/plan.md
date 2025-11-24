# Tomoshibi Technology ブログ実装計画（Astro + Tailwind）

## 1. コンセプトと目的
- コンセプト: 「ゆるく・楽しく・本気でロボットをつくるチームの創作ログ」
- 目的: プロジェクト・展示・技術・メンバー情報を外部に発信し、仲間や協業を広げる。

## 2. 情報設計 / ルーティング
- `/`: Hero（ロゴ + キャッチコピー）、最新記事、カテゴリ導線（Projects/Exhibitions/Tech/Members）、About抜粋。
- `/posts/[slug]`: 記事詳細。
- `/category/[name]`: カテゴリ別一覧（Projects / Exhibitions / Tech / Members）。
- `/about`: コンセプトと運営方針の紹介。
- 今後: `/rss.xml`、`/sitemap.xml` を有効化。

## 3. コンテンツスキーマ（content/config.ts）
- 必須: `title`, `date`, `category`(enum: projects | exhibitions | tech | members), `summary`.
- 任意: `heroImage`, `tags`(string[]), `author`, `draft`(boolean, default false).
- 検証: 日付形式、カテゴリ enum、必須項目、タグの文字列配列。`draft: true` は本番除外。

## 4. ディレクトリ
- `src/content/posts`: 記事(MDX)。
- `src/pages`: 一覧/カテゴリ/詳細/静的ページ。
- `src/layouts`: BaseLayout / PostLayout。
- `src/components`: Hero, PostCard, CategoryNav, AboutBlock など。
- `content/config.ts`: frontmatter スキーマとドラフト判定。

## 5. レイアウトとコンポーネント
- BaseLayout: ヘッダー/フッター、グローバル meta。
- PostLayout: タイトル・日付・カテゴリ・タグ・目次・前後記事・関連記事、構造化データ。
- Hero: ロゴ、キャッチコピー「ゆるく・楽しく・本気でロボットをつくるチーム」、CTA。
- PostCard: サムネ/カテゴリバッジ/タイトル/日付/summary。
- CategoryNav: 4カテゴリへの導線。
- AboutBlock: コンセプトと運営方針の抜粋。

## 6. ページ実装
- `index.astro`: Hero + 最新記事（公開5件、draft除外） + カテゴリ導線 + About抜粋。
- `category/[name].astro`: カテゴリ一致記事一覧、ページネーション。
- `posts/[...slug].astro`: 記事詳細（PostLayout）。関連記事は同カテゴリから抽出。
- `about.astro`: コンセプト・運営方針・デザイン方針を紹介。

## 7. デザイン / スタイリング
- 配色: 白/黒 + アクセント `#F6A623`。写真・動画を大きく。
- トーン: 技術記事はシンプルで読みやすく、プロジェクト紹介はカジュアル。
- Tailwind ベース。カードは角丸 + 控えめシャドウ。タイポは可読性重視。
- ダーク/ライト: `prefers-color-scheme` + トグル。

## 8. カテゴリと記事テンプレ
- カテゴリ: Projects, Exhibitions, Tech, Members。
- テンプレ（MDXサンプルを用意）:
  - プロジェクト紹介: 概要/動画/背景/ソフト・電子・機構/プロセス/展示/今後。
  - 技術記事: Issue/結論/手順・コード/ Tips/失敗談/改善。
  - メンバー紹介: 名前/専攻/得意分野/作ったもの/好きな技術/やりたいこと/一言。

## 9. ドラフト運用
- `draft: true` は本番ビルド、トップ、一覧、カテゴリ、RSS、OGP から除外。
- ステージング・ローカルは `PUBLIC_SHOW_DRAFTS=true` で表示。

## 10. SEO / OGP / フィード
- `@astrojs/sitemap` + `robots.txt`。
- OGP/Twitter meta と canonical。OGP画像はビルド時生成。
- JSON-LD（BlogPosting）を記事ページに埋め込み。
- `@astrojs/rss` で公開記事のみ `/rss.xml` を出力。
- `@astrojs/image` + `astro-compress` で最適化。

## 11. テスト / 品質（最低限）
- `astro check`（必須）。
- ESLint + Prettier（TS/MDX対応）で lint/format。
- CI: `npm run lint && npm run check && npm run build`。

## 12. デプロイ / 環境
- GitHub Actions → GitHub Pages。
- 本番: `main`（ドラフト除外）。ステージング: `develop`/PR（ドラフト表示、必要なら認証）。

## 13. 初期サンプル記事（MDX）
- Tomoshibi Technology について（理念・活動）。
- FieldLinker Display まとめ（Projects）。
- 学生ロボットEXPO レポート（Exhibitions）。
- 技術記事（BLE/STM32/LED いずれか）（Tech）。
- メンバー紹介 2〜3名（Members）。

## 14. 作業手順（推奨順）
1. `content/config.ts` でスキーマ実装（カテゴリ enum / 日付検証 / draft 除外フラグ）。
2. BaseLayout / PostLayout と共通コンポーネント（Hero, PostCard, CategoryNav, AboutBlock）を作成。
3. `index.astro` を組み立て、最新記事・カテゴリ導線・About抜粋を表示。
4. `category/[name].astro` と `posts/[...slug].astro` を実装し、ドラフト除外と関連記事を確認。
5. `about.astro` を追加し、コンセプト/運営方針/デザイン方針を掲載。
6. サンプル記事5本を `src/content/posts` に追加し、各カテゴリの表示確認。
7. OGP/Twitter/JSON-LD を PostLayout に実装。
8. RSS・sitemap を有効化し、ドラフト除外設定を確認。
9. GitHub Actions で本番/ステージングパイプラインを設定。
