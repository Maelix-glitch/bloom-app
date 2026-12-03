/**
 * Your body — the body inputs' home on Profile (M-300).
 *
 * Slice C (M-298) took the Body & daily targets section out of
 * Trackers and surfaced four inputs that lived only there: the
 * BodyForm editor, the weigh-in logger and its history, the M-268
 * hot-day water switch, and the M-279 clear-body-data control.
 * The owner re-homed them here, beside the Assessment's starting
 * point (decision 2026-12-03 ~22:21 IST).
 *
 * This is a re-homing, not a rewrite: the editor is HealthTools'
 * own BodyForm, the form seed is the same resolved record
 * HealthTools built (M-267), and every control writes through the
 * same hooks and stores — a weigh-in still lands in the same
 * weigh-in store the same way, so Adaptation V2's trend
 * re-anchoring keeps its feed. The BMI / targets readouts do NOT
 * come back: the Assessment-led single profile owns the numbers
 * and Nutrition reads them from there.
 */

import { useState, type CSSProperties } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Pencil,
  Ruler,
  Scale,
  Trash2,
} from "lucide-react";

import { BodyForm, NUM } from "@/components/health/HealthTools";
import { useAssessment } from "@/hooks/useAssessment";
import { useBodyProfile } from "@/hooks/useBodyProfile";
import { formatDate } from "@/lib/cycle/predict";
import {
  isBodyReady,
  type BodyGoal,
  type BodyProfile,
} from "@/lib/health/body";
import { usePrefValue } from "@/lib/prefsStore";
import { waterHeatCopy } from "@/lib/reasons";
import {
  WATER_HEAT_KEY,
  parseWaterHeatAllowance,
  setWaterHeatAllowance,
} from "@/lib/trackers/waterHeat";
import { cn } from "@/lib/utils";
import { LEGACY_ACTIVITY, legacyGoal } from "@/lib/vitalis/calc/body";

