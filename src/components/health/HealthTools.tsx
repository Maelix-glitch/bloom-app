/**
 * Body & daily targets — the advanced half of the trackers page.
 *
 * Everything here is derived from what the person enters and what they have
 * already logged today:
 *   · BMI with the healthy range for their height
 *   · resting burn (BMR) and daily burn (TDEE)
 *   · an energy target for lose / maintain / gain, with a safety floor
 *   · protein and hydration targets
 *   · a goal date, only when there is a goal weight
 *   · "how much water now", using the water already logged in Trackers
 *
 * Mobile-first on purpose: this is a tool, not a dashboard, so the first
 * screen is the answer and the form stays collapsed once data exists.
 */

import { useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Calculator, Droplets, Flame, Pencil, Ruler, Scale, Target, Trash2 } from "lucide-react";

import { useAssessment } from "@/hooks/useAssessment";
import { useBodyProfile } from "@/hooks/useBodyProfile";
import { useTrackers } from "@/hooks/useTrackers";
import { LEGACY_ACTIVITY, domainActivity, legacyGoal } from "@/lib/vitalis/calc/body";
import { patchAssessmentAnswers } from "@/lib/assessment/resolveProfile";
import type { AssessmentAnswers } from "@/lib/assessment/state";
import { trackerDef } from "@/lib/trackers/core";
import { usePrefValue } from "@/lib/prefsStore";
import {
  WATER_HEAT_KEY,
  parseWaterHeatAllowance,
  setWaterHeatAllowance,
} from "@/lib/trackers/waterHeat";
import { paceCapCopy, recompWindowLine, waterHeatCopy } from "@/lib/reasons";
import {
  ACTIVITY_LABEL,
  BMI_BAND_LABEL,
  GOAL_LABEL,
  bmiScalePosition,
  hydrationStatus,
  isBodyReady,
  type ActivityLevel,
  type BodyGoal,
  type BodyProfile,
  type BodySex,
} from "@/lib/health/body";
import { formatDate } from "@/lib/cycle/predict";
import { fmtCount } from "@/lib/format";
import { cn } from "@/lib/utils";

import "@/styles/health-tools.css";

const NUM = (value: string): number | null => {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

function Field({
  label,
  value,
  onChange,
  suffix,
  placeholder,
  min,
  max,
  step,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <label className="bt-field">
      <span className="bt-field__label">{label}</span>
      <span className="bt-field__input">
        <input
          type="number"
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step ?? 0.1}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix ? <span className="bt-field__suffix">{suffix}</span> : null}
      </span>
    </label>
  );
}

