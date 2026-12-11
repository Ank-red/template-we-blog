import { getArticleList } from "@ankred/we-blog/astro";
import { generateRssXml } from "@ankred/we-blog/feedSeo";
import type { APIRoute } from "astro";
import { rssPath, siteMeta } from "../site.config.ts";

export const GET: APIRoute = async () => {
  const xml = generateRssXml(siteMeta, await getArticleList(), {
    feedPath: rssPath,
  });
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
