# Motion Work Physiotherapy — Vercel edition (Astro)

A static, Vercel Hobby–ready rebuild of the Motion Work Physiotherapy & Rehabilitation Centre website
(Badowala, Dehradun). It is fully self-contained: it does **not** depend on the parent project folder.

- **Stack:** Astro 7 (static output) · TypeScript · Tailwind CSS v4 · Content Collections · MDX blog
- **Client JS:** one small vanilla TypeScript file (~4 KB gzipped). No React, no SSR, no API routes, no serverless functions.
- **Pages:** `/`, `/privacy-policy/`, `/disclaimer/`, `404`, and `/blog/` + `/blog/<slug>/` once articles exist.

---

## Run locally

Requires Node.js **22.23.4 or newer**.

```bash
cd vercel-deployment
npm install
npm run dev        # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check (`astro check`) then build static files to `dist/` |
| `npm run preview` | Serve the built `dist/` folder locally |
| `npm run check` | Type-check only |

---

## Deploy to Vercel (free Hobby plan)

### 1. Put the code on GitHub

You can push the whole parent project or only this folder; both work.

**Whole project (this folder stays a subfolder):**

```bash
cd MotionWorks                       # the parent folder
git init
git add .
git commit -m "Motion Work website"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

`node_modules`, `dist`, `.astro` and `.env` files are already ignored by `.gitignore`.

### 2. Import into Vercel

1. Sign in at <https://vercel.com> with GitHub → **Add New… → Project** → pick the repository → **Import**.
2. **Root Directory:** click *Edit* and choose **`vercel-deployment`**. Skip this if the repo contains only this folder.
3. **Framework Preset:** *Astro* (auto-detected). Leave the defaults:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. (Optional) **Environment Variables:** add `SITE_URL` (see below).
5. Click **Deploy**.

No `vercel.json` is needed. Every push to `main` redeploys automatically, and pull requests get preview URLs.

### 3. Custom domain (optional)

In Vercel, go to **Project → Settings → Domains**, add your domain and follow the DNS instructions. Then set `SITE_URL` to that
domain and redeploy, so canonical links, the sitemap and social tags use it.

---

## Environment variables

There are **no secrets** in this project. One optional, public variable is supported:

| Variable | Required | Purpose |
| --- | --- | --- |
| `SITE_URL` | No | Public site URL without a trailing slash, e.g. `https://www.motionworkphysio.in`. Used for canonical URLs, Open Graph tags, `robots.txt` and the sitemap. |

The site URL is chosen in this order:

1. `SITE_URL`
2. Vercel's built-in `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets automatically
3. A placeholder in `astro.config.mjs`

Copy `.env.example` to `.env` for local use; `.env` is git-ignored.

---

## Editing content

| What | Where |
| --- | --- |
| Clinic name, phone, WhatsApp, address, hours, doctor, ratings, SEO title/description, social links, hero images | `src/config/site.ts` |
| Services, conditions, treatments, "why choose us", gallery, FAQs | `src/content/data/*.json` (validated by `src/content.config.ts`) |
| Legal pages | `src/pages/privacy-policy.astro`, `src/pages/disclaimer.astro` |
| Colours, fonts, animations | `src/styles/global.css` |

Each JSON item has an `order` field that controls its position. If a value doesn't match the schema, the build fails with a
clear message instead of publishing a broken page.

### Doctor's credentials and portrait

`doctor.credentials` and `doctor.portrait` in `site.ts` are intentionally empty. Add them only once they are verified.
The portrait can be a file in `public/images/` (e.g. `/images/dr-shivam.jpg`).

### Clinic photos

The gallery shows labelled placeholders until real photos are added. Put images in `public/images/gallery/` and set `src`
(and a descriptive `alt`) for each item in `src/content/data/gallery.json`. Other photos are illustrative stock images from
Unsplash, served from Unsplash's CDN in AVIF/WebP with responsive sizes. Swap them for clinic photos when available.

### Writing a blog article

1. Copy `src/content/blog/_example-post.mdx.txt` to `src/content/blog/my-article.mdx`.
2. Edit the front matter (`title`, `description`, `pubDate`, …) and write in Markdown/MDX.
3. Set `draft: false` and push.

The `/blog/` page, the **Blog** nav link, sitemap entries and Article structured data appear automatically. While there
are no published articles, none of the blog pages exist, so there are no empty pages.

---

## SEO

- Per-page `<title>`, meta description, canonical URL, Open Graph and Twitter cards
- JSON-LD:
  - `MedicalBusiness` / `Physiotherapy`: address, opening hours, lead physiotherapist, rating 5.0 from 7 Google reviews
  - `FAQPage`
  - `Article` on blog posts
- `sitemap-index.xml` (via `@astrojs/sitemap`) and `robots.txt`. The 404 page is `noindex` and left out of the sitemap.
- Legacy URLs from the previous single-page app (`/#/privacy-policy`, `/#/disclaimer`) are redirected in the browser to
  `/privacy-policy/` and `/disclaimer/`. Hash fragments never reach the server, so a server-side redirect isn't possible.

---

## Project structure

```
vercel-deployment/
├─ astro.config.mjs        # static output, site URL, MDX + sitemap, Tailwind
├─ public/                 # favicon, manifest (copied as-is)
└─ src/
   ├─ components/          # one .astro file per section (Header, Hero, Services, …)
   ├─ config/site.ts       # business details & SEO copy
   ├─ content/data/*.json  # services, conditions, treatments, FAQs, gallery, …
   ├─ content/blog/        # MD/MDX articles
   ├─ content.config.ts    # collection schemas
   ├─ layouts/             # BaseLayout (head/SEO), PageLayout (sub-pages)
   ├─ lib/                 # links, image URLs, JSON-LD, blog helpers
   ├─ pages/               # routes
   ├─ scripts/main.ts      # all interactivity (vanilla TS)
   └─ styles/global.css    # theme tokens, components, animations
```

---

## Free-tier notes and limitations

- **Vercel Hobby is for personal, non-commercial use.** A business site for a clinic may need the Pro plan under
  Vercel's terms. A static Astro site also runs unchanged on Netlify, Cloudflare Pages or GitHub Pages.
- Bandwidth is light because images come from Unsplash's CDN and the site is plain static HTML/CSS. Self-hosted
  photos you add later count towards Vercel bandwidth (Hobby includes 100 GB/month).
- The booking form has **no backend**. It validates input, then opens WhatsApp with a prefilled message; nothing is stored
  or emailed. Adding email delivery would need a third-party form service or a serverless function.
- Third-party requests: Google Fonts, Unsplash images, the Google Maps embed (loaded only when scrolled into view) and wa.me links.
- `npm audit` reports moderate advisories in build-time tooling (`css-what`, pulled in by the type-checker). They don't ship
  to visitors.
