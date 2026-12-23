# AGENTS.md — We-Blog Template

## 1. 共通規約の参照（作業開始前に必読）

本リポジトリでは、ワークスペース先頭の共通フォルダ `ankred-handler-one` 配下の共通規約を適用する（ローカル並列配置時のみ参照）：

- 行動・運用ルール: `../ankred-handler-one/COMMON_AGENTS.md`（ローカル並列配置時のみ参照）
- 共通コーディング規約: `../ankred-handler-one/standards/common.md`（ローカル並列配置時のみ参照）
- 適用スタック規約: `../ankred-handler-one/standards/stack-svelte-ts.md`（ローカル並列配置時のみ参照）

※横断的な仕様変更・共通化が必要な場合は開発者へ報告すること。単体リポジトリのみを開いており `../ankred-handler-one/` が存在しない場合は、本ファイルと [`README.md`](./README.md) に従って作業すること。

## 2. プロジェクト概要・開発運用

**We-Blog Template** — `@ankred/we-blog` で静的ブログを始めるための Astro テンプレート（GitHub Template repository、ライセンス: `GPL-3.0-only`）。

- **ブランチ運用**: `prime` ブランチへの直接コミット／直接 push を禁止する。日常の開発・修正は `develop` ブランチへ集約し、全検証ゲート通過後に `origin/develop` へ push する。完成後に開発者の指示で `develop` → `prime` の Pull Request を発行する。
- **コミット規約**: 共通規約の 5 種接頭辞（`Add:` / `Change:` / `Fix:` / `Remove:` / `Dev:`）のみを使用する。`Add:` / `Change:` / `Fix:` / `Remove:` の 1 行目には関数名・ファイル名・技術用語を書かず平易な日本語で記述し、裏方変更は `Dev:` とする（詳細は `../ankred-handler-one/standards/common.md` §5（ローカル並列配置時のみ参照））。
- **依存・リリース運用**: 公開済み共通基盤（`@ankred/toolkit-dev` 等）は公式レジストリの SemVer 範囲指定を標準とし、未公開・プレリリース段階の内部依存（`@ankred/we-blog` 等）のみ `#prime` ブランチ追従とする。バージョンバンプ・リリース処理は開発者が実施する。
- **CI・リリース・配備**: 単一の `.github/workflows/ci.yml` と `ank-dev ci-release` に集約する。`prime` ブランチまたはタグ（`vX.Y.Z`）の push 時に検証・リリース判定を行い、`deploy_target` 出力（安定版は `production`、プレリリースは `preview`、既存タグ等のスキップ時は `none`）に従って Cloudflare Pages へ配備する。

## 3. リポジトリ固有の境界制約・セキュリティ不変条件

- サイト固有の値は [`src/site.config.ts`](./src/site.config.ts) と [`content/site-theme.json`](./content/site-theme.json) に集約し、ページ側へ直書きしない。
- 表示部品は `@ankred/we-blog` の内蔵テーマを使い、テンプレート側で独自 CSS を増やさない。
- テンプレートから作成した直後でもビルド・テスト・CI が通る状態（実在しない個人情報・秘密値を含まない状態）を保つ。

## 4. 検証ゲート（PR 提出前に必須実行）

- `bun run check`（エラー・警告ゼロ）
- `bun test`（全 PASS）
- `bun run build`（静的ビルド成功）
- UI 変更時は `chrome-devtools` MCP で PC (`1280×800`)・モバイル (`390×844`)・ライト／ダーク切替・コンソールエラー 0 件を実測確認すること（利用できない環境ではその旨を PR に明記する）。
