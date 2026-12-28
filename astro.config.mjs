import svelte from "@astrojs/svelte";
import { defineConfig } from "astro/config";
import { siteMeta } from "./src/site.config.ts";

export default defineConfig({
  site: siteMeta.siteUrl,
  output: "static",
  integrations: [svelte()],
  vite: {
    css: {
      transformer: "lightningcss",
    },
  },
});
