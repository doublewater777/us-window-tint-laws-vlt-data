# TintCalc (`tintcalc.com`) — Local SSOT Data & Architecture Repo

- **Live URL**: https://tintcalc.com
- **Platform Site ID**: `s_3l0h6164575546` (Cloudflare Workers Edge)
- **Analytics (PVUV)**: Site `5wVYdur2`
  - Funnel `f32w77FM`: Cost Calculator → Tool Interact → Estimate Complete → ZIP Submit → Quote Interest Email
  - Funnel `DzGHxWoT`: State Law Page → Tool Interact → Cost Calculator → ZIP Submit
- **Launch Date (D0)**: `2026-12-29` (Week-1 10 core pages + 4 trust pages; 0 check errors, 0 warnings)

## Structure
- `data/states.json` — Verified statutory VLT limits (CA, TX, FL, NY, IL) with DMV links & Sedan/SUV splits
- `data/pricing.json` — Vehicle/coverage/film pricing matrix, US ZIP-prefix labor multipliers, and removal cost parameters

## Core Rules
- Keep Week-1 content pages strictly at 10 until D14 GSC indexing & Top-20 non-brand impressions pass.
- Lock TDH (Title / Description / H1 / URL) once pages begin ranking.
- Zero AI API costs; 100% client-side optical math and pricing calculators.
