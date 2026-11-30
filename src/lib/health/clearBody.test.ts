// @vitest-environment jsdom
/**
 * M-279 — "Clear body data" must clear the body data, all of it.
 *
 * The defect: the Trackers clear (useBodyProfile.clear) reset only the
 * body pref (`health.body.v1`) and the weigh-ins. But the profile every
 * target resolves from is the Assessment's — `usePlan` assembles
 * `toHealthProfile(assessment.state)` and fills only an unstated goal
 * from the body pref, and the Trackers water target assembles the same
 * way (`planWaterTargetMlOf`). The Assessment's answers hold age,
 * height, weight, waist, sex, goal, target weight, pace and activity,
 * so after a "clear" the plan, the water target and the "Your starting
 * point" card all kept the cleared numbers — and a living-assessment
 * delta carrying weightKg/activity would resurface them in the
 * effective answers and the "since your assessment" lines. The
 * button's own confirm copy ("resets your body details, height, weight
 * and goal") was false for every Assessment-led account, which is most
 * accounts.
 *
 * This suite seeds a full record through the same `setPref` writes the
 * app makes, runs the real `clearBodyData()`, and pins the post-clear
 * state at every surface the values could resurface from — plus the
 * boundary: safety, dietary, sleep and behavioural answers, consents,
 * and every unrelated document (food log, plan, foods) are NOT body
 * data and must survive byte for byte.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/supabase", () => ({ hasSupabaseConfig: false, supabase: {} }));

import {
  BODY_KEY,
  DEFAULT_BODY,
  WEIGHINS_KEY,
  bodyTargetsOf,
  parseBodyProfile,
  parseWeighIns,
  type BodyProfile,
  type WeighIn,
} from "@/lib/health/body";
import { getPref, loadDoc, setPref } from "@/lib/prefs";
import {
  ASSESSMENT_KEY,
  EMPTY_ANSWERS,
  emptyAssessmentState,
  parseAssessmentState,
  toHealthProfile,
  type AssessmentState,
} from "@/lib/assessment/state";
import {
  ASSESSMENT_DELTA_KEY,
  effectiveAnswers,
  readAssessmentDeltaValue,
  type AssessmentDeltaValue,
} from "@/lib/assessment/living";
import { planWaterTargetMlOf } from "@/lib/trackers/waterTarget";
import { FOODLOG_KEY, FOODS_KEY } from "@/lib/nutrition/store";
import { PLAN_KEY } from "@/lib/nutrition/plan";
import { clearBodyData } from "./clearBody";

const TODAY = "2026-11-30";
const CLEAR_NOW = "2026-11-30T12:00:00.000Z";

const BODY: BodyProfile = {
  ...DEFAULT_BODY,
  heightCm: 172,
  weightKg: 74.5,
  targetWeightKg: 70,
  age: 29,
  sex: "male",
  activity: "moderate",
  goal: "lose",
  updatedAt: "2026-11-16T07:00:00.000Z",
};

const WEIGH_INS: WeighIn[] = [
  { date: "2026-11-10", kg: 75.1 },
  { date: "2026-11-16", kg: 74.5 },
];

/** A completed Assessment whose answers carry the body data — plus
 *  safety, dietary and sleep answers that are NOT body data. */
function seededAssessment(): AssessmentState {
  return {
    ...emptyAssessmentState("2026-11-20T07:00:00.000Z"),
    status: "complete",
    startedAt: "2026-11-20T07:00:00.000Z",
    completedAt: "2026-11-20T07:05:00.000Z",
    updatedAt: "2026-11-20T07:05:00.000Z",
    consents: [
      {
        purpose: "health_data_processing",
        state: "granted",
        policyVersion: "1",
        decidedAt: "2026-11-20T07:04:00.000Z",
      },
    ],
    answers: {
      ...EMPTY_ANSWERS,
      ageYears: 29,
      heightCm: 172,
      weightKg: 74.5,
      waistCm: 84,
      sex: "male",
      goal: "lose",
      targetWeightKg: 70,
      rateKgPerWeek: 0.5,
      activity: "moderate",
      /* not body data — must survive (stated, as a completed
         Assessment's safety answers always are) */
      pregnantOrBreastfeeding: false,
      eatingDisorderHistory: false,
      unexplainedWeightChange: false,
      takesMedication: false,
      conditions: ["hypertension"],
      dietaryPattern: "vegetarian",
      sleepHoursTypical: 7.5,
      motivation: 4,
    },
  };
}

