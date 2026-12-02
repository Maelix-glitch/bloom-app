/**
 * The ONE resolved profile (M-267 — the single-profile slice).
 *
 * Before this module, three assemblies of "the person" existed and
 * each surface picked one: the plan assembled the Assessment-led
 * profile privately inside `usePlan`; Trackers' water target
 * re-assembled it step for step in `planWaterTargetMlOf`; the server
 * engine restated it a third time. Beside them, the Trackers body
 * document (`health.body.v1`) fed its own targets to its own
 * surfaces, so two records of the same person could disagree — and
 * did, live, on the owner's account (plan water 1,700 ml from a
 * frozen plan vs 2,400 ml from the live resolver, after an Assessment
 * retake the body doc never heard about; his Trackers-editor edit
 * then wrote the doc the plan never reads, so "the plan didn't
 * change").
 *
 * The design, in one paragraph: the Assessment-led assembly is the
 * only assembly, and it lives here — `resolveProfile` is the exact
 * computation `usePlan` used to inline (Assessment profile, goal
 * filled from the body profile when the Assessment never stated one,
 * safety classified on the effective profile, gated targets).
 * `usePlan`, `planWaterTargetMlOf` and the server engine all call
 * it. The body document is not retired: it becomes a MIRROR,
 * projected from the Assessment answers on every answers write
 * (`mirrorAssessmentToBody`), so every surface that still reads it
 * (HealthTools, Nutrition BMR/TDEE, the Twin, Today, Coach, voice,
 * Trainer) reads numbers derived from the one record. The mirror
 * writes only fields the Assessment actually states — a null answer
 * never overwrites, so the body defaults (activity "light", goal
 * "maintain") stop masquerading as answers the person gave. `units`
 * is the one field that stays body-owned by design: the Assessment
 * has no units answer (it is a display preference, and feeds no
 * arithmetic).
 *
 * No formula lives here and none changed: the arithmetic is still
 * `bodyTargetsOf`, reached through `targetsFor` exactly as before.
 * This module only funnels the inputs.
 */

import { getPref, setPref } from "@/lib/prefs";
import {
  BODY_KEY,
  DEFAULT_BODY,
  parseBodyProfile,
  type BodyProfile,
} from "@/lib/health/body";
import {
  ASSESSMENT_KEY,
  EMPTY_ASSESSMENT_STATE,
  parseAssessmentState,
  toHealthProfile,
  type AssessmentAnswers,
  type AssessmentState,
} from "./state";
import {
  clampRate,
  toSafetyInput,
  type HealthProfile,
} from "@/lib/vitalis/domain/profile";
import { classifySafety } from "@/lib/vitalis/safety/classify";
import type { SafetyAssessment } from "@/lib/vitalis/domain/safety";
import {
  LEGACY_ACTIVITY,
  legacyGoal,
  targetsFor,
  type BodyTargetsOutcome,
} from "@/lib/vitalis/calc/body";

export interface ResolvedProfile {
  profile: HealthProfile;
  safety: SafetyAssessment;
  gatedOutcome: BodyTargetsOutcome;
}

/**
 * The Assessment-led assembly — the single source of truth every
 * target in the app is computed from. The goal fill happens BEFORE
 * classification, so safety judges the effective goal too (the
 * underweight-loss rule depends on it): a person who only ever set
 * their goal on Trackers has still told Bloom their goal.
 */
export function resolveProfile(args: {
  assessmentState: AssessmentState;
  bodyProfile: BodyProfile;
  userId: string;
  today: string;
  /** M-268: the person's hot-day water switch (health.waterHeat.v1),
   *  read by the call sites that own the prefs (usePlan, the
   *  Trackers water resolver, the server engine) and passed in as
   *  data — the resolver itself stays a pure function of its
   *  inputs. It reaches exactly one number: the resolved water
   *  target (+500 ml after the clamp, in bodyTargetsOf). */
  waterHeatAllowance?: boolean;
}): ResolvedProfile {
  const base = toHealthProfile(args.assessmentState, args.userId);
  const profile =
    base.goal === null ? { ...base, goal: args.bodyProfile.goal } : base;
  const safety = classifySafety(toSafetyInput(profile));
  return {
    profile,
    safety,
    gatedOutcome: targetsFor(profile, safety, args.today, {
      heatAllowance: args.waterHeatAllowance === true,
    }),
  };
}

