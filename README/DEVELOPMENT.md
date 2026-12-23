# 開発者向けガイド（We-Blog Template）

本ドキュメントは `@ankred/we-blog` で静的ブログを始めるための Astro テンプレート（Public / `GPL-3.0-only`）の構成・コマンド・`@ankred/we-blog` との境界・運用フローをまとめた地図です。

---

## 1. ディレクトリ構成

- `src/site.config.ts`: サイト固有値（`siteMeta`・`navLinks`・`copyright`・`rssPath`・`cmsRepoConfig`）の集約先。ページ側へ直書きしない。
- `src/content.config.ts`: Astro Content Collections 定義（`content/article` の `.md` / `.mdx`、未知 frontmatter 保持のため `z.looseObject` を使用）。
- `src/layouts/BaseLayout.astro`: 共通 HTML `<head>`（SEO / OGP / Twitter Card / JSON-LD / テーマ初期化スクリプト）と `@ankred/we-blog` の `SiteShell` ラッパー。
- `src/pages/`: 公開ルート（`/`・`/article/[article]`・`/tags/`・`/tags/[tag]`・`/rss.xml`）およびブラウザ CMS（`/admin`）。
- `content/article/`: 記事 Markdown。
- `content/site-theme.json`: 公開サイトのテーマ設定 JSON（CMS からの更新対象）。
- `tests/siteConfig.test.ts`: サイト設定・RSS 生成の単体テスト。

---

## 2. `@ankred/we-blog` との責務境界

| 責務                                                                                   | 配置先                                             |
| :------------------------------------------------------------------------------------- | :------------------------------------------------- |
| 表示部品（ヘッダー／フッター／カード／一覧／詳細／タグ／ページ送り／検索／テーマ切替） | `@ankred/we-blog`                                  |
| ブラウザ CMS（記事編集・GitHub API 通信・画像添付・サイトテーマ同期）                  | `@ankred/we-blog`（`/admin` でマウント）           |
| 記事取得ヘルパー（`astro:content` 境界隔離）                                           | `@ankred/we-blog/astro`                            |
| RSS・SEO・JSON-LD・テーマエンジン・純粋型定義                                          | `@ankred/we-blog/core` / `@ankred/we-blog/feedSeo` |
| サイト固有設定・記事本文・`site-theme.json`                                            | 本リポジトリ（`template-we-blog`）                 |

※ テンプレート側では独自 CSS を増やさず、`@ankred/we-blog` の内蔵 BeerCSS テーマを利用する。
※ テンプレートから作成した直後でもビルド・テスト・CI が通る状態（実在しない個人情報・秘密値を含まない状態）を保つ。
※ `@ankred/we-blog` はプレリリース段階のため、現時点では `github:Ank-red/we-blog#prime` を参照している。

---

## 3. 主要コマンド

```sh
# 開発サーバー起動
bun run dev

# 型・Astro・フォーマット検証（エラー・警告ゼロ必須）
bun run check

# ユニットテスト
bun test

# 静的ビルド
bun run build

# ビルド結果のローカルプレビュー
bun run preview
```

---

## 4. ブランチ・PR・配備運用

- **統合ブランチ運用**: `prime` への直接コミット／push は禁止。日常の変更は `develop` へ集約し、全検証ゲート（`check`・`test`・`build`）通過後に `origin/develop` へ push し、`develop` → `prime` の Pull Request を発行する。
- **配備**: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) により、`prime` またはタグ（`vX.Y.Z`）の push 時にリリース判定の上でプレリリースはプレビュー環境へ、安定版は本番環境へ配備する。
- **共通規約**: ローカル並列配置時のみ `../ankred-handler-one/COMMON_AGENTS.md` および `../ankred-handler-one/standards/stack-svelte-ts.md` を参照する。
- **コミット接頭辞**: `Add:` / `Change:` / `Fix:` / `Remove:` / `Dev:` の 5 種のみを使用し、ユーザーから見た変化を平易な日本語で記載する。
