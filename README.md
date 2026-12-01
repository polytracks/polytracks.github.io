# PolyTrack Website

Astro starter for the existing GitHub repository `samadkara9/PolyTrack`.

## Website address

https://samadkara9.github.io/PolyTrack/

## Requirements

- Node.js 20.3.0 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Astro.

## Build

```bash
npm run build
npm run preview
```

The generated static website is written to `dist/`.

## Deploy to GitHub Pages

This repository is configured as a project site:
- GitHub repository: `samadkara9/PolyTrack`
- Branch: `main`
- Astro site: `https://samadkara9.github.io`
- Base path: `/PolyTrack`

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the project and publishes `dist/` to GitHub Pages whenever changes are pushed to `main`.

In GitHub:
1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Save if prompted.
4. Push the project files to the `main` branch.
5. Open the **Actions** tab and wait for the Pages deployment workflow to finish.
6. Visit https://samadkara9.github.io/PolyTrack/

## Before public launch

1. Confirm that the configured game source permits embedding and that you have the necessary rights to use it on your site.
2. Verify game metadata such as release date, rating and vote count. Unknown values are intentionally marked unverified.
3. Replace the example contact email and complete the privacy, terms and copyright pages.
4. Review related-game links and artwork.
5. Test the deployed site on mobile and desktop.

## Notes

- Like and Save are local browser interactions, not shared site-wide counters or user accounts.
- The game loads from an external URL. Browser frame policies, source availability and third-party behavior are outside this project's control.
- The toolbar cannot control sound inside a cross-origin iframe unless the embedded game explicitly supports that.
