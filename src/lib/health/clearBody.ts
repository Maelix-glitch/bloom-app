/**
 * "Clear body data" — the whole clear, at the data layer (M-279).
 *
 * A person's body data lives in three places, and an honest clear has
 * to reach all three:
 *
 *   1. the Trackers body pref (`health.body.v1`) and the weigh-ins
 *      (`health.weighins.v1`) — the only two the old clear touched;
 *   2. the Assessment's answers (`health.assessment.v1`) — where the
 *      values actually live for most accounts: every target resolves
 *      from `toHealthProfile(assessment.state)`, the body pref only
 *      filling an unstated goal, so resetting (1) alone left the plan,
 *      the Trackers water target and the "Your starting point" card
 *      holding the cleared height, weight, age, activity and goal;
 *   3. the living-assessment deltas (`health.assessmentDelta.v1`),
 *      whose weightKg / activity updates would resurface (2)'s cleared
 *      values through the effective answers.
 *
 * The Assessment patch is surgical (`withoutBodyData`): status, step,
 * consents and every non-body answer — safety, dietary, sleep,
 * behavioural — are preserved exactly. Nothing else is touched: the
 * food log, the foods, the stored plan and the habits are not body
 * data, and the assessment HISTORY is a past-record archive, not a
 * live source — nothing resolves a target from it, and the account
 * erase remains the path that removes it.
 *
 * Each write happens only when it changes something, so clearing an
 * already-clear record stamps no phantom change.
 */

import { getPref, setPref } from "@/lib/prefs";
import { BODY_KEY, DEFAULT_BODY, WEIGHINS_KEY } from "./body";
import {
  ASSESSMENT_KEY,
  parseAssessmentState,
  withoutBodyData,
} from "@/lib/assessment/state";
import {
  deltaWithoutBodyData,
  readAssessmentDeltaValue,
  writeAssessmentDeltaValue,
} from "@/lib/assessment/living";

export function clearBodyData(now: string = new Date().toISOString()): void {
  setPref(BODY_KEY, DEFAULT_BODY);
  setPref(WEIGHINS_KEY, []);

  const assessment = getPref(ASSESSMENT_KEY, parseAssessmentState, null);
  if (assessment) {
    const next = withoutBodyData(assessment, now);
    if (next !== assessment) setPref(ASSESSMENT_KEY, next);
  }

  const delta = readAssessmentDeltaValue();
  const scrubbed = deltaWithoutBodyData(delta);
  if (scrubbed !== delta) writeAssessmentDeltaValue(scrubbed);
}
