# lazo-share

The public lazopet.co website, served by a Cloudflare Worker (`lazo-share`).

- `share/index.html` — the share redeem page. Reads the token from the URL
  fragment (`/share#<token>` — the fragment never reaches servers or logs),
  POSTs it to the `redeem-share-link` Supabase Edge Function, and renders the
  permission-gated payload. Append `?env=dev` before the `#` to hit the dev
  project while testing.
- `index.html` + `assets/home/home.js` — landing page. The featured note changes
  every Monday (Eastern) from January 4, 2027; notes live in `home.js`, their
  slides in `assets/notes/`. The waitlist form calls the `join_waitlist` function
  in Supabase (see `lazo-backend`). `?env=dev` uses the dev project.
- `privacy/index.html` — privacy page for this website (not the app).
- `confirmed/` — where Supabase email-confirmation links land.
- `build.sh` — copies what gets published into `dist/`. **A new top-level page or
  folder must be added there.**
- `CNAME` — left over from GitHub Pages; Cloudflare doesn't use it.

## Publishing

A push to `main` publishes. Cloudflare settings:

- Build command: `mkdir -p dist && cp -r index.html share confirmed assets dist/`
  (superseded: Wrangler runs `build.sh` at deploy, see `wrangler.jsonc`)
- Deploy command: `npx wrangler deploy --assets dist --name lazo-share --compatibility-date 2026-12-01`

This repo is public; it contains no secrets. The Supabase project URLs and
publishable keys are public identifiers, redeem-share-link authorizes purely by
share token, and join_waitlist can add an email but never read the list.
