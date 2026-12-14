# PolyTrack Game Publishing Workflow

## Website categories

- `racing-games` — Racing Games
- `driving-games` — Driving Games
- `hot-games` — Hot Games
- `new-games` — New Games

A game can belong to more than one category. Add the category slugs to the `categories` list in its Markdown frontmatter.

## Add a game

Create a Markdown file in `src/content/games/`, using a lowercase URL-friendly filename, for example `example-racer.md`.

Use this frontmatter:

```yaml
---
title: Example Racer
description: A concise description of the game.
gameUrl: https://example.com/game/
badge: 3D RACING
categories:
  - racing-games
  - driving-games
developer: Developer name
rating: Not independently verified
released: Month Year
lastUpdated: Month Year
engine: HTML5
platforms: Browser (desktop, mobile, tablet)
orientation: Landscape
thumbnail: /images/example-racer.webp
featured: false
---

## About Example Racer

Write the game article here using Markdown headings, paragraphs, lists, tables and images.
```

Only include factual game details that have been checked. Optional information fields can be omitted. The category must be one or more of the four supported slugs.

## Generated URLs

- Game post: `/games/<filename>/`
- Category page: `/categories/<category-slug>/`

The game page automatically uses the shared homepage-inspired player, toolbar, information table, header, article styling and footer. Category pages list all game entries assigned to that category.
