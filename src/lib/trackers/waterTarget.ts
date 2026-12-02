/**
 * The day's water target — ONE source (Brief v7 WATER slice; owner
 * directive 2026-11-20: the target is auto-set, and Nutrition and
 * Trackers stay synced).
 *
 * The figure is the body guide's: `bodyTargetsOf` in lib/health/body.ts
 * (a drinking-water share of EFSA's total-water adequate intake, plus
 * an activity allowance, clamped and rounded to the 50 ml grid — and,
 * since M-268, the person's switched-on hot-day allowance after the
 * clamp). That is not a new formula and not a copy of one — it is the
 * exact function the plan composer consults for the day's hydration
 * schedule, through `targetsFor` (the gated outcome wraps it). A plan's
 * `hydration.targetMl` and this resolver are the same number from the
 * same computation; the tests in waterTarget.test.ts prove it through
 * the real generator. (M-267 deleted the composer's old body-document
 * backstop input — the gated outcome is the plan's only water source
 * now, exactly as it is its only calorie source.)
 *
 * What this module adds is the single call site every non-composer
 * surface reads, so the Trackers tile, the flower and the Targets list
 * can never drift back to the old manual default (2,200 ml) while a
 * guide value exists. The stored manual goal is never rewritten — it
 * is superseded while a guide value exists and returns if the body
 * profile is cleared.
 *
 * THE RESOLUTION (fix, 2026-11-20 — live failure on the owner's own
 * account): the first cut of this module read the Trackers body pref
 * alone. A person whose numbers live in their **Assessment** — the
 * common case; the Assessment is where Bloom asks — has no body pref,
 * so the resolver returned null there and Trackers fell back to the
 * manual 2,200 ml while Nutrition's plan, resolved from the
 * Assessment, showed the real guide figure. `planWaterTargetMlOf`
 * below resolves the profile through the shared resolver
 * (`resolveProfile`, M-267 — the one assembly `usePlan` itself uses)
 * and applies `generatePlan`'s own source order, so the figure
 * Trackers shows is the plan's figure by construction, not by
 * coincidence.
 */

import { bodyTargetsOf, type BodyProfile } from "@/lib/health/body";
import { type AssessmentState } from "@/lib/assessment/state";
import { resolveProfile } from "@/lib/assessment/resolveProfile";
import { nutritionTargetsFromOutcome } from "@/lib/nutrition/targets";

import type { Goals } from "./core";

/** The guide's water target for this body profile, or null when the
 *  profile cannot produce targets (no height/weight/age yet). The
 *  hot-day switch (M-268) is an input, exactly as it is on the gated
 *  leg, so the two legs can never disagree by the allowance. */
export function waterTargetMlOf(
  profile: BodyProfile,
  today: string,
  waterHeatAllowance = false,
): number | null {
  return bodyTargetsOf(profile, today, { heatAllowance: waterHeatAllowance })?.waterMl ?? null;
}

/**
 * The day's water target from the SAME resolved profile the plan
 * uses — single source in fact.
 *
 * The assembly is `resolveProfile` (M-267): the one assembly
 * `usePlan` itself calls, no longer restated here. The choice
 * between the two candidate figures then follows `generatePlan`'s
 * own order: when the gated targets are the plan's targets, the
 * gated water figure stands (the body figure is its backup); when
 * they are refused or invalid, the body-profile figure leads and
 * the gated one backs it up. The body leg survives for the
 * body-document-only account, whose numbers the gated path cannot
 * resolve until they are stated in the Assessment — and since
 * M-267 the body document is a mirror of that same record, so the
 * two legs can no longer disagree about a person both describe.
 * Either way the number is the body engine's, from the person's
 * own metrics — no formula lives here.
 *
 * `resolveProfile`'s userId only stamps `HealthProfile.userId`; it
 * never reaches the safety classifier or the targets arithmetic
 * (neither reads it), so the resolver passes "local" — the same
 * fallback value `usePlan` itself uses when no session has answered.
 */
export function planWaterTargetMlOf(args: {
  assessmentState: AssessmentState;
  bodyProfile: BodyProfile;
  today: string;
  /** M-268: the person's hot-day switch, read by the caller that
   *  owns the prefs (useTrackers) and passed in as data. */
  waterHeatAllowance?: boolean;
}): number | null {
  const { gatedOutcome: gated } = resolveProfile({
    assessmentState: args.assessmentState,
    bodyProfile: args.bodyProfile,
    userId: "local",
    today: args.today,
    waterHeatAllowance: args.waterHeatAllowance === true,
  });
  const gatedWaterMl = gated.ok ? gated.targets.waterMl : null;
  const bodyWaterMl = waterTargetMlOf(args.bodyProfile, args.today, args.waterHeatAllowance === true);
  const gatedStands = gated.ok && nutritionTargetsFromOutcome(gated) !== null;
  return gatedStands
    ? (gatedWaterMl ?? bodyWaterMl)
    : (bodyWaterMl ?? gatedWaterMl);
}

/** The goals a surface should measure against: the stored goals with
 *  the water goal replaced by the guide's target when one exists. */
export function goalsWithWaterTarget(goals: Goals, waterTargetMl: number | null): Goals {
  return waterTargetMl === null ? goals : { ...goals, waterMl: waterTargetMl };
}
