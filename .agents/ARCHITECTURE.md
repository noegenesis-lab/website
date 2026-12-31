# Architecture

Concise module boundaries and dependency rules for the Astro static site.

## Boundaries

- **Pure simulation & math (`src/lib/*.ts`)**:
  - `phase-field.ts` — Generic Hopf-style radial normal form dynamics, regime classification, and particle stepping for the Hero interactive canvas.
  - `neural-field.ts` — Generic 3D radial potential-barrier manifold geometry, perspective projection, and particle deflection for the global background canvas.
  - Rule: Keep zero DOM, Canvas, or Astro imports inside `src/lib/`. All behavior in this layer must remain independently unit-testable via `node --test`.
- **Unit tests (`tests/*.test.ts`)**:
  - Executed directly with Node's native test runner (`pnpm test`), importing `.ts` modules explicitly (`allowImportingTsExtensions` in [tsconfig.json](../tsconfig.json)).
- **Bilingual content single source (`src/i18n/content.ts`)**:
  - Defines typed `SiteContent` interfaces and both `en` and `zh` objects. Page components read exclusively from `CONTENT[locale]`.
- **Layout & components (`src/layouts/`, `src/components/`)**:
  - `BaseLayout.astro` mounts `NeuralBackground` at `z-0`, scroll progress hairline at `z-70`, and page content inside `relative z-10`, plus IntersectionObserver reveals (`rule-draw`, `mask-reveal`, `fade-rule`) and Hero parallax.
  - `NeuralBackground.astro` renders the global potential-barrier manifold canvas calling `src/lib/neural-field.ts`.
  - `Hero.astro` renders the monumental identity column and opaque right-side phase-space instrument calling `src/lib/phase-field.ts`.
  - `Logo.astro` accepts `idPrefix` to guarantee unique `<clipPath>` IDs across multiple inline instances.
  - `ThreeCogs.astro`, `Manifesto.astro`, `Roadmap.astro`, `Footer.astro` are presentational sections consuming `SiteContent`.
- **Pages (`src/pages/`)**:
  - `index.astro` (`en`, default locale) and `zh/index.astro` (`zh`), configured via [astro.config.mjs](../astro.config.mjs).
- **Self-hosted font pipeline (`scripts/sync-fonts.mjs`, `public/fonts/`, `src/styles/fonts.css`)**:
  - `pnpm build && pnpm fonts:sync` extracts the exact character sets used across `src/i18n/content.ts` and built HTML pages (including `data-*` dynamic strings) into compact local WOFF2 subsets and emits `src/styles/fonts.css`.
- **Deployment & CI (`wrangler.jsonc`, `public/_headers`, `.node-version`, `.github/workflows/ci.yml`)**:
  - Deployed as a static site on Cloudflare Workers Static Assets (`wrangler.jsonc` → `./dist`) at `https://lab.noctisynth.org` (`pnpm build` → `dist/`, Node version pinned via `.node-version`).
  - `public/_headers` configures security headers and cache policies (`immutable` for hashed `/_astro/*`, `stale-while-revalidate` for `/fonts/*`).
  - `.github/workflows/ci.yml` runs `pnpm check`, `pnpm build`, and output/self-hosted-font verification on pushes and pull requests to `main`.
- **Tooling & ignored archives**:
  - Linting/formatting: [biome.json](../biome.json) (2-space indent, single quotes, `preset: "recommended"`).
  - Type checking: `tsrs --noEmit` plus `astro check` for `.astro` templates.
  - Draft logo renders and exploratory SVG scripts are kept in `.tmp/logos/` and ignored via [.gitignore](../.gitignore).
