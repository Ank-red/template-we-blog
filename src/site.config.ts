import type { WeBlogNavLink, WeBlogSiteMeta } from "@ankred/we-blog/core";

/**
 * サイト全体の基本情報。
 * テンプレートから作成したら、まずここを自分のサイトに合わせて書き換える。
 */
export const siteMeta: WeBlogSiteMeta = {
  title: "We-Blog Template",
  description: "We-Blog で作った静的ブログのテンプレートです。",
  siteUrl: "https://example.com",
  language: "ja",
  articleBasePath: "/article",
  author: "ANKRED",
};

/** ヘッダーに表示するナビゲーション */
export const navLinks: readonly WeBlogNavLink[] = [
  { label: "記事", href: "/" },
  { label: "タグ", href: "/tags" },
];

/** フッターの著作権表示 */
export const copyright = `© ${siteMeta.author ?? siteMeta.title}`;

/** RSS フィードのパス */
export const rssPath = "/rss.xml";

/**
 * ブラウザ CMS（/admin）が読み書きする GitHub リポジトリ。
 * テンプレートから作成したリポジトリのオーナー名・リポジトリ名に書き換える。
 */
export const cmsRepoConfig = {
  owner: "your-account",
  repo: "your-blog",
  branch: "prime",
  contentDir: "content/article",
  mediaDir: "public/images",
  mediaPublicPath: "/images",
} as const;
