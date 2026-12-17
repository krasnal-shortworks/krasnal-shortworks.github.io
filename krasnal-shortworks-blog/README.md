# Krasnal Shortworks site

## Add content (no coding needed)
- New game: copy a file in `src/content/games/`, edit it. The home page rows update by themselves.
- New post: copy a file in `src/content/posts/`. Set `game:` to a game's file name (without .md) to link them.
- New team member: copy a file in `src/content/team/`. `order` controls position.
- Your art: put images in `public/covers/` or `public/team/`, then reference them, e.g. `cover: /covers/my-game.png`.
- Logo: replace `public/logo.svg` (or use a png and update the two references in `src/layouts/Base.astro`).

## Run locally
    npm install
    npm run dev

## Publish (free)
1. Push this folder to a public GitHub repo named `<your-org>.github.io` (branch `main`).
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. Set `site` in `astro.config.mjs` to your address. Every push redeploys.
Links assume the site lives at the root of the domain, which is true for a `<name>.github.io` repo.
