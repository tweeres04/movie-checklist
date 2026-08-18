# Movie Franchise Checklist

Personal watch-list app for movie-checklist.tweeres.com. Built in a claude.ai chat, handed off here to deploy and iterate.

## What it is
- Single-page checklist of the top 20 movie franchises ranked by per-film box office average (inflation-adjusted), with recommended specific films nested under several franchises (Star Wars spinoffs, MCU top 6, full Rocky/Creed run, etc.)
- Check off franchises/films; state syncs across devices via a tiny JSON API

## Architecture
- `public/index.html` — the whole frontend (vanilla HTML/CSS/JS, no build step)
- `server.js` — Express: serves `public/` + `GET/PUT /api/checks`
- Checks persist to `checks.json` in `DATA_DIR` (default: project root; `/data` in Docker)
- No auth — intended to sit behind the owner's proxy for personal use

## Deploy target
- Ubuntu homelab server, Docker + Nginx Proxy Manager + Cloudflare
- Deploy: `npm run deploy` — pulls origin/main on the server and rebuilds
- Container joins the external `proxy` network; NPM forwards movie-checklist.tweeres.com to `movie-checklist:3000` (no published host port)
- Data volume: `./data`. Not backed up, by choice — it's a for-fun app and the checks are cheap to redo.

## Possible next steps
- "Watched on" dates per film
- Pull real-time box office data instead of static numbers
