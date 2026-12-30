/**
 * Deterministic optical stacked VLT math for automotive window glass + tint film.
 * Interactive calculator: https://tintcalc.com/window-tint-calculator
 */

export function stackedVlt(factoryVltPct, filmVltPct) {
  return Math.round(((Number(factoryVltPct) * Number(filmVltPct)) / 100) * 10) / 10;
}

export function darkestLegalFilm(factoryVltPct, stateMinNetVltPct) {
  if (stateMinNetVltPct <= 0) return 5;
  return Math.min(99, Math.ceil((stateMinNetVltPct / factoryVltPct) * 100));
}