export function BodySection() {
  const body = useBodyProfile();
  const assessment = useAssessment();
  /* M-268: the hot-day water switch — the same preference the
     water card hosted. useBodyProfile's own targets resolve with
     the flag, so flipping it here moves every surface, exactly
     as it did there. */
  const waterHeatOn = usePrefValue(WATER_HEAT_KEY, parseWaterHeatAllowance, false);
  const [editing, setEditing] = useState(false);
  const [weighIn, setWeighIn] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  /* The form opens on the RESOLVED record — the same seed
     HealthTools builds (M-267): the Assessment's stated answers
     win field by field and the body document fills the blanks,
     because the submit writes that record. Before an Assessment
     is ever started there are no answers to win, and the form
     opens on the body document as it always did. */
  const statedGoal = assessment.state.answers.goal;
  const savedGoal: BodyGoal =
    statedGoal === null ? body.profile.goal : legacyGoal(statedGoal);
  const answers = assessment.state.answers;
  const formInitial: BodyProfile =
    assessment.state.startedAt !== null
      ? {
          ...body.profile,
          heightCm: answers.heightCm ?? body.profile.heightCm,
          weightKg: answers.weightKg ?? body.profile.weightKg,
          targetWeightKg: answers.targetWeightKg ?? body.profile.targetWeightKg,
          age: answers.ageYears ?? body.profile.age,
          sex: answers.sex,
          activity:
            answers.activity !== null
              ? LEGACY_ACTIVITY[answers.activity]
              : body.profile.activity,
          goal: savedGoal,
          rateKgPerWeek: answers.rateKgPerWeek ?? body.profile.rateKgPerWeek,
        }
      : { ...body.profile, goal: savedGoal };

  const ready = isBodyReady(body.profile) && body.targets !== null;
  const lastWeighIns = body.weighIns.slice(-6).reverse();
  const weightDelta =
    body.weighIns.length >= 2
      ? Math.round(
          (body.weighIns[body.weighIns.length - 1]!.kg - body.weighIns[0]!.kg) * 10,
        ) / 10
      : null;

  const doWeighIn = () => {
    const value = NUM(weighIn);
    if (!value) return;
    body.logWeight(value);
    setWeighIn("");
    setSaved(`Today's weight saved, ${value} kg.`);
    window.setTimeout(() => setSaved(null), 3200);
  };

  /* Clearing is destructive, so it takes the house two-tap
     confirmation, as it did in the old section: the first tap
     only arms the button and says what will happen; the second
     tap, within four seconds, is the one that clears. Walking
     away disarms. */
  const clearBodyData = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      window.setTimeout(() => setConfirmClear(false), 4000);
      return;
    }
    body.clear();
    setWeighIn("");
    setConfirmClear(false);
  };

  return (
    <div className="pf-card pf-card--pad">
      <div className="pf-section-head">
        <div>
          <h2 className="pf-title">Your body</h2>
        </div>
        {ready && !editing ? (
          <button type="button" className="bt-ghost" onClick={() => setEditing(true)}>
            <Pencil className="size-3.5" strokeWidth={1.8} aria-hidden />
            Edit numbers
          </button>
        ) : null}
      </div>

      {/* The re-homed controls keep their own dress — the .bt-*
          family in health-tools.css, which arrives with the
          BodyForm import. That family's two surface vars were
          defined by the old section's shell, so the wrapper sets
          them here instead. */}
      <div
        style={
          {
            "--bt-line": "var(--border)",
            "--bt-fill": "var(--surface)",
          } as CSSProperties
        }
      >
        {!ready || editing ? (
          <BodyForm initial={formInitial} onDone={() => setEditing(false)} />
        ) : (
          <>
            <article className="bt-weigh">
              <div className="bt-weigh__head">
                <p className="bt-card__label">
                  <Scale className="size-3.5" strokeWidth={1.8} aria-hidden />
                  Weight check-in
                </p>
                {weightDelta !== null ? (
                  <span className={cn("bt-delta", weightDelta <= 0 ? "is-down" : "is-up")}>
                    {weightDelta <= 0 ? (
                      <ArrowDownRight className="size-3.5" aria-hidden />
                    ) : (
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    )}
                    {Math.abs(weightDelta)} kg since your first entry
                  </span>
                ) : null}
              </div>
              <div className="bt-weigh__row">
                <label className="bt-field bt-field--inline">
                  <span className="sr-only">Today's weight in kg</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    value={weighIn}
                    placeholder={`${body.profile.weightKg ?? 70}`}
                    step={0.1}
                    min={25}
                    max={350}
                    onChange={(event) => setWeighIn(event.target.value)}
                  />
                  <span className="bt-field__suffix">kg</span>
                </label>
                <button type="button" className="bt-primary bt-primary--sm" onClick={doWeighIn}>
                  Log today
                </button>
              </div>
              {saved ? (
                <p className="bt-saved" role="status">
                  {saved}
                </p>
              ) : null}
              {lastWeighIns.length > 0 ? (
                <ul className="bt-log">
                  {lastWeighIns.map((entry) => (
                    <li key={entry.date}>
                      <span>{formatDate(entry.date)}</span>
                      <b>{entry.kg} kg</b>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="bt-note">No weigh-ins yet. One a week is plenty.</p>
              )}
              {confirmClear ? (
                <p className="bt-note" role="status">
                  Tapping again resets your body details, height, weight and goal, and deletes
                  every weigh-in you have logged. This cannot be undone.
                </p>
              ) : null}
              <div className="bt-weigh__foot">
                <p className="bt-note">
                  <Ruler className="mr-1 inline size-3" aria-hidden />
                  Height {body.profile.heightCm} cm · logged privately on your account.
                </p>
                <button type="button" className="bt-danger" onClick={clearBodyData}>
                  <Trash2 className="size-3.5" aria-hidden />
                  {confirmClear ? "Tap again to confirm" : "Clear body data"}
                </button>
              </div>
            </article>

            {/* M-268: the switch stood on the water card, the
                surface that showed the figure it moves. Here it
                stands under the weigh-in, in the section that owns
                the body inputs. Same preference, same copy. */}
            <button
              type="button"
              role="switch"
              aria-checked={waterHeatOn}
              className="bt-switch-row"
              onClick={() => setWaterHeatAllowance(!waterHeatOn)}
            >
              <span className="bt-switch-row__text">
                <span className="bt-switch-row__label">{waterHeatCopy().label}</span>
                <span className="bt-switch-row__line">{waterHeatCopy().line}</span>
              </span>
              <span className="bt-switch" data-on={waterHeatOn} aria-hidden>
                <span className="bt-switch-knob" />
              </span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
