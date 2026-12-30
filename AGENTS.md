# Project Context (`noegenesis-lab`)

Official bilingual static website for **NoeGenesis Lab / 认知创生实验室** (`github.com/noegenesis-lab`), built with Astro, Tailwind CSS, Biome, and `tsrs`.

## Navigation

| Topic | Document |
| --- | --- |
| Visual system, typography, logo, copywriting & privacy invariants | [.agents/specs/site-and-copy.md](.agents/specs/site-and-copy.md) |
| Module boundaries, pure math kernels & asset organization | [.agents/ARCHITECTURE.md](.agents/ARCHITECTURE.md) |
| Verified upstream attribution, benchmarks & reference wording | [.agents/evidence/upstream-attribution.md](.agents/evidence/upstream-attribution.md) |
| Scripts, dependencies & Node version contract | [package.json](package.json) / [mise.toml](mise.toml) |

## Repository Rules

- **Strict pre-publication privacy**: `enmODE` and `SeMODE` are unpublished private research tracks. Never publish their equations, constants, theorem labels, internal sub-architecture codenames, private repository links, or unpublished experiment metrics. Background/Hero canvases must remain strictly generic textbook visualizations.
- **Keep the chosen stack**: Do not migrate away from Astro or downgrade dependencies without explicit user approval. Use `pnpm` for dependencies, Biome for lint/format, `tsrs --noEmit` for TypeScript checks, and Node `>= 22.23.4` (`mise.toml`).
- **Editorial discipline**: Maintain strict logical parallelism across sibling items and monotonic progression across ordered items. Zero semicolons in bilingual prose (`;` / `；`). Never mention internal inspiration sources, self-conscious meta-commentary, or developer-side claims (telemetry/static-build slogans) in public copy.
- **Honest upstream attribution**: Always credit `RustingStudio/RustingStrata` as the upstream original project and describe our role accurately as upstream contributor (`PR #537` linked once, not repeated across every heading/row).
- **Keep `.tmp/` ignored**: Explorations and archived logo drafts live in `.tmp/` and are excluded by [.gitignore](.gitignore).
- **Verification before finishing**: Run `pnpm check && pnpm build` (or direct `./node_modules/.bin/*` equivalents with Node `>= 22.23.4` if offline/sandboxed).