function BodyForm({ initial, onDone }: { initial: BodyProfile; onDone: () => void }) {
  const { save } = useBodyProfile();
  const assessment = useAssessment();
  /* M-267: the goal facts the submit must respect. `general_health`
     lives outside this editor's range — the control shows it as it
     is and the submit never writes a goal over it. A goal the
     Assessment has not stated is only written when the person
     actually picks one here; an unstated goal is not a default to
     stamp in. */
  const statedGoal = assessment.state.answers.goal;
  const goalLocked = statedGoal === "general_health";
  const goalStatedInRange = statedGoal !== null && statedGoal !== "general_health";
  const [goalTouched, setGoalTouched] = useState(false);
  const [units, setUnits] = useState(initial.units);
  const imperial = units === "imperial";
  const [heightCm, setHeightCm] = useState(
    initial.heightCm ? String(imperial ? Math.round(initial.heightCm / 2.54) : initial.heightCm) : "",
  );
  const [weight, setWeight] = useState(
    initial.weightKg ? String(imperial ? Math.round(initial.weightKg * 2.20462 * 10) / 10 : initial.weightKg) : "",
  );
  const [target, setTarget] = useState(
    initial.targetWeightKg
      ? String(imperial ? Math.round(initial.targetWeightKg * 2.20462 * 10) / 10 : initial.targetWeightKg)
      : "",
  );
  const [age, setAge] = useState(initial.age ? String(initial.age) : "");
  const [sex, setSex] = useState<BodySex>(initial.sex);
  const [activity, setActivity] = useState<ActivityLevel>(initial.activity);
  const [goal, setGoal] = useState<BodyGoal>(initial.goal);
  const [rate, setRate] = useState(String(initial.rateKgPerWeek));
  const [error, setError] = useState<string | null>(null);

  /* M-267: the submit writes the ONE record — the Assessment's
     answers, through the surgical patch (status, step, consents and
     every other answer preserved) — and the patch's mirror projects
     the same fields back into the body document, so the two can
     never split again. Validation is PER FIELD: each field is
     judged on its own, what is valid saves, and what is not is
     named and left untouched. The old all-or-nothing validation
     returned before saving anything when any field failed, which
     is how an activity-only edit on an incomplete record silently
     never landed. A field left empty is a field left as it was.
     Units alone still save to the body document: it is a display
     preference the Assessment has no answer for, and feeds no
     arithmetic. The age floor is 18, aligned with the body
     parser's own floor (the form used to accept 13 and watch the
     parser read it back as "not stated"). */
  const submit = () => {
    const patch: Partial<AssessmentAnswers> = {};
    const unsaved: string[] = [];

    if (heightCm.trim() !== "") {
      const value = NUM(heightCm);
      const cm = value === null ? null : imperial ? value * 2.54 : value;
      if (cm === null || cm < 120 || cm > 230) {
        unsaved.push("height (120 to 230 cm)");
      } else {
        patch.heightCm = Math.round(cm * 10) / 10;
      }
    }
    if (weight.trim() !== "") {
      const value = NUM(weight);
      const kg = value === null ? null : imperial ? value / 2.20462 : value;
      if (kg === null || kg < 30 || kg > 300) {
        unsaved.push("weight (30 to 300 kg)");
      } else {
        patch.weightKg = Math.round(kg * 10) / 10;
      }
    }
    if (age.trim() !== "") {
      const value = NUM(age);
      if (value === null || value < 18 || value > 110) {
        unsaved.push("age (18 to 110)");
      } else {
        patch.ageYears = Math.round(value);
      }
    }
    if (goal !== "maintain") {
      if (target.trim() === "") {
        patch.targetWeightKg = null;
      } else {
        const value = NUM(target);
        const kg = value === null ? null : imperial ? value / 2.20462 : value;
        if (kg === null || kg < 30 || kg > 300) {
          unsaved.push("goal weight (30 to 300 kg)");
        } else {
          patch.targetWeightKg = Math.round(kg * 10) / 10;
        }
      }
    }

    patch.sex = sex;
    patch.activity = domainActivity(activity);
    if (!goalLocked && (goalTouched || goalStatedInRange)) {
      patch.goal = goal;
    }
    patch.rateKgPerWeek = Math.min(1, Math.max(0.25, NUM(rate) ?? 0.5));

    patchAssessmentAnswers(patch);
    save({ units });

    if (unsaved.length > 0) {
      setError(
        `Saved what I could. Still to fix: ${unsaved.join(", ")}. Fix ${unsaved.length === 1 ? "it" : "them"} and save again.`,
      );
      return;
    }
    setError(null);
    onDone();
  };

  return (
    <div className="bt-form">
      <div className="bt-seg" role="group" aria-label="Units">
        <button type="button" aria-pressed={!imperial} onClick={() => setUnits("metric")}>
          Metric
        </button>
        <button type="button" aria-pressed={imperial} onClick={() => setUnits("imperial")}>
          Imperial
        </button>
      </div>

      <div className="bt-form__grid">
        <Field
          label="Height"
          value={heightCm}
          onChange={setHeightCm}
          suffix={imperial ? "in" : "cm"}
          placeholder={imperial ? "69" : "175"}
          min={imperial ? 47 : 120}
          max={imperial ? 91 : 230}
        />
        <Field
          label="Weight"
          value={weight}
          onChange={setWeight}
          suffix={imperial ? "lb" : "kg"}
          placeholder={imperial ? "154" : "70"}
          min={imperial ? 66 : 30}
          max={imperial ? 661 : 300}
        />
        <Field label="Age" value={age} onChange={setAge} suffix="yrs" placeholder="28" min={18} max={110} step={1} />
        <label className="bt-field">
          <span className="bt-field__label">Biological sex (for the estimate)</span>
          <select value={sex} onChange={(event) => setSex(event.target.value as BodySex)}>
            <option value="unspecified">Prefer not to say</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </label>
      </div>

      <label className="bt-field">
        <span className="bt-field__label">Activity</span>
        <select value={activity} onChange={(event) => setActivity(event.target.value as ActivityLevel)}>
          {(Object.keys(ACTIVITY_LABEL) as ActivityLevel[]).map((key) => (
            <option key={key} value={key}>
              {ACTIVITY_LABEL[key]}
            </option>
          ))}
        </select>
      </label>

      <div className="bt-form__grid">
        {goalLocked ? (
          /* `general_health` has no legacy goal and no option in
             this select; it is shown as it stands and left alone. */
          <div className="bt-field">
            <span className="bt-field__label">Goal</span>
            <p className="bt-note">
              General health, from your Assessment. This editor leaves it as it is.
            </p>
          </div>
        ) : (
          <label className="bt-field">
            <span className="bt-field__label">Goal</span>
            <select
              value={goal}
              onChange={(event) => {
                setGoal(event.target.value as BodyGoal);
                setGoalTouched(true);
              }}
            >
              {(Object.keys(GOAL_LABEL) as BodyGoal[]).map((key) => (
                <option key={key} value={key}>
                  {GOAL_LABEL[key]}
                </option>
              ))}
            </select>
          </label>
        )}
        {goal !== "maintain" ? (
          <>
            <Field
              label="Goal weight"
              value={target}
              onChange={setTarget}
              suffix={imperial ? "lb" : "kg"}
              placeholder={imperial ? "143" : "65"}
            />
            <label className="bt-field">
              <span className="bt-field__label">Pace</span>
              <select value={rate} onChange={(event) => setRate(event.target.value)}>
                <option value="0.25">Gentle · 0.25 kg/week</option>
                <option value="0.5">Steady · 0.5 kg/week</option>
                <option value="0.75">Faster · 0.75 kg/week</option>
                <option value="1">Aggressive · 1 kg/week</option>
              </select>
            </label>
          </>
        ) : null}
      </div>

      {error ? (
        <p className="bt-error" role="alert">
          {error}
        </p>
      ) : null}

      <button type="button" className="bt-primary" onClick={submit}>
        <Calculator className="size-4" strokeWidth={1.8} aria-hidden />
        Save my numbers
      </button>
      <p className="bt-note">
        These are standard estimates, not medical advice: energy from the Mifflin–St Jeor equation,
        water as a drinking share of EFSA's total-water guide. The calorie target never goes below
        a safe floor for the sex you selected.
      </p>
    </div>
  );
}

