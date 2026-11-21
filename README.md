# Rua'a Alshadfan — Portfolio

Personal portfolio for a UI/UX & Visual Designer. Built with **Next.js 16**, **Tailwind CSS v4**, **Motion** (Framer Motion) and **Lenis** smooth scroll.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to <https://vercel.com/new>, import the repo.
3. Vercel auto-detects Next.js — no settings needed. Click **Deploy**.

Or from the terminal: `npx vercel` (then `npx vercel --prod`).

## Editing content

All text lives in [`lib/data.ts`](lib/data.ts): profile, links, projects, experience, education, services and tools.

### Adding real project screenshots

Each project currently shows an animated CSS mockup. To use real work instead:

1. Put the image in `public/projects/` (e.g. `public/projects/vetpro.png`).
2. In `lib/data.ts`, add `image: "/projects/vetpro.png"` to that project.
3. Optionally add `link: "https://www.behance.net/gallery/..."` to point the card at its case study.

### Résumé

The downloadable CV is `public/Ruaa_Alshadfan_Resume.pdf` — replace the file to update it.

## Animation features

- Preloader with multilingual greetings and counter, curtain exit
- Lenis smooth scrolling
- Custom blend-mode cursor with contextual labels
- Magnetic buttons, letter-roll hover links
- Hero: staggered letter reveal, mouse spotlight grid, Figma-style selection frame and multiplayer cursors
- Scroll-velocity marquee
- Scroll-linked word-by-word text reveal
- Sticky stacking project cards with parallax mockups
- Scroll-drawn experience timeline
- Spotlight + 3D tilt service cards, draggable toolkit chips
- Curved section transition into the contact footer
