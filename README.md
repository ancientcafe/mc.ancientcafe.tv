# ancientcafe · minecraft site

Static site for the ancientcafe Minecraft server with an invite-request form.
Published with GitHub Pages at **https://mc.ancientcafe.tv** (repo `ancientcafe/mc.ancientcafe.tv`).

## Files

- `index.html` — the page (hero, server card, how to join, mods, rules, invite form)
- `styles.css` — palette / typography matched to the main ancientcafe.tv look
- `app.js` — copy-address button, live server status, post-submit banner
- `img/` — brand assets reused from ancientcafe.tv (+ `favicon.svg`)
- `CNAME` — custom domain for GitHub Pages (`mc.ancientcafe.tv`)

## Invite form

Static hosting, so the form posts (urlencoded, plain HTML POST — no CORS
needed) to the cafe's intake endpoint:

`https://benfrancis-server-m4.tail3bd70d.ts.net/request`

That is `intake.py` on this Mac (`~/hermes/active/minecraft-dashboard/`,
bound to 127.0.0.1:8100, published through **Tailscale Funnel**; LaunchAgent
`com.benfrancis.mc-intake`). Intake validates, rate-limits per IP (5 per
10 min, 120/h global), drops honeypot `_honey` fills silently, forwards to
the dashboard's localhost-only `POST /api/invite-request`, then 303-redirects
to `https://mc.ancientcafe.tv/?sent=1#invite` (shows the thank-you banner).
Requests appear in the dashboard's **Whitelist → Requests** section with
Whitelist / Dismiss buttons.

Fields: `minecraft_username` (required, Java 3–16 `[A-Za-z0-9_]`), `email`
(required), `your_name`, `connection`, `about_you`, `agrees_to_rules=yes`
(required).

**Tailscale Funnel prerequisite:** Funnel must be enabled for the tailnet
(one-time: `https://login.tailscale.com/f/funnel?node=npmZuRFkgi11CNTRL`).
Check with `tailscale funnel status`; if the mapping is ever lost restore it
with `tailscale funnel --bg 8100`.

## Live status

`app.js` polls the public `api.mcstatus.io` endpoint for `mc.ancientcafe.tv`
(SRV-aware) every 60 s and shows online/offline + player count + version,
falling back gracefully if the API is unreachable.

## Deploying

1. Push this folder to `ancientcafe/mc.ancientcafe.tv` on GitHub (branch `main`).
2. Repo Settings → Pages → Source: Deploy from branch `main`, folder `/ (root)`;
   custom domain `mc.ancientcafe.tv` (auto-filled from `CNAME`), HTTPS on.
3. DNS at Porkbun: `CNAME` record `mc` → `ancientcafe.github.io` (the SRV record
   `_minecraft._tcp.mc` for the game stays as-is — different hostname).
4. Wait for the TLS certificate, then submit the form once to trigger and
   confirm the Formsubmit activation email.

## Local preview

    /usr/bin/python3 -m http.server 8110 --directory .

Then open http://127.0.0.1:8110/.
