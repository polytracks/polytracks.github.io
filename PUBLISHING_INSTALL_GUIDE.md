# PolyTrack publishing system — installation guide

This folder is a complete project snapshot based on the repository ZIP supplied for the publishing-architecture task, with the reusable game publishing architecture merged into it.

## Categories

- Racing Games: `/categories/racing-games/`
- Driving Games: `/categories/driving-games/`
- Hot Games: `/categories/hot-games/`
- New Games: `/categories/new-games/`

A game can belong to more than one category.

## Add a game post

Create a Markdown file inside `src/content/games/`. The filename becomes the game URL slug. For example, `speed-racer.md` creates `/games/speed-racer/`.

Use the example frontmatter in `PUBLISHING_WORKFLOW.md`. The `gameUrl` must be the verified playable URL, and `categories` must contain one or more of the four supported category slugs.

## Local verification

From the project folder, run:

```bash
npm install
npm run build
```

Only deploy if the build finishes successfully. Then check the GitHub Actions run and test the new game and category URLs on the live website.

## Important safety note

This ZIP is a complete merged project snapshot, not a file to upload as a ZIP attachment inside the GitHub repository. Extract it on your computer first. Keep your current `main` branch unchanged while testing. Use a separate Git branch or a local backup before replacing files. Compare the included source with the current repository before merging if you have made further changes on GitHub since creating the supplied ZIP.
