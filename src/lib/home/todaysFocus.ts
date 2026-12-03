import type { Meal } from "@/lib/nutrition/types";

/**
 * The Today's focus selector (M-299): ONE next meaningful action
 * for the Overview hero, derived deterministically from the
 * person's real state — never an action the data does not support.
 * Pure: the page reads its hooks and hands the facts in; the words
 * live in lib/reasons.ts (todaysFocusCopy).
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
 */
export type TodaysFocus =
  | { kind: "create-plan" }
  | { kind: "next-meal"; meal: Meal; label: string; name: string }
  | { kind: "log-mood" }
  | { kind: "all-done" };

export interface TodaysFocusInput {
  planAvailability: "none" | "refused" | "exists";
  nextMeal: { meal: Meal; label: string; name: string } | null;
  moodLogged: boolean;
}

export function todaysFocus(input: TodaysFocusInput): TodaysFocus {
  if (input.planAvailability === "none") return { kind: "create-plan" };
  if (input.planAvailability === "exists" && input.nextMeal) {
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
