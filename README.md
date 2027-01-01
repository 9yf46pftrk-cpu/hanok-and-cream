# Hanok & Cream — Korean Café, Dessert & Traditional Tea (site5)

Static English niche site. This folder is the GitHub Pages repository root —
push its contents as-is. **Current state: pre-launch.** Every page carries
`noindex, nofollow`, `robots.txt` disallows everything, and all URLs use the
`https://example.com` placeholder. There is intentionally **no CNAME file** yet.

## Structure

- `index.html` — home, with JS category filter (Cafés / Desserts / Traditional Tea)
- `articles/seoul-cafe-neighborhood-guide.html` — Seoul café neighbourhoods
- `articles/korean-traditional-tea-hangwa-guide.html` — traditional tea & hangwa
- `privacy.html` / `about.html` / `contact.html` / `terms.html`
- `assets/css/style.css`, `assets/js/config.js`, `assets/js/main.js`
- `images/*.webp` — Wikimedia Commons photos (see `CREDITS.md`)
- `sitemap.xml`, `rss.xml`, `robots.txt`, `ads.txt` (commented placeholder)

## Domain connection checklist

Do these in order when the real domain is ready:

1. **Pick the domain** and register it. Decide apex (`example.kr`) vs `www`.
2. **Replace the placeholder origin everywhere.** Search the repo for
   `https://example.com` and replace with the production `SITE_URL`
   (canonical, Open Graph, Twitter Card, JSON-LD, `sitemap.xml`, `rss.xml`).
   Also update `SITE_URL` in `assets/js/config.js`.
3. **Replace contact email** `contact@example.com` with the real inbox
   (footer/policy pages + `contact.html` mailto).
4. **GitHub Pages:** create the repo, push this folder, enable Pages from the
   default branch root. In repo Settings → Pages, set the custom domain —
   this creates the `CNAME` file for you (do not hand-create it before DNS).
5. **DNS at the registrar:**
   - Apex: `A` records to GitHub Pages IPs `185.199.108.153`,
     `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
     (verify current IPs in GitHub Docs before saving).
   - `www`: `CNAME` record to `<username>.github.io`.
   - Wait for propagation, then tick **Enforce HTTPS** in Pages settings.
6. **Open indexing (only after the site loads on the real domain):**
   - Remove `<meta name="robots" content="noindex, nofollow">` from every HTML head.
   - Replace `robots.txt` with an allow version, e.g.
     `User-agent: *` / `Allow: /` / `Sitemap: https://<domain>/sitemap.xml`.
7. **Analytics:** create the GA4 property, put the real `G-…` ID in
   `assets/js/config.js`, and uncomment the gtag snippet in each page head.
   Update `privacy.html` to describe analytics cookies.
8. **AdSense (when approved):** put the real `pub-…` ID in
   `assets/js/config.js`, uncomment the adsbygoogle snippet, and activate
   `ads.txt` by removing the `# ` and replacing `pub-XXXXXXXXXXXXXXXX`.
   Update `privacy.html` for advertising cookies / consent.
9. **Search Console:** add the domain property, verify via DNS TXT, submit
   `sitemap.xml`, and request indexing for the home page and both articles.
10. **Final check:** open every page on the live domain, click footer and
    related-guide links, confirm `rss.xml` and `sitemap.xml` show the real
    domain, and confirm no page still says `example.com`.

## Notes

- No build step. Edit HTML directly; keep the head block pattern
  (canonical / OG / Twitter / JSON-LD / RSS alternate) for new pages.
- New article = new file in `articles/`, a card on `index.html`
  (with a `data-category`), plus entries in `sitemap.xml` and `rss.xml`.
- Keep `CREDITS.md` and image captions — several photos are CC BY / CC BY-SA.
