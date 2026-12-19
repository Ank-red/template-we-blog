import { getArticleList } from "@ankred/we-blog/astro";
import { generateRssXml } from "@ankred/we-blog/feedSeo";
import type { APIRoute } from "astro";
import { rssPath, siteMeta } from "../site.config.ts";

/** 公開記事一覧から RSS 2.0 フィードを返す GET エンドポイント */
export const GET: APIRoute = async () => {
  const xml = generateRssXml(siteMeta, await getArticleList(), {
    feedPath: rssPath,
  });
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
