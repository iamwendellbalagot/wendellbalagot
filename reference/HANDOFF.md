# Wendell Balagot — portfolio prototype

## Run
Open `index.html` directly, or run `python3 -m http.server 8000` from this folder and visit `http://localhost:8000`. No build step, npm packages, backend, or API keys. Navigation uses hashes and works on static hosting.

## Design contract
- Reference: `reference/home-approved.png` is the approved light homepage image. Keep its restrained editorial / blueprint mood. The prototype is the implementation reference for all five screens.
- Off-white monochrome canvas (#f8f7f4), near-black text (#171717), gray hairline rules; no accent colors, gradients, glass, glow, mountain art, or decorative backgrounds.
- JetBrains Mono via Google Fonts, with system monospace fallbacks when offline. No font binaries included.
- Fixed left navigation on desktop; compact collapsible navigation on mobile. Keep the home portrait modest and preserve the provided original photo, rather than generating a replacement.
- Home is about the person and expertise, not a project catalog or sales landing page. Preserve its whitespace. Projects, Notes, Experiments and About have their own views.
- Keep headings, spacing, line lengths, and readable contrast consistent across pages. Avoid adding generic dashboards, animated statistics, or skill badges.

## Files
- `index.html`: semantic content for all five tabs; inline SVG icon definitions and schematic illustrations.
- `styles.css`: design tokens, all layouts, responsive breakpoints and accessibility styles.
- `app.js`: hash-based routing, active navigation, document title, focus, and mobile menu behavior.
- `assets/portrait.webp`: original user-supplied portrait.
- `reference/home-approved.png`: approved design reference, not a runtime asset.

## Content constraints
- Bio and project descriptions are drawn from the supplied GitHub README. Preserve the current employer's anonymity. The About page includes GoGo Xpress, Samsung Research, international collaboration, and current cybersecurity/AI work without naming the current employer or team.
- Projects: Rook, Laplace, PLYTH, RastJS; no invented release dates, metrics, or maturity claims. Confirm current project descriptions before production launch.
- Notes: proposed topics, deliberately labeled planned writing; not published articles. Replace with real articles when supplied.
- Experiments: the 40,000+ combined views figure comes from the supplied README, not a live count. Notebook topics are based on prior profile discussion; links intentionally go to the Kaggle profile until individual notebook URLs are confirmed. Project and experiment illustrations are conceptual, not product screenshots or actual results.
- Contact: LinkedIn, GitHub, Kaggle only. The sidebar envelope opens About, where contact links are available; no invented public email.

## Agent implementation
Treat this as a completed visual and interaction prototype, not a production CMS. Port it to the requested framework if needed, retaining design tokens, layout, semantic structure, and accessible navigation. Keep the homepage compact; do not move the project list or experiments back into the homepage. Add real notes and notebook URLs only after they are supplied or verified. Ensure focus states, direct route access, back/forward history, mobile overflow, and keyboard navigation continue working.

## Validation
JavaScript syntax, CSS parsing, section IDs, internal link targets and local portrait asset passed static checks. Browser rendering/interaction verification was blocked by the execution environment browser policy. Verify the five routes and responsive layouts in a regular browser before deployment.
