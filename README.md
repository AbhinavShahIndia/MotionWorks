# Motion Work Physiotherapy & Rehabilitation Centre — Website

A responsive single-page site for Motion Work, Badowala, Dehradun.
Built with **React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide icons**.

## Run locally

Requires Node.js 20+.

```powershell
npm install
npm run dev        # http://localhost:5173
```

## Build & preview

```powershell
npm run build      # type-checks, then outputs static files to /dist
npm run preview    # serves /dist locally
```

## Deploy

`/dist` is a fully static site. You can host it anywhere:

- **Netlify / Vercel / Cloudflare Pages**: build command `npm run build`, output directory `dist`.
- **Shared hosting (cPanel, Hostinger, etc.)**: run `npm run build` and upload the *contents* of `dist/` to `public_html/`.

No server rewrites are needed. The legal pages use hash routes (`#/privacy-policy`, `#/disclaimer`).

### Before going live
1. Set the real domain in `src/config/site.ts` → `url`, and update the domain in `public/robots.txt` and `public/sitemap.xml`.
2. Replace `reviews.googleProfileUrl` with the clinic's Google Business Profile review link.
3. Optional: paste the exact "Embed a map" URL from Google Maps and set `address.geo` coordinates.
4. Add real photos (see below) and Dr. Shivam Sharma's verified credentials.

## Editing content: `src/config/site.ts`

All business details live in **one file**:

| What | Where in `site.ts` |
|---|---|
| Name, phone, WhatsApp number & message | `site.contact` |
| Address, map query, coordinates | `site.address` |
| Working hours (also drive the "Open now" badge and structured data) | `site.hours` |
| Google rating, review count, profile link, verified reviews | `site.reviews` |
| Doctor bio, portrait, **credentials (empty by default)**, areas of care | `site.doctor` |
| Social links (hidden while `href` is empty) | `site.social` |
| Hero, intro, treatment & OG images | `site.images` |
| Services, conditions, treatments, why-us, FAQs, gallery | exported arrays |

SEO meta tags and JSON-LD (`MedicalBusiness` + `FAQPage`) are generated from this file at build time by a small plugin in `vite.config.ts`.

### Images
- Hero, intro, service and treatment images are **illustrative stock photos from Unsplash**, served as WebP/AVIF. They are not labelled as clinic photos.
- The **gallery and doctor portrait are clearly labelled placeholders**. Put real photos in `public/images/` (WebP, about 1600px wide), then:
  - gallery: `{ title: 'Clinic reception', src: '/images/reception.webp' }`
  - portrait: `doctor.portrait: '/images/dr-shivam.webp'`

### Integrity rules built into the content
- No invented qualifications, experience, awards or testimonials. Credentials render only when you fill them in.
- Patient reviews appear only if you add verified entries to `reviews.verified`.
- The enquiry form has no backend. It validates the input and then opens WhatsApp with a pre-filled message. The success screen tells the patient to **press Send in WhatsApp** to complete the enquiry.

## Project structure

```
src/
  config/site.ts         ← all editable content
  lib/links.ts           ← tel / WhatsApp / Maps URL helpers
  components/            ← one file per section + shared motion primitives
  App.tsx, main.tsx, index.css
public/                  ← favicon, robots.txt, sitemap.xml, manifest
```

## Animations
Built with Framer Motion. All motion is turned off for users who set `prefers-reduced-motion`. The site includes:
- a clip-path reveal on the hero image
- masked line-by-line headlines
- a hand-drawn "motion line"
- a scroll progress bar and a sliding active-nav pill
- staggered scroll reveals
- a cursor spotlight on service cards
- an interactive conditions panel
- a timeline spine in "Why Choose Us"
- a shared-element gallery lightbox
- counters for verified data only (5.0 rating, 7 reviews)
