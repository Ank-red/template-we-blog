# ARCHITECTURE — template-we-blog

> 本ドキュメントは `ank-architecture` により自動生成されます。手動追記は `<!-- manual:start -->` 〜 `<!-- manual:end -->` 内に記載してください。

## 1. 戦区サマリー & レイヤー別モジュール一覧

- 解析対象モジュール数: **5**
- 総行数: **115** 行
- 800 行超ファイル数: **0**
- doc 未記載の公開要素数: **0**

| レイヤー    | ファイル                | 行数 | 要約 |
| :---------- | :---------------------- | ---: | :--- |
| `root`      | `astro.config.mjs`      |   42 | —    |
| `src`       | `src/content.config.ts` |   22 | —    |
| `src`       | `src/env.d.ts`          |    2 | —    |
| `src/pages` | `src/pages/rss.xml.ts`  |   15 | —    |
| `src`       | `src/site.config.ts`    |   34 | —    |

## 2. モジュール依存関係図

ローカル import 解析に基づくモジュール依存グラフです。

```mermaid
flowchart LR
  n_astro_config_mjs["astro.config.mjs"]
  n_src_content_config_ts["src/content.config.ts"]
  n_src_env_d_ts["src/env.d.ts"]
  n_src_pages_rss_xml_ts["src/pages/rss.xml.ts"]
  n_src_site_config_ts["src/site.config.ts"]
  n_astro_config_mjs --> n_src_site_config_ts
  n_src_pages_rss_xml_ts --> n_src_site_config_ts
```

## 3. 公開型・Discriminated Union・Rust 型カタログ

公開型定義は検出されませんでした。

## 4. 公開関数・Tauri コマンド仕様一覧

公開関数・Tauri コマンドは検出されませんでした。

## 5. 品質メトリクス

### 800 行超ファイル警告

- なし（全モジュールが 800 行以下です）

### doc 未記載の公開要素

- なし（全公開要素に doc コメントが記載されています）

<!-- manual:start -->
<!-- ここにリポジトリ固有の設計メモや運用図を追記できます（再生成時に保持されます） -->
<!-- manual:end -->
