/**
 * coachGate — the client half of the Coach cycle gate (M-304, audit
 * F-26/D6). Pure: the rule that decides whether the Coach's record may
 * carry cycle facts at all, named and tested instead of inline in
 * readCoachRecord (useCoachSystem.ts), where it used to live as a
 * ternary nobody could point at.
 *
 * THE RULE: cycle facts are sent only when the person has NOT opted
 * out of cycle tracking in their profile, their cycle mode is
 * "tracking" or "paused", AND their record holds real entries of
 * BOTH kinds — period logs and day logs. One kind alone is not a
 * record: leftover day entries with no period (or the reverse) are
 * exactly how the Coach once came to cite "cycle day 14" to a person
 * who does not track a cycle. No data → not a topic, ever.
 *
 * WHAT THIS GATE CANNOT SEE — it reads only THIS device's local
 * stores. It cannot see cycle data the person synced from another
 * device (a fresh device with an empty local record sends no cycle
 * facts even when the account holds real data — that false negative
 * belongs to the account-level-state rebuild, M-306), and it cannot
 * stop a client that simply skips it. That is why the rule is
 * re-checked server-side against the synced account record before
 * the facts reach the prompt (supabase/functions/coach/
 * cycle-gate-core.ts): the two ends state the same rule over the
 * data each can actually see.
 */

import type { CycleMode } from "./periodStore";

export interface CoachCycleGateInput {
  /** The profile's own "no cycle" answer (onboarding), when stored. */
  optedOut: boolean;
  /** The effective cycle mode for today (periodStore.effectiveMode). */
  mode: CycleMode;
  /** How many period logs the local record holds. */
  periods: number;
  /** How many day logs the local record holds. */
  dayLogs: number;
}

export function coachCycleAllowed(input: CoachCycleGateInput): boolean {
  if (input.optedOut) return false;
  if (input.mode !== "tracking" && input.mode !== "paused") return false;
  return input.periods > 0 && input.dayLogs > 0;
}
