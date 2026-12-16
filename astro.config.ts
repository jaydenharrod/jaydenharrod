import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import remarkUnwrapImages from "remark-unwrap-images";
import type { RemarkPlugins } from "astro";

// https://astro.build/config
export default defineConfig({
  site: "https://jaydenharrod.com/",
  markdown: {
    remarkPlugins: [remarkUnwrapImages] as RemarkPlugins,
    shikiConfig: {
      theme: "dracula",
      wrap: true,
    },
  },
  integrations: [
    mdx({}),
    sitemap(),
  ],
  redirects: {
    "/projects": "/studies",
  },
  prefetch: true,
  compressHTML: true,
  vite: {
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
});