export function HealthTools({ className }: { className?: string }) {
  const body = useBodyProfile();
  const assessment = useAssessment();
  const trackers = useTrackers();
  /* M-268: the hot-day water switch — this card's own figure
     (body.targets) already resolves with the flag via
     useBodyProfile, so flipping it here moves every surface. */
  const waterHeatOn = usePrefValue(WATER_HEAT_KEY, parseWaterHeatAllowance, false);
  const [editing, setEditing] = useState(false);
  const [weighIn, setWeighIn] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  /* The form opens on the person's SAVED goal — the resolved profile
     the plan itself reads (usePlan's order: the Assessment's stated
     goal wins; the body profile's goal only fills an Assessment that
     never stated one). Seeding from the body pref alone opened the
     dropdown on a stale "Gain weight" for a person whose saved goal
     is Lose weight (PR #210 sweep). */
  const statedGoal = assessment.state.answers.goal;
  const savedGoal: BodyGoal =
    statedGoal === null ? body.profile.goal : legacyGoal(statedGoal);
  /* M-267: the form opens on the RESOLVED record — the Assessment's
     stated answers win field by field and the body document fills
     the blanks — because its submit now writes that record (see
     BodyForm). Opening on the mirror alone would let stale mirror
     values overwrite the very answers they were projected from.
     Before an Assessment is ever started there are no answers to
     win, and the form opens on the body document as it always did. */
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

  const todayWater =
    trackers.days.find((day) => day.date === trackers.today)?.waterMl ?? null;
  const targets = body.targets;
  const ready = isBodyReady(body.profile) && targets !== null;
  const hydration = targets ? hydrationStatus(targets.waterMl, todayWater) : null;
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

  /* Clearing is destructive, so it takes the house two-tap confirmation
     (the sign-out-everywhere pattern in SessionsSection): the first tap
     only arms the button and says what will happen; the second tap,
     within four seconds, is the one that clears. Walking away disarms. */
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
    <section id="body-tools" className={cn("bt-shell", className)} aria-labelledby="bt-title">
      <header className="bt-head">
        <div>
          <p className="bt-kicker">
            <Activity className="size-3.5" strokeWidth={1.8} aria-hidden />
            Advanced tools
          </p>
          <h2 id="bt-title" className="bt-title">
            Body &amp; daily targets
          </h2>
          <p className="bt-lede">
            Turn your height and weight into numbers you can actually use: BMI with your healthy
            range, daily energy, protein, and how much water is left today.
          </p>
        </div>
        {ready && !editing ? (
          <button type="button" className="bt-ghost" onClick={() => setEditing(true)}>
            <Pencil className="size-3.5" strokeWidth={1.8} aria-hidden />
            Edit numbers
          </button>
        ) : null}
      </header>

      {!ready || editing ? (
        <BodyForm initial={formInitial} onDone={() => setEditing(false)} />
      ) : (
        <>
          <div className="bt-cards">
            <article className="bt-card bt-card--bmi">
              <p className="bt-card__label">
                <Scale className="size-3.5" strokeWidth={1.8} aria-hidden />
                BMI
              </p>
              <p className="bt-value">
                {targets.bmi.toFixed(1)}
                <span className="bt-value__unit">kg/m²</span>
              </p>
              <p className="bt-card__sub">{BMI_BAND_LABEL[targets.bmiBand]}</p>
              <div className="bt-scale" aria-hidden>
                <span
                  className="bt-scale__marker"
                  data-band={targets.bmiBand}
                  style={{ left: `${bmiScalePosition(targets.bmi) * 100}%` }}
                />
              </div>
              <p className="bt-card__foot">
                Healthy weight for your height: {targets.healthyWeight.min}-{targets.healthyWeight.max} kg
              </p>
            </article>

            <article className="bt-card bt-card--energy">
              <p className="bt-card__label">
                <Flame className="size-3.5" strokeWidth={1.8} aria-hidden />
                Daily energy
              </p>
              <p className="bt-value">
                {/* OTT pass: shared fmtCount (en-IN grouping) — this was a
                    bare .toLocaleString(), grouped by the browser's locale. */}
                {fmtCount(targets.calories)}
                <span className="bt-value__unit">kcal</span>
              </p>
              <p className="bt-card__sub">
                {body.profile.goal === "maintain"
                  ? "to stay where you are"
                  : body.profile.goal === "lose"
                    ? `a ${Math.abs(targets.calorieDelta)} kcal deficit`
                    : `a ${Math.abs(targets.calorieDelta)} kcal surplus`}
              </p>
              <dl className="bt-mini">
                <div>
                  <dt>Resting burn</dt>
                  <dd>{fmtCount(targets.bmr)} kcal</dd>
                </div>
                <div>
                  <dt>With activity</dt>
                  <dd>{fmtCount(targets.tdee)} kcal</dd>
                </div>
                <div>
                  <dt>Protein</dt>
                  <dd>{targets.proteinG} g</dd>
                </div>
              </dl>
              {targets.floorApplied ? (
                <p className="bt-card__foot bt-card__foot--warn">
                  Held at the safe minimum for your selection, a faster pace isn't worth eating
                  less than this.
                </p>
              ) : null}
            </article>

            <article className="bt-card bt-card--water">
              <p className="bt-card__label">
                <Droplets className="size-3.5" strokeWidth={1.8} aria-hidden />
                Water right now
              </p>
              <p className="bt-value">
                {hydration!.remaining > 0 ? fmtCount(hydration!.remaining) : "Done"}
                <span className="bt-value__unit">{hydration!.remaining > 0 ? "ml left" : ""}</span>
              </p>
              <p className="bt-card__sub">
                {hydration!.met
                  ? `${fmtCount(hydration!.drank)} ml logged, target met.`
                  : `You've logged ${fmtCount(hydration!.drank)} ml of ${fmtCount(targets.waterMl)} ml today.`}
              </p>
              <div className="bt-bar" aria-hidden>
                <span style={{ width: `${Math.round(hydration!.percent * 100)}%` }} />
              </div>
              <p className="bt-card__foot">
                {hydration!.met
                  ? "Nothing more to chase, sip when thirsty."
                  : `About ${hydration!.glasses} × 250 ml glass${hydration!.glasses === 1 ? "" : "es"} to go.`}
              </p>
              {/* M-268: the hot-day switch lives on the water card —
                  the surface that shows the figure it moves. */}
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
              <a className="bt-inline-link" href="#trackers">
                Log water in Trackers ↑
              </a>
            </article>
          </div>

          {body.profile.goal !== "maintain" && targets.targetWeightKg ? (
            <article className="bt-goal">
              <div className="bt-goal__head">
                <p className="bt-card__label">
                  <Target className="size-3.5" strokeWidth={1.8} aria-hidden />
                  Your goal
                </p>
                <button type="button" className="bt-ghost bt-ghost--sm" onClick={() => setEditing(true)}>
                  Change
                </button>
              </div>
              <p className="bt-goal__line">
                {body.profile.weightKg} kg → {targets.targetWeightKg} kg
                {/* M-268: the pace shown is the EFFECTIVE pace the
                    target was built from (targets.rateKgPerWeek),
                    not the stated one — and recomp shows no weekly
                    rate at all: it carries no weekly weight target. */}
                {body.profile.goal === "lose" || body.profile.goal === "gain" ? (
                  <span className="bt-goal__rate">
                    {body.profile.goal === "lose" ? "−" : "+"}
                    {targets.rateKgPerWeek} kg/week
                  </span>
                ) : null}
              </p>
              {body.profile.goal === "recomp" ? (
                <p className="bt-card__foot">{recompWindowLine()}</p>
              ) : targets.weeksToGoal && targets.goalDate ? (
                <p className="bt-card__foot">
                  At that pace: about {targets.weeksToGoal} weeks, around{" "}
                  {formatDate(targets.goalDate)}. A slower week is not a failure, the date moves
                  with the record, not against you.
                </p>
              ) : (
                <p className="bt-card__foot">You're at your goal weight. Maintaining is the plan now.</p>
              )}
              {body.profile.goal === "lose" &&
              targets.rateKgPerWeek < body.profile.rateKgPerWeek ? (
                <p className="bt-card__foot">{paceCapCopy(targets.rateKgPerWeek)}</p>
              ) : null}
              {body.profile.goal !== "recomp" ? (
                <p className="bt-note">
                  A rate above ~1 kg/week is not recommended without a clinician; the app caps it here
                  rather than pretending it's fine.
                </p>
              ) : null}
            </article>
          ) : null}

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
        </>
      )}
    </section>
  );
}