/** Deltas: one mixes a body field with a sleep fact, one is body-only. */
const DELTA: AssessmentDeltaValue = {
  version: 1,
  updates: [
    {
      recordedAt: "2026-11-25T08:00:00.000Z",
      changes: { weightKg: 73.9, sleepHoursTypical: 8 },
    },
    { recordedAt: "2026-11-27T08:00:00.000Z", changes: { activity: "active" } },
  ],
};

const FOODLOG = { version: 1, entries: [{ id: "e1", day: "2026-11-29" }] };
const PLAN = { version: 1, note: "the stored plan is not body data" };
const FOODS = [{ id: "custom-1", name: "Grandma's stew" }];

function seedEverything(): void {
  setPref(BODY_KEY, BODY);
  setPref(WEIGHINS_KEY, WEIGH_INS);
  setPref(ASSESSMENT_KEY, seededAssessment());
  setPref(ASSESSMENT_DELTA_KEY, DELTA);
  setPref(FOODLOG_KEY, FOODLOG);
  setPref(PLAN_KEY, PLAN);
  setPref(FOODS_KEY, FOODS);
}

beforeEach(() => {
  window.localStorage.clear();
});

describe("clear body data · the pre-clear record resolves real targets", () => {
  it("sanity: before the clear, the Assessment alone produces a water target", () => {
    seedEverything();
    const state = getPref(ASSESSMENT_KEY, parseAssessmentState, null);
    expect(state).not.toBeNull();
    /* Body pref at its defaults: any figure here is the Assessment's. */
    expect(
      planWaterTargetMlOf({ assessmentState: state!, bodyProfile: DEFAULT_BODY, today: TODAY }),
    ).not.toBeNull();
    const profile = toHealthProfile(state!, "local");
    expect(profile.weight?.value.value).toBe(74.5);
    expect(profile.height?.value.value).toBe(172);
    expect(profile.ageYears).toBe(29);
  });
});

