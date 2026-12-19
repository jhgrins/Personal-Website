# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
nvm use
npm install
npm start         # dev server on http://localhost:5173
npm run build     # type-checks, then outputs to dist/
npm run preview   # serves the production build
```

There are no tests and no linter. The type check in `npm run build` is the only automated check.

The repo lives in WSL's Linux filesystem. Don't move it under `/mnt/c`, where installs are slow and hot reload is unreliable.

## Deployment

Every push to `main` deploys to production: `.github/workflows/pages.yml` builds the site and publishes `dist/` to the `gh-pages` branch, served at josettegrinslade.com.

`public/CNAME` connects the custom domain. The deploy replaces everything on `gh-pages`, so removing that file would take the domain down. The workflow fails if it's missing from `dist/`.

## Architecture

A single page, rendered client-side, with no router.

- `src/content.ts` holds the project cards and contact links. The first project spans the full width; later ones sit two to a row. The About text is in `src/App.tsx`, and the intro is in `src/components/Hero.tsx`.
- The intro sentence also appears in the meta tags and `<noscript>` block of `index.html`. Keep them in sync.
- **Theme:** colors are CSS variables in `src/index.css`, exposed to Tailwind through `@theme inline`. Dark mode is `data-theme="dark"` on `<html>`, set by an inline script in `index.html` before first paint and then by `ThemeToggle`. It follows the system setting live; `localStorage.theme` is set only while a visitor's choice differs from the system. Use `text-on-bright` for text on pink or mint, since those colors are the same in both themes.
- **Yarn:** `YarnThread` measures the page and draws one strand from `[data-yarn-start]` (the underline on "cats"), around the text in `[data-yarn-around]`, through each `[data-yarn-gap]`, to `[data-yarn-end]` (the ball in `SleepyCat`). `src/yarnPath.ts` builds the path, and scrolling reveals it. With the current two loops it must arrive from the left, so adding or removing a gap flips the side it ends on.
- Animations must respect `prefers-reduced-motion`. `MotionConfig` covers Motion transforms; CSS animations need their own media query.

Photos are cropped and stripped of metadata before being added to `src/assets/`. Do the same for new ones, since the repo is public.
