# NoeGenesis Lab Website

English | [中文](README.zh.md)

Official website for **NoeGenesis Lab** (`github.com/noegenesis-lab`), an independent research laboratory under [Noctisynth](https://github.com/noctisynth).

> "Memory, logic and compute are the cogs in the clockwork of cognition. If we learn to manipulate them, intelligence and its secrets will be ours."

## Overview

The site is a bilingual (`en` / `zh`) static Astro application presenting:

- **01 / Memory** — Two distinct, unpublished research directions (`Exponential Neural Memory ODE` / `enmODE` and `Self-Evolving Memory ODE` / `SeMODE`). Only high-level problem statements and research directions are published prior to release.
- **02 / Logic** — [`noegenesis-lab/harness`](https://github.com/noegenesis-lab/harness), an open-source framework for attention inversion, script-gated routing, and cross-harness multi-turn delegation.
- **03 / Compute** — Upstream contribution to [`RustingStudio/RustingStrata`](https://github.com/RustingStudio/RustingStrata) ([PR #537](https://github.com/RustingStudio/RustingStrata/pull/537)), adding an Apple Silicon Metal backend and unified-memory hybrid execution.
- **Axioms & Trajectory** — Three operational axioms and a three-stage research roadmap.

Visual system features a matte obsidian monochrome layout (`#08080a` / `#eceae4`), `0px` corners, a single oscilloscope-cyan accent (`#7cc6d4`), a full-viewport 3D radial potential-barrier background canvas, and an interactive Hero phase-space dial.

## Development

Requires **Node.js `>= 22.23.4`** (configured via [`mise.toml`](mise.toml)) and **pnpm**.

```bash
pnpm install
pnpm dev
```

Visit `http://localhost:4321/` (English) or `http://localhost:4321/zh/` (Chinese).

## Scripts

All scripts are defined in [`package.json`](package.json):

```bash
pnpm lint          # Biome lint check
pnpm format        # Format files with Biome
pnpm format:check  # Check formatting without writing
pnpm typecheck     # TypeScript check via tsrs
pnpm check:astro   # Astro template diagnostics
pnpm test          # Pure math unit tests (node --test)
pnpm check         # Run Biome, tsrs, astro check, and unit tests
pnpm build         # Build static output to dist/
pnpm preview       # Preview the production build locally
```

## License

Content and brand assets belong to NoeGenesis Lab. Upstream project attributions and third-party benchmarks are credited inline.