describe("clear body data · post-clear state", () => {
  it("the body pref and the weigh-ins are reset, as before", () => {
    seedEverything();
    clearBodyData(CLEAR_NOW);
    expect(getPref(BODY_KEY, parseBodyProfile, DEFAULT_BODY)).toEqual(DEFAULT_BODY);
    expect(getPref(WEIGHINS_KEY, parseWeighIns, [] as WeighIn[])).toEqual([]);
    expect(bodyTargetsOf(DEFAULT_BODY, TODAY)).toBeNull();
  });

  it("the Assessment's body-derived answers are gone; everything else stands", () => {
    seedEverything();
    clearBodyData(CLEAR_NOW);

    const state = getPref(ASSESSMENT_KEY, parseAssessmentState, null);
    expect(state).not.toBeNull();
    const a = state!.answers;
    expect(a.ageYears).toBeNull();
    expect(a.heightCm).toBeNull();
    expect(a.weightKg).toBeNull();
    expect(a.waistCm).toBeNull();
    expect(a.targetWeightKg).toBeNull();
    expect(a.rateKgPerWeek).toBeNull();
    expect(a.activity).toBeNull();
    expect(a.goal).toBeNull();
    /* Sex was seeded from the body profile and the flow never asks it:
       it returns to the unstated value, exactly as DEFAULT_BODY does. */
    expect(a.sex).toBe("unspecified");

    /* Not body data — preserved exactly. */
    expect(a.pregnantOrBreastfeeding).toBe(false);
    expect(a.eatingDisorderHistory).toBe(false);
    expect(a.unexplainedWeightChange).toBe(false);
    expect(a.takesMedication).toBe(false);
    expect(a.conditions).toEqual(["hypertension"]);
    expect(a.dietaryPattern).toBe("vegetarian");
    expect(a.sleepHoursTypical).toBe(7.5);
    expect(a.motivation).toBe(4);
    expect(state!.status).toBe("complete");
    expect(state!.step).toBe(seededAssessment().step);
    expect(state!.startedAt).toBe("2026-11-20T07:00:00.000Z");
    expect(state!.completedAt).toBe("2026-11-20T07:05:00.000Z");
    expect(state!.consents).toEqual(seededAssessment().consents);
    expect(state!.updatedAt).toBe(CLEAR_NOW);
  });

  it("the resolved profile carries no body values, so no target can be computed", () => {
    seedEverything();
    clearBodyData(CLEAR_NOW);

    const state = getPref(ASSESSMENT_KEY, parseAssessmentState, null)!;
    const profile = toHealthProfile(state, "local");
    expect(profile.ageYears).toBeNull();
    expect(profile.height).toBeNull();
    expect(profile.weight).toBeNull();
    expect(profile.waist).toBeNull();
    expect(profile.targetWeight).toBeNull();
    expect(profile.goal).toBeNull();
    expect(profile.activity).toBeNull();
    expect(profile.sex).toBe("unspecified");
    /* The safety answers still reach the classifier — untouched. */
    expect(profile.constraints.conditions).toEqual(["hypertension"]);

    /* The Trackers water resolver, assembled exactly as useTrackers
       assembles it, now finds no guide figure from either leg. */
    expect(
      planWaterTargetMlOf({ assessmentState: state, bodyProfile: DEFAULT_BODY, today: TODAY }),
    ).toBeNull();
  });

  it("delta updates lose only their body fields; the sleep fact and its date stand", () => {
    seedEverything();
    clearBodyData(CLEAR_NOW);

    const delta = readAssessmentDeltaValue();
    expect(delta.updates).toEqual([
      { recordedAt: "2026-11-25T08:00:00.000Z", changes: { sleepHoursTypical: 8 } },
    ]);
    /* And the effective answers — base + deltas — hold no cleared value. */
    const state = getPref(ASSESSMENT_KEY, parseAssessmentState, null)!;
    const effective = effectiveAnswers(state.answers, delta);
    expect(effective.weightKg).toBeNull();
    expect(effective.activity).toBeNull();
    expect(effective.sleepHoursTypical).toBe(8);
  });

  it("unrelated documents are untouched, byte for byte", () => {
    seedEverything();
    const before = loadDoc();
    clearBodyData(CLEAR_NOW);
    const after = loadDoc();
    expect(after[FOODLOG_KEY]?.value).toEqual(FOODLOG);
    expect(after[PLAN_KEY]?.value).toEqual(PLAN);
    expect(after[FOODS_KEY]?.value).toEqual(FOODS);
    expect(after[FOODLOG_KEY]).toEqual(before[FOODLOG_KEY]);
    expect(after[PLAN_KEY]).toEqual(before[PLAN_KEY]);
    expect(after[FOODS_KEY]).toEqual(before[FOODS_KEY]);
  });
});

describe("clear body data · edges", () => {
  it("no Assessment stored: the clear creates none and still resets the body", () => {
    setPref(BODY_KEY, BODY);
    setPref(WEIGHINS_KEY, WEIGH_INS);
    clearBodyData(CLEAR_NOW);
    expect(loadDoc()[ASSESSMENT_KEY]).toBeUndefined();
    expect(getPref(BODY_KEY, parseBodyProfile, DEFAULT_BODY)).toEqual(DEFAULT_BODY);
    expect(getPref(WEIGHINS_KEY, parseWeighIns, [] as WeighIn[])).toEqual([]);
  });

  it("already clear: a second clear rewrites nothing in the Assessment", () => {
    seedEverything();
    clearBodyData(CLEAR_NOW);
    clearBodyData("2026-12-01T12:00:00.000Z");
    const state = getPref(ASSESSMENT_KEY, parseAssessmentState, null)!;
    /* withoutBodyData is a no-op on a cleared state, so the stored
       updatedAt keeps the first clear's stamp — no phantom change. */
    expect(state.updatedAt).toBe(CLEAR_NOW);
  });
});
