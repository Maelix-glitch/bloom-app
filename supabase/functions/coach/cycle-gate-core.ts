/**
 * cycle-gate-core — the server-side half of the Coach cycle gate
 * (M-304, audit F-26/D6), kept pure (no Deno APIs, no fetch, no env)
 * so the exact code the function bundles is what vitest exercises,
 * the same pattern as consent-core.ts and billing-core.ts. index.ts
 * owns the transport: it reads the caller's own cycle record
 * (cycle_state, cycle_periods, cycle_entries) under the caller's JWT
 * — RLS scopes the reads to the caller, and there is no service-role
 * key in this function — and hands the outcome here.
 *
 * WHY THIS EXISTS: the client gate (src/lib/cycle/coachGate.ts)
 * decides whether the app SENDS cycle facts, but it reads
 * device-local stores, and a client that skipped it could send cycle
 * facts for an account that does not track a cycle at all — the F-26
 * defect, the Coach citing "cycle day 14" to a person who never
 * tracked one. This gate re-derives the same rule from the synced
 * account record before the facts reach the prompt: the synced mode
 * must be tracking/paused, and the account must hold at least one
 * synced period and one synced day entry.
 *
 * A STRIP IS NOT AN ERROR: the request proceeds with facts.cycle
 * nulled, and factsToPrompt's existing "does NOT track a cycle" line
 * is what the model sees. The gate fails closed on EVIDENCE, never on
 * service: a read that does not answer strips the facts as
 * `strip_unverified` — the Coach simply does not raise the cycle on a
 * turn it cannot verify, instead of citing facts it could not check.
 *
 * WHAT THIS GATE CANNOT SEE: the profile's cycle opt-out lives in
 * the client's onboarding record, not in cycle_state, so the server
 * cannot re-derive it — the client gate remains the only opt-out
 * check. A forged payload is still stopped here whenever the account
 * holds no synced cycle data (strip_no_data) or its synced mode is
 * off (strip_mode_off).
 */

export type CycleGateDecision =
  | { kind: "keep" }
  | { kind: "strip_unverified" }
  | { kind: "strip_mode_off" }
  | { kind: "strip_no_data" };

/**
 * The transport's outcome: `{ ok: false }` when any of the three
 * reads did not answer (network error, non-OK status, missing
 * config) — the fail-closed strip. `{ ok: true }` carries whatever
 * PostgREST returned for each table; the stored record then decides.
 */
export type CycleGateRead =
  | { ok: true; stateRows: unknown; periodRows: unknown; entryRows: unknown }
  | { ok: false };

/**
 * Pull the cycle mode out of a `cycle_state` PostgREST result: an
 * array of rows, the first row's `settings` the synced settings
 * document whose `mode` periodCloud.stateToRow writes. Any shape
 * that does not resolve to a string yields null — "no readable
 * mode", which the decision below treats as not tracking.
 */
export function extractCycleMode(stateRows: unknown): string | null {
  if (!Array.isArray(stateRows) || stateRows.length === 0) return null;
  const row = stateRows[0];
  if (!row || typeof row !== "object") return null;
  const settings = (row as { settings?: unknown }).settings;
  if (!settings || typeof settings !== "object" || Array.isArray(settings)) return null;
  const mode = (settings as { mode?: unknown }).mode;
  return typeof mode === "string" ? mode : null;
}

/** Rows in a PostgREST result; anything unreadable counts as none. */
export function countRows(rows: unknown): number {
  return Array.isArray(rows) ? rows.length : 0;
}

/**
 * THE decision. `hasCycleFacts` is whether the request's facts carry
 * a cycle section at all: without one there is nothing to strip and
 * the reads are never made (keep). With facts present, a failed read
 * strips unverified; a synced mode other than tracking/paused strips
 * as mode-off (a missing state row reads as no mode — not tracking);
 * and either kind of synced data missing strips as no-data. Only a
 * verified tracking/paused record with both kinds of data keeps.
 */
export function decideCycleGate(
  read: CycleGateRead,
  hasCycleFacts: boolean,
): CycleGateDecision {
  if (!hasCycleFacts) return { kind: "keep" };
  if (!read.ok) return { kind: "strip_unverified" };
  const mode = extractCycleMode(read.stateRows);
  if (mode !== "tracking" && mode !== "paused") return { kind: "strip_mode_off" };
  if (countRows(read.periodRows) === 0 || countRows(read.entryRows) === 0) {
    return { kind: "strip_no_data" };
  }
  return { kind: "keep" };
}
