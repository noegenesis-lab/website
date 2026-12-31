# Site Design & Copy Invariants

Single source of truth for visual styling, typography, branding, and public copywriting rules.

## Visual System

- **Theme**: Matte obsidian monochrome (`#08080a` ground, `#eceae4` bone ink, `#939089` muted ash, `#63605b` dim ash) with crisp hairline rules (`rgba(236, 234, 228, 0.12)`).
- **Single surgical accent**: `--color-accent: #7cc6d4` (pale oscilloscope cyan) defined once in [src/styles/global.css](../../src/styles/global.css). Keep accent swapping a one-line change.
- **Geometry**: Strictly `0px` corners across all layout cards, controls, buttons, bars, and indicators. Do not reintroduce rounded cards, drop shadows, SaaS pill badges, or blurred gradient blobs.
- **Structural borders vs. background canvas**:
  - Preserve full-bleed horizontal/vertical architectural section rules (`Header`, `Hero` split, `ThreeCogs`, `Manifesto`, `Roadmap`, `Footer`).
  - Keep the **Hero right-side oscilloscope column** opaque (`bg-[#050506]`) so its local phase field never collides with the global background animation.
  - Keep the global 3D radial potential-barrier manifold (`NeuralBackground.astro`) free of hard outer contour rings or heavy dark vignette edges; outer contour rings and radial meridians dissolve softly into `#08080a`.
  - Keep content sections (`ThreeCogs`, `Manifesto`, `Roadmap`, `Footer`) transparent over the global background manifold so the animation flows continuously beneath them.
- **Typography**: Self-hosted, precisely subsetted WOFF2 fonts in `public/fonts/` declared via [src/styles/fonts.css](../../src/styles/fonts.css) (zero external font requests; per-locale `<link rel="preload">` and `font-display: block` prevent multi-stage FOUT). `IBM Plex Sans` + `Noto Sans SC` for UI/body, `Newsreader` (italic) + `Noto Serif SC` (upright in `zh-CN` to avoid faux oblique) for the Hero tagline quote, `IBM Plex Mono` (+ `Noto Sans SC` fallback) for indices, metrics, and code, and a swappable `--font-display-zh` token (`ZCOOL XiaoWei`) for Chinese display headings (`h1`, `h2`, and `h3.mask-reveal`) via `html[lang="zh-CN"]` rules in [src/styles/global.css](../../src/styles/global.css). Regenerate subsets with `pnpm build && pnpm fonts:sync` whenever copy adds new Chinese characters. Never apply CSS `uppercase` to Greek parameter labels such as `μ`.
- **Logo**: Use the refined gravitational-lens + piercing-ray SVG in [src/components/Logo.astro](../../src/components/Logo.astro) and [public/favicon.svg](../../public/favicon.svg). Keep unique `idPrefix` values per inline instance (`header`, `hero`, `footer`) so `<clipPath>` IDs never collide. Hover triggers a restrained ray thrust and cyan core shift (no continuous spinning).

## Copywriting & Structure

- **Names**: English `NoeGenesis Lab`; Chinese `认知创生实验室`. Parent organization `Noctisynth` (`github.com/noctisynth`) is credited cleanly in the footer.
- **Tagline**:
  - EN: `"Memory, logic and compute are the cogs in the clockwork of cognition. If we learn to manipulate them, intelligence and its secrets will be ours."`
  - ZH: `「记忆、逻辑和算力是构成认知的基本零件。如果我们能学会操纵它们，我们就能解密并掌控智能。」` (explicit line break after `。`).
- **Tone**: Grounded, logical, unapologetically ambitious where supported by facts and constraints. Zero mysticism, zero gaming/inspiration-source references, zero developer-only slogans (e.g., no telemetry/static-build footers), and **zero semicolons in bilingual prose**.
- **Hero restraint**: Only Logo, wordmark, subline, tagline, and primary/secondary links on the left; borderless phase canvas, `[Pause]`/`[Resume]`, regime readout, and minimal `μ` slider on the right. No redundant captions, hint text, or `01/02/03` directory lists in the Hero.
- **01 / Memory**: Present **`Exponential Neural Memory ODE` (`enmODE`)** and **`Self-Evolving Memory ODE` (`SeMODE`)** as two distinct, parallel unpublished projects (each with Problem / Direction / Focus). Keep all formulas, constants, internal sub-architecture codenames, and unpublished metrics strictly private.
- **02 / Logic**: Keep the interactive pipeline concise: `External Events → Agent Gate Script → noop | stage | inject | followup | steer` (`外部事件 → Agent 门控脚本 → ...`).
- **03 / Compute**: Credit `RustingStudio/RustingStrata` as upstream original. Link `PR #537` once on the left rail (and via the index entry URL) instead of repeating it across headings, summaries, and captions. Benchmark table keeps the `Baseline` column header, hides per-row baseline text directly above the bars, and renders long `2px` comparison bars (`w-56 sm:w-72`).
- **Axioms & Trajectory**:
  - Three parallel operational axioms following `construction → falsification → scoping` (`机制先于经验` / `证伪先于外推` / `边界先于结论`).
  - Three monotonically ordered trajectory stages (`独立原语锻造` → `公开验证与校准` → `三轴耦合闭环`).
  - Compact bottom index strictly ordered `Memory (enmODE, SeMODE) → Logic (harness) → Compute (RustingStrata)`.
