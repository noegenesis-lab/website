# Upstream Attribution & Verified Facts

Facts verified via `gh` CLI and upstream repositories on 2026-12-30. Re-verify if upstream status, benchmarks, or repository visibility change.

## GitHub Organization & Parent

- Organization: `https://github.com/noegenesis-lab` (`NoeGenesis Lab`)
- Parent organization: `https://github.com/noctisynth` (`Noctisynth`, `noctisynth.org`)
- Public org tagline: `"Memory, logic and compute are the cogs in the clockwork of cognition. If we learn to manipulate them, intelligence and its secrets will be ours."`
- Existing GitHub org avatar reference archived at `.tmp/logos/github-logo.png`.

## Repositories & Visibility

| Track | Visibility | Attribution |
| --- | --- | --- |
| `noegenesis-lab/harness` | Public | Original open-source maintainer (`@noegenesis/harness-core`, `-dsh`, `-pi`, `-agy`, `-codex`). |
| `noegenesis-lab/RustingStrata` | Public fork of `RustingStudio/RustingStrata` | Upstream contributor. Authored merged PR [`RustingStudio/RustingStrata#537`](https://github.com/RustingStudio/RustingStrata/pull/537) (`feat(metal): add Apple Silicon Metal backend`, merged 2026-12-30, 49 files changed). |
| `enmODE` (`noegenesis-lab/enmode`) | Private / unpublished | Independent foundational research track on neural memory ODE stability and forward-mode sensitivity. Do not link or publish formulas. |
| `SeMODE` | Private / unpublished | Independent research track on selective persistence and self-evolving memory architectures. Do not link or publish formulas. |

## PR #537 Benchmark Conditions

Quoted from `RustingStudio/RustingStrata#537` body (collected on Apple M4 Pro, 48 GB unified memory, Q8 KV cache, model `Qwen4-35B-A3B-Uncensored-AD-Q5_K_M`, pre-rebase commit `53ed468a`):

- `pp512` (`--mtp 0`, Q8 KV): `682.2` vs `614.6` tok/s (`llama-bench`, `+11.0%`)
- `tg64` (`--mtp 0`, Q8 KV): `54.0` vs `45.7` tok/s (`llama-bench`, `+18.3%`)
- `16K` prefill (clean): `579.3` vs `460.8` tok/s (prior kernel, `+25.7%`)
- `tg128` (`--mtp 2` + Repair-LoRA, Q8 KV): `81.9` vs `40.9` tok/s (`llama-server`, `2.00×`)

Re-verify if updated post-rebase benchmark numbers are published upstream.
