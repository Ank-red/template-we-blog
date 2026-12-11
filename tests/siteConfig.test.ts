import { describe, expect, test } from "bun:test";
import { generateRssXml } from "@ankred/we-blog/feedSeo";
import siteThemeConfig from "../content/site-theme.json";
import { cmsRepoConfig, navLinks, siteMeta } from "../src/site.config.ts";

describe("サイト設定", () => {
  test("サイトの URL は http(s) の絶対 URL で、末尾にスラッシュを付けない", () => {
    const url = new URL(siteMeta.siteUrl);
    expect(["http:", "https:"]).toContain(url.protocol);
    expect(siteMeta.siteUrl.endsWith("/")).toBe(false);
  });

  test("ナビゲーションはサイト内の絶対パスか http(s) の URL だけを使う", () => {
    for (const link of navLinks) {
      expect(link.href.startsWith("/") || /^https?:\/\//.test(link.href)).toBe(
        true,
      );
    }
  });

  test("CMS の保存先は記事コレクションの置き場所と一致する", () => {
    expect(cmsRepoConfig.contentDir).toBe("content/article");
  });

  test("公開サイトテーマは 6 桁の色コードを使う", () => {
    expect(siteThemeConfig.primaryColor).toMatch(/^#[0-9a-fA-F]{6}$/);
  });

  test("RSS フィードを生成できる", () => {
    const xml = generateRssXml(siteMeta, [
      { id: "hello", data: { title: "こんにちは", date: "2026-12-11" } },
    ]);
    expect(xml).toContain("<rss");
    expect(xml).toContain("こんにちは");
    expect(xml).toContain(`${siteMeta.siteUrl}/article/hello`);
  });
});
