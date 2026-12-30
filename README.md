# US Automotive Window Tint Laws & Stacked VLT Open Dataset

Open-source JSON reference dataset and deterministic optical math for US automotive window tint **Visible Light Transmission (VLT)** calculations, installation & removal cost benchmarks, and statutory state limits—maintained by **[TintCalc](https://tintcalc.com/)**.

## Live Browser Calculators (Zero Login)

- **[Interactive Window Tint Percentage Chart (5%–70% VLT)](https://tintcalc.com/window-tint-percentages)** — Compare daytime exterior privacy vs. night interior visibility on a Sedan, SUV, or Pickup Truck.
- **[Car Window Tint Cost Calculator](https://tintcalc.com/window-tint-cost-calculator)** — Estimate dyed, carbon, ceramic, and nano-ceramic installation pricing calibrated by 5-digit US ZIP code.
- **[Stacked Window Tint VLT Calculator](https://tintcalc.com/window-tint-calculator)** — Multiply factory glass VLT by aftermarket film percentage to preview exact meter readings.
- **[Window Tint Removal Cost Calculator](https://tintcalc.com/remove-window-tint-cost)** — Compare professional shop removal prices vs. DIY steamer kits and check rear defroster grid risks.

## Optical Stacked VLT Formula

Police tint meters and state inspection stations clamp onto the glass and measure the combined transmittance of **factory solar glass + aftermarket film**:

```text
Net VLT (%) = (Factory Glass VLT ÷ 100) × (Aftermarket Film VLT ÷ 100) × 100
```

| Factory Glass VLT | Aftermarket Film | Measured Net VLT |
|---|---|---|
| 70% (Standard OEM Front) | 50% Film | **35.0% Net VLT** |
| 70% (Standard OEM Front) | 35% Film | **24.5% Net VLT** |
| 70% (Standard OEM Front) | 20% Film | **14.0% Net VLT** |
| 20% (SUV Factory Rear Privacy) | 20% Film | **4.0% Net VLT** |

Reference JS helper included in [`vlt_calc.mjs`](./vlt_calc.mjs).

## Verified State Statutory VLT Summary (`data/states.json`)

| State | Front Side Min (Net VLT) | Back Side / Rear | Official Statute | Full Guide & Checker |
|---|---|---|---|---|
| **California** | >70% | Any darkness (dual mirrors) | Cal. Veh. Code § 26708 | [California Tint Laws](https://tintcalc.com/tint-laws/california) |
| **Texas** | 25% | Any darkness (dual mirrors) | Tex. Transp. Code § 547.613 | [Texas Tint Laws](https://tintcalc.com/tint-laws/texas) |
| **Florida** | 28% | 15% Sedan · 6% SUV/Van | Fla. Stat. § 316.2953 | [Florida Tint Laws](https://tintcalc.com/tint-laws/florida) |
| **New York** | 70% (inspected annually) | 70% Sedan · Any SUV/MPV | NY VTL § 375(12-a) | [New York Tint Laws](https://tintcalc.com/tint-laws/new-york) |
| **Illinois** | 35% uniform / 50% combo | 35% Sedan · Any SUV (50% front cap) | 625 ILCS 5/12-503 | [Illinois Tint Laws](https://tintcalc.com/tint-laws/illinois) |

## Files Included

- [`data/states.json`](./data/states.json) — Machine-readable state statutory limits, reflectivity caps, sticker rules, and official DMV URLs.
- [`data/pricing.json`](./data/pricing.json) — Vehicle body factors, coverage factors, 4 film tiers, US ZIP-prefix regional labor multipliers, and removal pricing ranges.
- [`vlt_calc.mjs`](./vlt_calc.mjs) — Zero-dependency ES module for stacked VLT calculations.

## Disclaimer & License

Informational automotive reference data only (not legal advice). Always confirm current regulations with your state DMV. Released under the [MIT License](./LICENSE).
