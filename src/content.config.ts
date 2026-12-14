import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const games = defineCollection({
  loader: glob({ base: "./src/content/games", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    gameUrl: z.string().url(),
    badge: z.string().default("ONLINE GAME"),
    categories: z.array(z.enum(["racing-games", "driving-games", "hot-games", "new-games"])),
    developer: z.string().optional(),
    rating: z.string().optional(),
    released: z.string().optional(),
    lastUpdated: z.string().optional(),
    engine: z.string().optional(),
    platforms: z.string().optional(),
    orientation: z.string().optional(),
    thumbnail: z.string().optional()
  })
});

export const collections = { games };
