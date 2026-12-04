import type { Meal } from "@/lib/nutrition/types";

/**
 * The Today's focus selector (M-299; night rule M-302): ONE next
 * meaningful action for the Overview hero, derived deterministically
 * from the person's real state — never an action the data does not
 * support. Pure: the page reads its hooks and hands the facts in;
 * the words live in lib/reasons.ts (todaysFocusCopy).
 *
 * Priority:
 *   1. no plan for today, and one can be generated → create-plan
 *   2. a plan exists and a meal is still unlogged → next-meal
 *   3. mood not logged today → log-mood
 *   4. otherwise → all-done (an honest line, no action)
 *
 * A refused plan skips the plan steps entirely: the card never
 * offers an action the engine would refuse. An existing plan with
 * every meal logged falls through to the mood step, exactly like
 * a finished plan should.
 *
 * THE NIGHT RULE (M-302, owner report 2026-12-04: at ~2 AM the card
 * offered "Log breakfast" for a day that had barely begun): the
 * calendar day rolls at midnight, but the person's night has not
 * ended. Between 00:00 and 05:00 local, when the next unlogged meal
 * is the plan's FIRST meal, the card previews it — the meal named
 * as coming up, with NO log action, the same no-button honesty as
 * the all-done state. From 05:00 the normal action returns. A
 * next meal that is NOT the day's first (an unlogged dinner on an
 * outdated plan at 1 AM — the previous evening's meal, still open)
 * keeps its log action through the night: it belongs to the evening
 * that is still ending, not the morning that has not started.
 * Presentation only: the day boundary and the plan model are
 * untouched.
 */
export type TodaysFocus =
  | { kind: "create-plan" }
  | { kind: "next-meal"; meal: Meal; label: string; name: string }
  | { kind: "next-meal-preview"; label: string; name: string }
  | { kind: "log-mood" }
  | { kind: "all-done" };

export interface TodaysFocusInput {
  planAvailability: "none" | "refused" | "exists";
  nextMeal: { meal: Meal; label: string; name: string; first: boolean } | null;
  moodLogged: boolean;
  /** The reader's local hour, 0–23. */
  hour: number;
}

/** The night window's end: [00:00, 05:00) local previews; 05:00 acts. */
export const NIGHT_PREVIEW_END_HOUR = 5;

export function todaysFocus(input: TodaysFocusInput): TodaysFocus {
  if (input.planAvailability === "none") return { kind: "create-plan" };
  if (input.planAvailability === "exists" && input.nextMeal) {
    if (input.hour < NIGHT_PREVIEW_END_HOUR && input.nextMeal.first) {
      return {
        kind: "next-meal-preview",
        label: input.nextMeal.label,
        name: input.nextMeal.name,
      };
    }
    return {
      kind: "next-meal",
      meal: input.nextMeal.meal,
      label: input.nextMeal.label,
      name: input.nextMeal.name,
    };
  }
  if (!input.moodLogged) return { kind: "log-mood" };
  return { kind: "all-done" };
}
