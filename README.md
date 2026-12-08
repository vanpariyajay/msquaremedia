# Msquaremedia — React theme

React 18, Vite and Tailwind CSS 3. Original white/orange/obsidian theme, fonts, SVG logo, images, page copy and data retained. Native JSX, no HTML injection. Home sections are independent components; detail pages share data-driven templates. Hash-based navigation supports direct links and browser history (e.g. `/#service:branding`).

## Run locally

Use Node.js 18+ (20+ recommended).

```sh
npm install
npm run dev
```

Open the URL printed by Vite. For production: `npm run build`, then `npm run preview`.

## Structure

- `src/pages`: eight top-level pages plus two reusable detail templates (21 views).
- `src/components`: home sections, header, footer, modals, strategy desk and technical panel.
- `src/data`: original service, industry, portfolio, blog, FAQ and other demo data.
- `src/context/SiteContext.jsx`: navigation and interaction state.
- `src/index.css`: original custom animations and styles.
- `tailwind.config.js`: original design tokens and local Tailwind configuration.

## Notes

The source contained malformed image bindings, service-number classes and footer route strings; these were repaired in JSX. External images and Google Fonts retain their original URLs and require network access. Contact/newsletter submissions and the strategy desk/AI simulator are frontend demonstrations, as in the original; no backend or real AI service is connected. Case-study metrics are retained as supplied demo content, not independently verified. Source syntax and unresolved identifiers were checked with TypeScript's parser/checker. Dependency installation could not be completed in the offline environment, so Vite production build and browser visual/interaction testing remain unverified.
