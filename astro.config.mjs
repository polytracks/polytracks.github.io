import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://samadkara9.github.io",
  base: "/PolyTrack",
  integrations: [sitemap()]
});
