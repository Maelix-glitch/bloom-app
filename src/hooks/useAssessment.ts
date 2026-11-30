/**
 * The assessment, device-first and account-synced through the shared
 * preferences document — the same pattern as `useBodyProfile`, so the flow
 * never flickers on remount and answers follow the person, not the device.
 */

import { useCallback, useMemo } from "react";

import { getPref } from "@/lib/prefs";
import { usePrefValue } from "@/lib/prefsStore";
import { useBodyProfile } from "@/hooks/useBodyProfile";
import {
  ASSESSMENT_KEY,
  EMPTY_ASSESSMENT_STATE,
  beginAssessment,
  completeAssessment,
  parseAssessmentState,
  recordConsents,
  restartAssessment,
  saveStep,
  type AssessmentAnswers,
  type AssessmentState,
} from "@/lib/assessment/state";
import {
  commitPending,
  readAssessmentHistoryValue,
  snapshotOf,
  withPending,
  writeAssessmentHistoryValue,
} from "@/lib/assessment/history";
import { writeAssessmentState } from "@/lib/assessment/resolveProfile";
import type { AssessmentStep } from "@/lib/assessment/questions";
import type { ConsentRecord } from "@/lib/vitalis/domain/consent";

export interface AssessmentStore {
  state: AssessmentState;
  begin: () => void;
  saveStep: (patch: Partial<AssessmentAnswers>, resumeStep: AssessmentStep) => void;
  recordConsents: (records: ConsentRecord[]) => void;
  complete: () => void;
  restart: () => void;
}

const nowIso = () => new Date().toISOString();

function current(): AssessmentState {
  return getPref(ASSESSMENT_KEY, parseAssessmentState, EMPTY_ASSESSMENT_STATE);
}

export function useAssessment(): AssessmentStore {
  const state = usePrefValue(ASSESSMENT_KEY, parseAssessmentState, EMPTY_ASSESSMENT_STATE);
  const body = useBodyProfile();

  /*
   * First begin only: seed the identity and goal answers from the body
   * profile the person may already keep on the Trackers page, so Bloom never
   * asks twice for the same number. Seeds fill blanks; they never overwrite
   * an assessment answer.
   */
  const seed = useMemo<Partial<AssessmentAnswers>>(() => {
    const p = body.profile;
    return {
      ageYears: p.age,
      heightCm: p.heightCm,
      weightKg: p.weightKg,
      sex: p.sex,
      goal: p.goal,
      targetWeightKg: p.targetWeightKg,
      activity: p.activity === "very-active" ? "very_active" : p.activity,
    };
  }, [body.profile]);

  const begin = useCallback(() => {
    const s = current();
    /* A retake of a completed assessment: capture the completed
       snapshot as the history's pending entry BEFORE the flow can
       overwrite any of it. It becomes history only if this retake
       completes — begin and abandon archives nothing. */
    const snapshot = snapshotOf(s);
    if (snapshot) {
      writeAssessmentHistoryValue(withPending(readAssessmentHistoryValue(), snapshot));
    }
    writeAssessmentState(beginAssessment(s, nowIso(), s.startedAt === null ? seed : undefined));
  }, [seed]);

  const saveStepFn = useCallback(
    (patch: Partial<AssessmentAnswers>, resumeStep: AssessmentStep) => {
      writeAssessmentState(saveStep(current(), patch, resumeStep, nowIso()));
    },
    [],
  );

  const recordConsentsFn = useCallback((records: ConsentRecord[]) => {
    if (records.length === 0) return;
    writeAssessmentState(recordConsents(current(), records, nowIso()));
  }, []);

  const complete = useCallback(() => {
    writeAssessmentState(completeAssessment(current(), nowIso()));
    /* The retake finished: the snapshot it replaced becomes history. */
    const history = readAssessmentHistoryValue();
    if (history.pending) writeAssessmentHistoryValue(commitPending(history));
  }, []);

  const restart = useCallback(() => {
    writeAssessmentState(restartAssessment(current(), nowIso()));
  }, []);

  return {
    state,
    begin,
    saveStep: saveStepFn,
    recordConsents: recordConsentsFn,
    complete,
    restart,
  };
}
