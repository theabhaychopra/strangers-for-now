# Strangers for Now: website

The public landing page for Strangers for Now. Astro (static), GSAP + ScrollTrigger, Lenis.
Live on GitHub Pages: https://theabhaychopra.github.io/strangers-for-now/

## Run locally
```
npm install
npm run dev        # http://localhost:4321/strangers-for-now/
```

## Deploy
Push to `main`. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and publishes to Pages.

## Edit
- Copy: `src/data/site.ts`
- Page: `src/pages/index.astro`, styles in `src/styles/global.css`, motion in `src/scripts/motion.ts`
- Photos: `src/assets/photos` (AI-generated concept images, labelled as such on the page)
- Moving to a real domain: set `site` and `base: '/'` in `astro.config.mjs`, and update `public/robots.txt`.

Brand rules live in the brand kit; design notes in `DESIGN.md`.
