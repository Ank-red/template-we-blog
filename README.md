# We-Blog Template

[We-Blog（`@ankred/we-blog`）](https://github.com/Ank-red/we-blog) で静的ブログを始めるための Astro テンプレートです。記事一覧・記事ページ・タグ・RSS・SEO メタデータ・ブラウザ CMS（`/admin`）が最初から揃っています。

## 使い方

### 1. テンプレートからリポジトリを作る

GitHub の「Use this template」から自分のリポジトリを作成し、手元に取得します。

```bash
bun install
bun run dev
```

`http://localhost:4321` でサイトを確認できます。

### 2. サイト情報を書き換える

[`src/site.config.ts`](./src/site.config.ts) を自分のサイトに合わせて書き換えます。

- `siteMeta`: サイト名・説明・公開 URL（`siteUrl`）・著者名
- `navLinks`: ヘッダーのナビゲーション
- `cmsRepoConfig`: ブラウザ CMS が読み書きするリポジトリ（`owner` / `repo` / `branch`）

### 3. 記事を書く

記事は `content/article/` に Markdown（`.md` / `.mdx`）で置きます。

```yaml
---
title: "記事タイトル"
date: "2026-12-11"
description: "記事の概要"
tags:
  - "お知らせ"
category: "ブログ"
draft: false
---
```

- `draft: true` または `flags: ["unlisted"]` を付けた記事は公開サイトに表示されません。
- `/admin` のブラウザ CMS からも記事を作成・編集できます（GitHub の Fine-grained PAT に、対象リポジトリの `Contents: Read and write` だけを付けて使います）。

### 4. 見た目を変える

- 色・表示モードは [`content/site-theme.json`](./content/site-theme.json) で変更できます（ブラウザ CMS の設定からも変更できます）。
- 部品ごとの差し替えや独自テーマの作成は、We-Blog の [テーマ作成ガイド](https://github.com/Ank-red/we-blog/blob/prime/README/THEME_GUIDE.md) を参照してください。

## 公開する（Cloudflare Pages）

`prime` ブランチまたはタグ（`vX.Y.Z`）の push 時に [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) が実行され、プレリリースはプレビュー環境へ、安定版は本番環境へ配備します。

1. Cloudflare Pages にプロジェクトを作成します（名前は既定でリポジトリ名。変える場合はリポジトリ変数 `CLOUDFLARE_PAGES_PROJECT` に設定します）。
2. リポジトリの Secrets に `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` を登録します。

Secrets が未設定の間は配備をスキップします。

## 開発コマンド

| コマンド              | 内容                                                                 |
| :-------------------- | :------------------------------------------------------------------- |
| `bun run dev`         | 開発サーバーを起動する                                               |
| `bun run build`       | `dist/` へ静的サイトを出力する                                       |
| `bun run preview`     | 出力したサイトを手元で確認する                                       |
| `bun run check`       | 型チェックと自動整形                                                 |
| `bun test`            | テスト                                                               |
| `bun run release pre` | プレリリース版へバージョンを更新する（`--no-push` で push を省略可） |

## ライセンス

本テンプレートは GNU General Public License v3.0（[`GPL-3.0-only`](./LICENSE)）の下で公開されています。

Copyleft 🄯 ANKRED All Rights Reversed.
