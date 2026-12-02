/**
 * Body profile + weigh-ins, device-first and account-synced through the shared
 * preferences document (so height/weight follow the person, not the browser).
 */

import { useCallback, useMemo } from "react";

import { getPref, setPref } from "@/lib/prefs";
import { usePrefValue } from "@/lib/prefsStore";
import { WATER_HEAT_KEY, parseWaterHeatAllowance } from "@/lib/trackers/waterHeat";
import { patchAssessmentAnswers } from "@/lib/assessment/resolveProfile";
import { todayLocal } from "@/lib/localDay";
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
import { clearBodyData } from "@/lib/health/clearBody";

export interface BodyStore {
  profile: BodyProfile;
  weighIns: WeighIn[];
  targets: ReturnType<typeof bodyTargetsOf>;
  today: string;
  save: (patch: Partial<BodyProfile>) => void;
  logWeight: (kg: number, date?: string) => void;
  clear: () => void;
}

export function useBodyProfile(): BodyStore {
  const profile = usePrefValue(BODY_KEY, parseBodyProfile, DEFAULT_BODY);
  const weighIns = usePrefValue(WEIGHINS_KEY, parseWeighIns, []);
  /* M-268: the hot-day water switch is an input to this hook's own
     targets too — the HealthTools water card hosts the toggle, and
     its figure must move with it, exactly as the plan's does. */
  const waterHeatAllowance = usePrefValue(WATER_HEAT_KEY, parseWaterHeatAllowance, false);
  const today = todayLocal();

  const save = useCallback((patch: Partial<BodyProfile>) => {
    /* Read the current value through the same pref so quick successive edits
       compose instead of overwriting each other with a stale closure. */
    const current = getPref(BODY_KEY, parseBodyProfile, DEFAULT_BODY);
    const next: BodyProfile = {
      ...current,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    setPref(BODY_KEY, next);
  }, []);

  const logWeight = useCallback(
    (kg: number, date: string = todayLocal()) => {
      if (!Number.isFinite(kg) || kg < 25 || kg > 350) return;
      const rounded = Math.round(kg * 10) / 10;
      const next = [...parseWeighIns(weighIns.filter((entry) => entry.date !== date)), {
        date,
        kg: rounded,
      }].sort((a, b) => (a.date < b.date ? -1 : 1));
      setPref(WEIGHINS_KEY, next.slice(-365));
      save({ weightKg: rounded });
      /* M-267: a weigh-in is a measurement of the one record, so it
         writes through to the Assessment's weight answer too — the
         plan sees a weigh-in without waiting for a retake. The
         patch's mirror writes the same weight back here, so the
         two records cannot split on the number a scale just gave. */
      patchAssessmentAnswers({ weightKg: rounded });
    },
    [weighIns, save],
  );

  /* The whole clear lives at the data layer (lib/health/clearBody):
     the body values also live in the Assessment's answers and its
     deltas, and every target resolves from there — resetting only
     this pref and the weigh-ins left them all standing (M-279). */
  const clear = useCallback(() => {
    clearBodyData();
  }, []);

  const targets = useMemo(
    () => bodyTargetsOf(profile, today, { heatAllowance: waterHeatAllowance }),
    [profile, today, waterHeatAllowance],
  );

  return { profile, weighIns, targets, today, save, logWeight, clear };
}
