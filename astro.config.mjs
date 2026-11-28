// @ts-check
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://hello.zdk.tsukuba.ac.jp",
  compressHTML: true,
  integrations: [sitemap()],
  image: {
    domains: ["img.esa.io", "www.stb.tsukuba.ac.jp"],
  },
});
