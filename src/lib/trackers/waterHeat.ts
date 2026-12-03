/**
 * The hot-day water switch (M-268, Grand Phase targets pass).
 *
 * A single boolean preference in the shared preferences document
 * under its own versioned key — so it syncs, exports and erases
 * with every other preference, exactly like the snack placement
 * (see snackPlacement.ts). While it is on, the resolved water
 * target carries the +500 ml hot-day allowance (HEAT_ALLOWANCE_ML
 * in lib/health/body.ts, applied after the 3,000 ml clamp).
 *
 * The flag is an INPUT, never a second formula: the call sites
 * that own the prefs (usePlan, useTrackers' water resolution,
 * useBodyProfile, the server engine) read it and pass it into
 * resolveProfile / bodyTargetsOf, so every surface's water figure
 * moves together — the M-267 one-source discipline, extended to
 * the switch. No authority publishes a fixed heat figure (EFSA's
 * adequate intake is scoped to moderate temperature; ICMR-NIN
 * 2024 confirms the need rises in very hot weather without a
 * number), so the switch and its copy present the allowance as a
 * guide for hot days, never a measurement.
 */

import { getPref, setPref } from "@/lib/prefs";

export const WATER_HEAT_KEY = "health.waterHeat.v1";

/** Parse a stored preference value. Only a stored boolean is a
 *  choice; anything else reads as no choice — the switch is off. */
export function parseWaterHeatAllowance(raw: unknown): boolean | null {
  return typeof raw === "boolean" ? raw : null;
}

/** The switch as it stands: off until the person turns it on. */
export function readWaterHeatAllowance(): boolean {
  return getPref(WATER_HEAT_KEY, parseWaterHeatAllowance, false);
}

export function setWaterHeatAllowance(on: boolean): void {
  setPref(WATER_HEAT_KEY, on);
}
