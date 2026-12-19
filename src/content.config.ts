import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

/**
 * 記事コレクション。
 * 標準の項目以外（独自の Frontmatter）も CMS での再保存時にそのまま残るよう、未知のキーを許可する。
 */
const article = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./content/article" }),
  schema: z.looseObject({
    title: z.string(),
    date: z.union([z.string(), z.date()]),
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
    category: z.string().optional(),
    cover: z.string().optional(),
    draft: z.boolean().optional(),
    flags: z.array(z.string()).optional(),
  }),
});

/** Astro Content Collections のエクスポート定義 */
export const collections = { article };
