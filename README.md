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

Static hosting, so the form posts directly to **Formsubmit.co**
(`https://formsubmit.co/ancientcafetv@gmail.com`). Hidden fields:

- `_subject`: "Minecraft invite request — ancientcafe"
- `_template`: `table` (readable email layout)
- `_captcha`: `false` (honeypot `_honey` field handles bots)
- `_next`: `https://mc.ancientcafe.tv/?sent=1#invite` (shows the thank-you banner)

**First-time setup:** the very first submission triggers an activation email to
ancientcafetv@gmail.com — click its activation link once and all later
submissions arrive normally.

Fields emailed per request: `minecraft_username` (required, Java 3–16
`[A-Za-z0-9_]`), `email` (required reply-to), `your_name`, `connection`,
`about_you`, `agrees_to_rules`.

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