/**
 * The body-document projection of an Assessment state: the shared
 * fields (height, weight, goal weight, age, sex, activity, goal,
 * pace) in legacy shape, carrying ONLY the fields the Assessment
 * actually states. Activity and goal cross the enum boundary here
 * (`very_active` → `very-active`; `general_health` reads as
 * `maintain`, the same honest translation `toLegacyBodyProfile`
 * applies for arithmetic) — this map and LEGACY_ACTIVITY are the
 * only places the two spellings meet.
 */
export function bodyMirrorPatch(state: AssessmentState): Partial<BodyProfile> {
  const a = state.answers;
  const patch: Partial<BodyProfile> = {};
  if (a.heightCm !== null) patch.heightCm = a.heightCm;
  if (a.weightKg !== null) patch.weightKg = a.weightKg;
  if (a.targetWeightKg !== null) patch.targetWeightKg = a.targetWeightKg;
  if (a.ageYears !== null) patch.age = a.ageYears;
  /* Sex is never null in the answers shape, but before the
     Assessment is begun its "unspecified" is a placeholder, not a
     statement — beginAssessment's own seeding treats it as blank
     and fills it from the body document. Project it only once the
     record is real (begun), when the answers' sex is the seeded or
     stated value; before that, mirroring it would overwrite a sex
     the person set on Trackers with a default they never gave. */
  if (state.startedAt !== null) patch.sex = a.sex;
  if (a.activity !== null) patch.activity = LEGACY_ACTIVITY[a.activity];
  if (a.goal !== null) patch.goal = legacyGoal(a.goal);
  if (a.rateKgPerWeek !== null) patch.rateKgPerWeek = clampRate(a.rateKgPerWeek);
  return patch;
}

/**
 * Project the Assessment's shared fields into `health.body.v1`.
 * Called on every Assessment-answers write, so the legacy document
 * can never again drift from the record that outranks it. A write
 * happens only when a projected field actually differs — re-stating
 * the same answers (a consent record, a step re-save) leaves the
 * document and its sync stamp untouched. `units` is never in the
 * patch: it stays body-owned.
 */
export function mirrorAssessmentToBody(state: AssessmentState): void {
  const patch = bodyMirrorPatch(state);
  const keys = Object.keys(patch) as (keyof BodyProfile)[];
  if (keys.length === 0) return;
  const current = getPref(BODY_KEY, parseBodyProfile, DEFAULT_BODY);
  if (keys.every((key) => current[key] === patch[key])) return;
  setPref(BODY_KEY, {
    ...current,
    ...patch,
    updatedAt: new Date().toISOString(),
  });
}

/** Write an Assessment state and keep the body mirror in step. */
export function writeAssessmentState(next: AssessmentState): void {
  setPref(ASSESSMENT_KEY, next);
  mirrorAssessmentToBody(next);
}

/**
 * The surgical answers patch — the pattern `usePlan.setGoal`
 * established for goal: the named answers move; status, step,
 * consents, started/completed stamps and every other answer are
 * preserved exactly; `updatedAt` bumps. The mirror follows, so the
 * one edit lands in both records at once.
 */
export function patchAssessmentAnswers(
  patch: Partial<AssessmentAnswers>,
): AssessmentState {
  const current = getPref(
    ASSESSMENT_KEY,
    parseAssessmentState,
    EMPTY_ASSESSMENT_STATE,
  );
  const next: AssessmentState = {
    ...current,
    answers: { ...current.answers, ...patch },
    updatedAt: new Date().toISOString(),
  };
  writeAssessmentState(next);
  return next;
}
