import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://polytracks.github.io",
  base: "/PolyTrack",
  integrations: [sitemap()]
});
