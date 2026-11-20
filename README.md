# Aerolens: aerial cinematography portfolio

Portfolio site for **Naga Raju**, DGCA certified drone pilot.

**Stack:** Next.js 16 (App Router, static) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lenis

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (fully static)
npm start
```

Deploy to Vercel as a standard Next.js project with no extra config. Set `NEXT_PUBLIC_SITE_URL`
(e.g. `https://aerolens.in`) once a custom domain exists. Without it, Vercel's production URL is used
for canonical, Open Graph and sitemap URLs.

## Editing content

| What | Where |
| --- | --- |
| Name, email, phone, socials, nav | `lib/site.ts` |
| Films, stills, categories, Google Drive links | `lib/work.ts` |
| Services and contact-form project types | `lib/services.ts` |
| Colours, fonts, easing | `app/globals.css` (`@theme`) |

## Adding a film

1. Encode three versions into `public/media/video/`:
   - `name.mp4`: muted loop, 1280px wide (`-crf 26 -an -movflags +faststart`)
   - `name-m.mp4`: muted loop for phones, 720px wide (`-crf 28 -an`)
   - `name-hd.mp4`: the original with audio, for the lightbox (`-c copy -movflags +faststart`)
2. Add a poster frame: `public/media/posters/name.webp`
3. Add an entry to `films` in `lib/work.ts`

Stills are frame grabs from the films (`public/media/stills/`). Add new photographs the same way via `stills`.

## Structure

```
app/            layout (fonts, SEO, JSON-LD), page, OG image, sitemap, robots, icons
components/     one file per section: Hero, About, Work, Showcase, Services, Approach, Contact, Footer
  drone/        DroneSvg (artwork) + FlightLayer (scroll-driven flight path)
  ui/           LoopVideo, Reveal, Cursor, Timecode
lib/            content
public/media/   optimised video, posters, stills, portrait, logo
```

### The flying drone

`components/drone/FlightLayer.tsx` defines waypoints per section (`DESKTOP` / `COMPACT`). Each
waypoint is anchored to the section's real position, so the route adapts to any content length.
Springs give it inertia, and horizontal velocity drives the bank angle. The final waypoint lands it on
`#landing-pad` (the footer wordmark). Users with reduced motion get a static drone in the hero instead.

### Contact form

There is no backend. The form composes the enquiry into the visitor's email app (`mailto:`) or
WhatsApp, addressed to the contact details in `lib/site.ts`. To receive submissions server-side
instead, add a route handler with an email provider (e.g. Resend) and post the form to it.

## Legacy

`_legacy/` holds the previous Django site, including the original unprocessed media. It is excluded
from deploys (`.vercelignore`) and can be deleted.
