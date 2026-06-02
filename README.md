# mitya-orlov — website

Static informational site for the official distribution of **VedaPulse** and **Healeex Synergotron**, curated by Dr. Dmitry "Mitya" Orlov.

No build step. No frameworks. Pure HTML / CSS / vanilla JS.

## Structure

```
web/
├── index.html             Homepage (Hero, Products, Reviews, For Whom, Why Us, FAQs, Contact)
├── vedapulse.html         VedaPulse product page + ecosystem
├── healeex.html           Healeex Synergotron product page
├── about.html             About Dr. Dmitry Orlov (bio, conferences, interviews, book)
├── css/styles.css         Design system
├── js/main.js             Animations, carousels, parallax, nav
├── assets/                Hero header image, Himalaya, review avatars
├── dmitry/photos/         Dmitry portrait, conference, book cover
├── productos/             VedaPulse + Healeex media (images and videos)
│
├── netlify.toml           Build config, security headers, caching, redirects
├── _redirects             Clean URLs + legacy redirects
├── robots.txt             SEO
└── sitemap.xml            SEO
```

## Deploy to Netlify

### Option A — Drag & drop (fastest)

1. Go to <https://app.netlify.com/drop>
2. Drag this entire `web/` folder onto the upload area
3. Done. Netlify will assign a `*.netlify.app` URL automatically

### Option B — From a Git repository

1. Push this folder to GitHub/GitLab/Bitbucket
2. Netlify → New site from Git → pick the repo
3. **Build settings**: leave Build command empty; set Publish directory to `web` (or `.` if you push only this folder's contents)
4. Deploy

## Before going live

| Placeholder                  | Where                          | What to replace with         |
|------------------------------|--------------------------------|------------------------------|
| `info@mitya-orlov.com`       | all `.html` (mailto and text)  | real contact email           |
| `+34 600 000 000` / `wa.me/34600000000` | all `.html` (WhatsApp links)   | real WhatsApp number         |

Quick way to find & replace across the project:
```bash
grep -rl "info@mitya-orlov.com" .
grep -rl "34600000000" .
```

## About bandwidth (important on free tier)

This package is **~1.2 GB**, dominated by Healeex demo videos (Plasma Mode 256 MB, Deep Mode 209 MB, Physiotherapy 514 MB). Netlify's free tier gives 100 GB bandwidth per month.

If you expect significant traffic, consider:
- Uploading those big videos to YouTube / Vimeo and swapping the `<video>` tags for `<iframe>` embeds
- Or hosting them on a separate CDN

The smaller videos (Bio-Well experiment, GDV, Hybrid Plasma) and all images can stay on Netlify without issue.

## What was excluded from this build

To keep the deployment lean, the following internal assets were left out:
- `Healeex User Guide.mov` (1.4 GB) — not referenced
- `Dr. Prebeg - Next Human Interview.mp4` — not referenced
- `INTERNAL - NOT FOR PUBLIC/` (internal PDFs and manuals)
- `*.psd` source files
- Unused product/physio/wellness image variants (kept only the ones referenced in HTML)
- Synergotron logo PNG set (not referenced)

If you want any of these back, copy them from the original `Dmitry web/productos/` folder.

## Affiliate / payments disclaimer

This site processes **no payments**. All purchase CTAs link out to:
- VedaPulse → <https://vedapulse.com/portal/>
- Healeex → <https://healeex.com/>

Outbound links use `target="_blank" rel="noopener noreferrer"` and some are affiliate links — disclosed in the footer of every page.
