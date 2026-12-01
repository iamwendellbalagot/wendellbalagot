# Wendell Balagot — portfolio

An engineering-focused personal portfolio built with Astro, TypeScript, and custom CSS. Its visual system uses a restrained blue palette, compact technical labels, and project explanations. The design reference is preserved in `reference/` but is not part of the production site.

## Development

Use Node.js 22.23.4 or newer.

```sh
npm ci
npm run dev
```

## Validate and build

```sh
npm run check
npm run build
```

Astro generates five independent static pages in `dist/`. Deploy that directory to a static host. No application server, database, API keys, or server-side runtime is required in production.

```sh
npm run preview
```

The development and preview servers are local tools only; neither is required to serve the deployed site.

## Structure

- `src/pages/`: Home, Projects, Notes, Experiments, and About.
- `src/layouts/SiteLayout.astro`: document metadata and shared page shell.
- `src/components/`: navigation, icons, page introductions, project cards, and career timeline.
- `src/data/site.ts`: profile links, projects, planned notes, experiments, and experience.
- `src/styles/global.css`: responsive theme, layouts, and reduced-motion support.
- `public/`: original portrait, favicon, and downloadable CV.

Navigation uses normal page URLs and works without JavaScript. The only client script controls the mobile menu. The homepage leads with technical interests, project summaries, and career context. Planned notes remain accessible at `/notes/` but are not featured in primary navigation. Notes use native HTML disclosure elements. Browsers supporting cross-document view transitions receive subtle page transitions, with a reduced-motion fallback. Project sketches are explicitly labeled conceptual, not implementation diagrams.

## Content

Career details come from `2025_CV.pdf` and profile information supplied by Wendell. The site uses “Trend AI” as requested and records the CV’s legal employer name in the timeline. Notes are clearly marked as planned writing. Experiment links lead to the Kaggle profile, not unverified notebook URLs. Project descriptions follow supplied profile text and should be reviewed when the repositories change.
