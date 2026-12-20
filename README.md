# joeyz.space

The `design/sigils` branch saves the one-page redesign. Vercel automatic deployments are disabled for this branch. Production uses `main`.

Open `index.html` directly for the default layout with 04 and 03. Append `?sigil=1` to the page URL and use number keys 1–6 to compare single designs.

- Edit `style.css` for layout and `design/move.js` for motion and audio.
- Edit `design/build.cjs` for page markup, `design/lists.json` for the three lists, and `blog/entries.json` for diary entries.
- The wordmark and sigils are SVGs under `design/`. Running `node design/draw.cjs` regenerates all six sigils and overwrites direct SVG edits.
- Run `node design/build.cjs` from the repo root to refresh the checked-in HTML after changing markup, content, or SVGs. No package installation is needed.

This draft uses a snapshot in `design/activity.json`. Reconnect the activity view to `/api/heatmaps` and review analytics before publishing.
