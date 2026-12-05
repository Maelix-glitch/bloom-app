/**
 * The assessment flow — one domain per step inside the shared BloomSheet
 * chrome. Answers are held in a local draft and written to the assessment
 * state at every step, so closing the sheet mid-flow loses nothing and the
 * flow resumes where it stopped. Nothing in the flow locks anything: every
 * step can be continued past, and unanswered stays honestly unanswered in
 * the summary.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { BloomSheet, SheetBody, SheetItem } from "@/components/ui/bloom-sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { useAssessment } from "@/hooks/useAssessment";
import {
  ASSESSMENT_STEPS,
  QUESTION_STEPS,
  STEP_INTRO,
  STEP_TITLE,
  ACTIVITY_OPTIONS,
  BUDGET_OPTIONS,
  CONDITION_OPTIONS,
  COOKING_OPTIONS,
  CRAVING_KIND_OPTIONS,
  CUISINE_PREFERENCE_OPTIONS,
  DIETARY_OPTIONS,
  EATING_SETTING_OPTIONS,
  EMOTIONAL_EATING_OPTIONS,
  EQUIPMENT_OPTIONS,
  FAILURE_REASON_OPTIONS,
  FOOD_SIDE_LABEL,
  GOAL_OPTIONS,
  HUNGER_OPTIONS,
  MEALS_OPTIONS,
  PREP_TIME_OPTIONS,
  RATE_OPTIONS,
  READINESS_OPTIONS,
  RESTEDNESS_OPTIONS,
  SLEEP_HOURS_OPTIONS,
  SLEEP_QUALITY_OPTIONS,
  SYMPTOM_OPTIONS,
  type AssessmentStep,
} from "@/lib/assessment/questions";
import { EMPTY_ANSWERS, type AssessmentAnswers } from "@/lib/assessment/state";
import {
  COUNTRIES,
  countryNameOf,
  foodSidesForCountry,
} from "@/lib/nutrition/countries";
import type {
  CravingKind,
  EquipmentItem,
  FailureReason,
  FoodSide,
  PastAttempt,
} from "@/lib/vitalis/domain/profile";
import { summaryOf } from "@/lib/assessment/summary";
import { AssessmentSummaryView } from "./AssessmentSummaryView";
import {
  CONSENT_COPY,
  consentDecision,
  consentState,
  type ConsentPurpose,
} from "@/lib/vitalis/domain/consent";
import { SAFETY_CLASS_COPY } from "@/lib/vitalis/domain/safety";

/* ------------------------------ small controls ----------------------------- */

function ChoiceGroup<T extends string | number>({
  options,
  value,
  onSelect,
  ariaLabel,
}: {
  options: readonly { value: T; label: string; hint?: string }[];
  value: T | null;
  onSelect: (value: T) => void;
  ariaLabel: string;
}) {
  return (
    <div className="flex flex-col gap-[var(--space-2)]" role="radiogroup" aria-label={ariaLabel}>
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <button
            key={String(option.value)}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onSelect(option.value)}
            className={cn(
              "rounded-2xl border px-[var(--space-4)] py-[var(--space-3)] text-left transition-colors duration-[var(--motion-micro)] ease-out-expo",
              selected
                ? "border-gold/60 bg-gold/10"
                : "border-border bg-surface-2 hover:border-border-strong",
            )}
          >
            <span className="block text-[length:var(--text-support)] font-medium text-foreground">
              {option.label}
            </span>
            {option.hint ? (
              <span className="mt-[var(--space-1)] block text-[length:var(--text-support)] leading-[var(--leading-body)] text-muted-foreground">
                {option.hint}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * The country question (M-251): a search box over the full country
 * list — 247 countries cannot be a radio list — with the chosen
 * country pinned as a selected row and a plain way to clear it back
 * to "no country" (which means no country filter, never a guess).
 */
function CountrySelect({
  value,
  onSelect,
}: {
  value: string | null;
  onSelect: (code: string | null) => void;
}) {
  const [query, setQuery] = useState("");
  const selectedName = countryNameOf(value);
  const q = query.trim().toLowerCase();
  const matches = q
    ? COUNTRIES.filter((c) => c.name.toLowerCase().includes(q))
    : COUNTRIES;
  const visible = matches.slice(0, 40);
  return (
    <div className="flex flex-col gap-[var(--space-2)]">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search countries"
        aria-label="Search countries"
        className="rounded-2xl border-border bg-surface-2"
      />
      {selectedName !== null && q === "" ? (
        <div className="flex items-center justify-between rounded-2xl border border-gold/60 bg-gold/10 px-[var(--space-4)] py-[var(--space-3)]">
          <span className="text-[length:var(--text-support)] font-medium text-foreground">
            {selectedName}
          </span>
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="text-[length:var(--text-support)] font-medium text-muted-foreground underline underline-offset-4"
          >
            Clear
          </button>
        </div>
      ) : null}
      <div
        className="flex max-h-56 flex-col gap-[var(--space-2)] overflow-y-auto"
        role="listbox"
        aria-label="Countries"
      >
        {visible.map((c) => {
          const selected = value === c.code;
          if (selected && q === "") return null;
          return (
            <button
              key={c.code}
              type="button"
              role="option"
              aria-selected={selected}
              onClick={() => {
                onSelect(c.code);
                setQuery("");
              }}
              className={cn(
                "rounded-2xl border px-[var(--space-4)] py-[var(--space-3)] text-left text-[length:var(--text-support)] font-medium transition-colors duration-[var(--motion-micro)] ease-out-expo",
                selected
                  ? "border-gold/60 bg-gold/10 text-foreground"
                  : "border-border bg-surface-2 text-foreground hover:border-border-strong",
              )}
            >
              {c.name}
            </button>
          );
        })}
        {matches.length === 0 ? (
          <p className="px-[var(--space-1)] py-[var(--space-2)] text-[length:var(--text-support)] text-muted-foreground">
            No country matches that search.
          </p>
        ) : null}
        {matches.length > visible.length ? (
          <p className="px-[var(--space-1)] py-[var(--space-2)] text-[length:var(--text-support)] text-muted-foreground">
            Showing the first {visible.length}. Type to narrow the list down.
          </p>
        ) : null}
      </div>
    </div>
  );
}

function MultiChoice({
  options,
  values,
  onToggle,
  ariaLabel,
}: {
  options: readonly { value: string; label: string }[];
  values: readonly string[];
  onToggle: (value: string) => void;
  ariaLabel: string;
}) {
  return (
    <div className="flex flex-wrap gap-[var(--space-2)]" role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const selected = values.includes(option.value);
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onToggle(option.value)}
            className={cn(
              "rounded-pill border px-[var(--space-3)] py-[var(--space-2)] text-[length:var(--text-support)] font-medium transition-colors duration-[var(--motion-micro)] ease-out-expo",
              selected
                ? "border-gold/60 bg-gold/10 text-foreground"
                : "border-border bg-surface-2 text-muted-foreground hover:border-border-strong hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

type TriValue = "yes" | "no" | "skip";

function TriChoice({
  value,
  onSelect,
  ariaLabel,
  allowSkip = true,
}: {
  value: boolean | null;
  onSelect: (value: boolean | null) => void;
  ariaLabel: string;
  allowSkip?: boolean;
}) {
  const current: TriValue | null = value === true ? "yes" : value === false ? "no" : null;
  const options: { value: TriValue; label: string }[] = [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
    ...(allowSkip ? [{ value: "skip" as TriValue, label: "Prefer not to say" }] : []),
  ];
  return (
    <div className="flex flex-wrap gap-[var(--space-2)]" role="radiogroup" aria-label={ariaLabel}>
      {options.map((option) => {
        /* "Prefer not to say" records null — the domain's honest "not
           answered" — so it never renders as a selected answer. */
        const selected = option.value !== "skip" && current === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() =>
              onSelect(option.value === "yes" ? true : option.value === "no" ? false : null)
            }
            className={cn(
              "rounded-pill border px-[var(--space-4)] py-[var(--space-2)] text-[length:var(--text-support)] font-medium transition-colors duration-[var(--motion-micro)] ease-out-expo",
              option.value !== "skip" && selected
                ? "border-gold/60 bg-gold/10 text-foreground"
                : "border-border bg-surface-2 text-muted-foreground hover:border-border-strong hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function FieldLabel({ children, htmlFor }: { children: string; htmlFor?: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-[length:var(--text-support)] font-medium text-foreground"
    >
      {children}
    </label>
  );
}

function NumberField({
  id,
  label,
  unit,
  value,
  onChange,
  min,
  max,
}: {
  id: string;
  label: string;
  unit: string;
  value: number | null;
  onChange: (value: number | null) => void;
  min: number;
  max: number;
}) {
  const [text, setText] = useState(value === null ? "" : String(value));
  return (
    <div className="flex flex-col gap-[var(--space-2)]">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="flex items-center gap-[var(--space-2)]">
        <Input
          id={id}
          inputMode="decimal"
          className="max-w-40"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            const n = Number(e.target.value);
            onChange(
              e.target.value.trim() !== "" && Number.isFinite(n) && n >= min && n <= max ? n : null,
            );
          }}
        />
        <span className="text-[length:var(--text-support)] text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

function TextListField({
  id,
  label,
  hint,
  values,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  values: readonly string[];
  onChange: (values: string[]) => void;
}) {
  const [text, setText] = useState(values.join(", "));
  return (
    <div className="flex flex-col gap-[var(--space-2)]">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        value={text}
        placeholder={hint}
        onChange={(e) => {
          setText(e.target.value);
          onChange(
            e.target.value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
              .slice(0, 30),
          );
        }}
      />
    </div>
  );
}

const splitList = (text: string): string[] =>
  text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 30);

/**
 * The past-attempts editor (spec §10): up to three things the person
 * has tried before, each in their own words plus the reasons it came
 * unstuck. An empty list is a complete answer — a first attempt is
 * useful to know too. Rows with no approach text are dropped by the
 * answers parser, so a half-started row never becomes a claim.
 */
function PastAttemptsField({
  attempts,
  onChange,
}: {
  attempts: readonly PastAttempt[];
  onChange: (attempts: PastAttempt[]) => void;
}) {
  const toggleReason = (index: number, reason: FailureReason) =>
    onChange(
      attempts.map((a, j) =>
        j === index
          ? {
              ...a,
              failureReasons: a.failureReasons.includes(reason)
                ? a.failureReasons.filter((r) => r !== reason)
                : [...a.failureReasons, reason],
            }
          : a,
      ),
    );
  return (
    <div className="flex flex-col gap-[var(--space-3)]">
      <FieldLabel>Have you tried to change how you eat before?</FieldLabel>
      {attempts.map((attempt, i) => (
        <div
          key={i}
          className="flex flex-col gap-[var(--space-2)] rounded-2xl border border-border bg-surface-2 px-[var(--space-4)] py-[var(--space-3)]"
        >
          <div className="flex items-center gap-[var(--space-2)]">
            <Input
              aria-label={`Past attempt ${i + 1}`}
              placeholder="What did you try? For example: a low-carb diet"
              value={attempt.approach}
              onChange={(e) =>
                onChange(attempts.map((a, j) => (j === i ? { ...a, approach: e.target.value } : a)))
              }
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onChange(attempts.filter((_, j) => j !== i))}
            >
              Remove
            </Button>
          </div>
          <p className="text-[length:var(--text-support)] text-muted-foreground">
            Why did it come unstuck? Tap any that fit.
          </p>
          <MultiChoice
            ariaLabel={`Why attempt ${i + 1} came unstuck`}
            options={FAILURE_REASON_OPTIONS}
            values={attempt.failureReasons}
            onToggle={(v) => toggleReason(i, v as FailureReason)}
          />
        </div>
      ))}
      {attempts.length < 3 ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="self-start"
          onClick={() => onChange([...attempts, { approach: "", failureReasons: [] }])}
        >
          Add something you've tried
        </Button>
      ) : null}
      {attempts.length === 0 ? (
        <p className="text-[length:var(--text-support)] text-muted-foreground">
          Leave this empty if this is your first try, that is useful to know too.
        </p>
      ) : null}
    </div>
  );
}

/* ---------------------------------- flow ----------------------------------- */

export function AssessmentFlow({
  open,
  onClose,
  retake = false,
}: {
  open: boolean;
  onClose: () => void;
  /**
   * Retake intent, passed by the doors when a completed assessment is being
   * redone. Intent only — it decides where the sheet opens, never what is
   * stored. The stored state stays "complete" until the person presses
   * Begin on the intro step, which is the commitment that starts the retake
   * (see goNext). Opening and closing this sheet untouched writes nothing.
   */
  retake?: boolean;
}) {
  const store = useAssessment();
  const [step, setStep] = useState<AssessmentStep>("intro");
  const [draft, setDraft] = useState<AssessmentAnswers>(store.state.answers);
  const [healthConsent, setHealthConsent] = useState(false);
  const [sensitiveConsent, setSensitiveConsent] = useState(false);
  const [medicationText, setMedicationText] = useState("");

  /* Fresh draft from storage each time the sheet opens: the stored state is
     the truth, the draft is this sitting's edits. */
  useEffect(() => {
    if (!open) return;
    const s = store.state;
    setDraft(s.answers);
    setMedicationText(s.answers.medications.join(", "));
    setHealthConsent(consentState(s.consents, "health_data_processing") === "granted");
    setSensitiveConsent(consentState(s.consents, "sensitive_health_processing") === "granted");
    setStep(
      retake
        ? "intro"
        : s.status === "complete"
          ? "summary"
          : s.status === "in_progress"
            ? s.step
            : "intro",
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const stepIndex = ASSESSMENT_STEPS.indexOf(step);
  /* M-323 (the ten animation hacks, hack 4): step changes slide in
     the direction of travel — forward steps enter from the right,
     back steps from the left — instead of every step crossfading in
     place. The direction is the sign of the index change; the first
     step of a sitting (and any same-index reset) just fades. */
  const reducedMotion = useReducedMotion();
  const prevStepIndex = useRef(stepIndex);
  const [stepDir, setStepDir] = useState(0);
  useEffect(() => {
    setStepDir(Math.sign(stepIndex - prevStepIndex.current));
    prevStepIndex.current = stepIndex;
  }, [stepIndex]);
  const questionIndex = QUESTION_STEPS.indexOf(step as (typeof QUESTION_STEPS)[number]);
  const progress =
    step === "summary"
      ? 100
      : questionIndex >= 0
        ? Math.round(((questionIndex + 1) / QUESTION_STEPS.length) * 100)
        : 4;

  const patch = (p: Partial<AssessmentAnswers>) => setDraft((d) => ({ ...d, ...p }));

  const recordConsentDecisions = () => {
    const decisions: ReturnType<typeof consentDecision>[] = [];
    const now = new Date().toISOString();
    const wanted: [ConsentPurpose, boolean][] = [
      ["health_data_processing", healthConsent],
      ["sensitive_health_processing", sensitiveConsent],
    ];
    for (const [purpose, granted] of wanted) {
      const currentState = consentState(store.state.consents, purpose);
      if (granted && currentState !== "granted") {
        decisions.push(consentDecision(purpose, true, now));
      } else if (!granted && currentState === "granted") {
        decisions.push(consentDecision(purpose, false, now));
      }
    }
    store.recordConsents(decisions);
  };

  const goNext = () => {
    const next = ASSESSMENT_STEPS[stepIndex + 1] ?? "summary";
    if (step === "intro") {
      /* Begin is the commitment point of every sitting — first take, resume
         and retake alike. Only here does the stored state move: begin()
         flips it to in_progress (a completed assessment keeps its
         completedAt and answers until the new run finishes). */
      recordConsentDecisions();
      store.begin();
      store.saveStep(draft, "identity");
      setStep("identity");
      return;
    }
    if (step === "activity") {
      store.saveStep({ ...draft, medications: splitList(medicationText) }, "summary");
      store.complete();
      setStep("summary");
      return;
    }
    store.saveStep(
      step === "safety" ? { ...draft, medications: splitList(medicationText) } : draft,
      next,
    );
    setStep(next);
  };

  const goBack = () => {
    const prev = ASSESSMENT_STEPS[Math.max(0, stepIndex - 1)] ?? "intro";
    setStep(prev);
  };

  const close = () => {
    /* A mid-flow close saves the draft at the current step for resume. */
    if (step !== "intro" && step !== "summary" && store.state.status !== "complete") {
      store.saveStep({ ...draft, medications: splitList(medicationText) }, step);
    }
    onClose();
  };

  const summary = useMemo(
    () =>
      step === "summary"
        ? summaryOf({
            ...store.state,
            answers: draft,
            completedAt: store.state.completedAt ?? new Date().toISOString(),
          })
        : null,
    [step, store.state, draft],
  );

  const toggleListValue = (key: "conditions" | "symptoms", value: string) => {
    const list = draft[key] as readonly string[];
    patch({
      [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
    } as Partial<AssessmentAnswers>);
  };

  /* "None of these" is an exclusive answer in both multi-selects: it
     stands alone, and choosing anything real clears it. Toggling it
     off returns the question to unanswered. */
  const toggleEquipment = (value: string) => {
    const item = value as EquipmentItem;
    if (item === "none") {
      patch({ equipment: draft.equipment.includes("none") ? [] : ["none"] });
      return;
    }
    const without = draft.equipment.filter((e) => e !== "none");
    patch({
      equipment: without.includes(item)
        ? without.filter((e) => e !== item)
        : [...without, item],
    });
  };

  const toggleCravingKind = (value: string) => {
    const kind = value as CravingKind;
    if (kind === "none") {
      patch({ cravingKinds: draft.cravingKinds.includes("none") ? [] : ["none"] });
      return;
    }
    const without = draft.cravingKinds.filter((k) => k !== "none");
    patch({
      cravingKinds: without.includes(kind)
        ? without.filter((k) => k !== kind)
        : [...without, kind],
    });
  };

  return (
    <BloomSheet
      open={open}
      onClose={close}
      title="Your assessment"
      size="lg"
      className="assess-sheet"
      panelClassName="assess-panel"
    >
      <div className="flex min-h-0 flex-1 flex-col px-[var(--space-5)] pb-[var(--space-5)] pt-[var(--space-5)] sm:px-[var(--space-6)]">
        <div className="flex items-start justify-between gap-[var(--space-4)]">
          <div>
            <p className="text-[length:var(--text-meta)] font-medium uppercase tracking-[var(--tracking-meta)] text-muted-foreground">
              Assessment
              {questionIndex >= 0 ? ` · Step ${questionIndex + 1} of ${QUESTION_STEPS.length}` : ""}
            </p>
            <h2 className="mt-[var(--space-2)] font-display text-[length:var(--text-title)] leading-tight text-foreground">
              {STEP_TITLE[step]}
            </h2>
          </div>
          <Button type="button" variant="ghost" size="icon-sm" onClick={close} aria-label="Close">
            <X className="size-4.5" aria-hidden />
          </Button>
        </div>

        <Progress value={progress} className="mt-[var(--space-4)]" aria-label="Assessment progress" />

        <div className="bsheet-scroll no-scrollbar mt-[var(--space-4)] pr-[var(--space-1)]">
          <motion.div
            key={step}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: stepDir * 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
          <SheetBody key={step}>
            {step !== "intro" && step !== "summary" ? (
              <SheetItem>
                <p className="text-[length:var(--text-support)] leading-[var(--leading-body)] text-muted-foreground">
                  {STEP_INTRO[step]}
                </p>
              </SheetItem>
            ) : null}

            {step === "intro" ? (
              <SheetItem className="mt-[var(--space-1)] flex flex-col gap-[var(--space-4)]">
                <p className="text-[length:var(--text-support)] leading-[var(--leading-body)] text-muted-foreground">
                  Eight short sections: how you eat, move, sleep and recover, what you want to
                  change, and a few safety questions. Your answers become a summary you own, the
                  starting point for any plan Bloom suggests. Nothing is locked behind it, and you
                  can retake it at any time.
                </p>
                {(
                  [
                    ["health_data_processing", healthConsent, setHealthConsent],
                    ["sensitive_health_processing", sensitiveConsent, setSensitiveConsent],
                  ] as const
                ).map(([purpose, granted, setGranted]) => (
                  <div
                    key={purpose}
                    className="flex items-start justify-between gap-[var(--space-4)] rounded-2xl border border-border bg-surface-2 px-[var(--space-4)] py-[var(--space-3)]"
                  >
                    <div>
                      <p className="text-[length:var(--text-support)] font-medium text-foreground">
                        {CONSENT_COPY[purpose].label}
                      </p>
                      <p className="mt-[var(--space-1)] text-[length:var(--text-support)] leading-[var(--leading-body)] text-muted-foreground">
                        {CONSENT_COPY[purpose].description}
                      </p>
                    </div>
                    <Switch
                      checked={granted}
                      onCheckedChange={setGranted}
                      aria-label={CONSENT_COPY[purpose].label}
                    />
                  </div>
                ))}
                {!healthConsent ? (
                  <p className="text-[length:var(--text-support)] leading-[var(--leading-body)] text-muted-foreground">
                    Bloom needs the first permission to save your answers. Without it, this
                    assessment cannot be kept.
                  </p>
                ) : null}
              </SheetItem>
            ) : null}

            {step === "identity" ? (
              <SheetItem className="mt-[var(--space-4)] flex flex-col gap-[var(--space-4)]">
                <NumberField
                  id="assess-age"
                  label="Age"
                  unit="years"
                  min={13}
                  max={110}
                  value={draft.ageYears}
                  onChange={(v) => patch({ ageYears: v === null ? null : Math.round(v) })}
                />
                <NumberField
                  id="assess-height"
                  label="Height"
                  unit="cm"
                  min={100}
                  max={250}
                  value={draft.heightCm}
                  onChange={(v) => patch({ heightCm: v })}
                />
                <NumberField
                  id="assess-weight"
                  label="Weight"
                  unit="kg"
                  min={25}
                  max={350}
                  value={draft.weightKg}
                  onChange={(v) => patch({ weightKg: v })}
                />
                <div className="flex flex-col gap-[var(--space-2)]">
                  <NumberField
                    id="assess-waist"
                    label="Waist, if you know it"
                    unit="cm"
                    min={40}
                    max={250}
                    value={draft.waistCm}
                    onChange={(v) => patch({ waistCm: v })}
                  />
                  <p className="text-[length:var(--text-support)] text-muted-foreground">
                    Optional, measured around your navel. Skip it if you don't know it; Bloom
                    never guesses it.
                  </p>
                </div>
              </SheetItem>
            ) : null}

            {step === "goals" ? (
              <SheetItem className="mt-[var(--space-4)] flex flex-col gap-[var(--space-4)]">
                <ChoiceGroup
                  ariaLabel="Your goal"
                  options={GOAL_OPTIONS}
                  value={draft.goal}
                  onSelect={(goal) => patch({ goal })}
                />
                {draft.goal === "lose" || draft.goal === "gain" ? (
                  <>
                    <NumberField
                      id="assess-target"
                      label="Target weight"
                      unit="kg"
                      min={25}
                      max={350}
                      value={draft.targetWeightKg}
                      onChange={(v) => patch({ targetWeightKg: v })}
                    />
                    <div className="flex flex-col gap-[var(--space-2)]">
                      <FieldLabel>Pace</FieldLabel>
                      <ChoiceGroup
                        ariaLabel="Pace of change"
                        options={RATE_OPTIONS}
                        value={draft.rateKgPerWeek}
                        onSelect={(rateKgPerWeek) => patch({ rateKgPerWeek })}
                      />
                    </div>
                  </>
                ) : null}
              </SheetItem>
            ) : null}

            {step === "safety" ? (
              <SheetItem className="mt-[var(--space-4)] flex flex-col gap-[var(--space-5)]">
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>Are you pregnant or breastfeeding?</FieldLabel>
                  <TriChoice
                    ariaLabel="Pregnant or breastfeeding"
                    value={draft.pregnantOrBreastfeeding}
                    onSelect={(v) => patch({ pregnantOrBreastfeeding: v })}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>Have you ever had an eating disorder?</FieldLabel>
                  <TriChoice
                    ariaLabel="History of disordered eating"
                    value={draft.eatingDisorderHistory}
                    onSelect={(v) => patch({ eatingDisorderHistory: v })}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>
                    Has your weight changed recently without an obvious reason?
                  </FieldLabel>
                  <TriChoice
                    ariaLabel="Unexplained weight change"
                    value={draft.unexplainedWeightChange}
                    onSelect={(v) => patch({ unexplainedWeightChange: v })}
                    allowSkip={false}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>Do any of these apply to you?</FieldLabel>
                  <MultiChoice
                    ariaLabel="Medical conditions"
                    options={CONDITION_OPTIONS}
                    values={draft.conditions}
                    onToggle={(v) => toggleListValue("conditions", v)}
                  />
                  <p className="text-[length:var(--text-support)] text-muted-foreground">
                    Leave all unselected if none apply.
                  </p>
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>Do you take regular medication?</FieldLabel>
                  <TriChoice
                    ariaLabel="Regular medication"
                    value={draft.takesMedication}
                    onSelect={(v) => patch({ takesMedication: v })}
                    allowSkip={false}
                  />
                  {draft.takesMedication ? (
                    <Input
                      aria-label="Medication names"
                      placeholder="Names, separated by commas"
                      value={medicationText}
                      onChange={(e) => setMedicationText(e.target.value)}
                    />
                  ) : null}
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>Are you experiencing any of these right now?</FieldLabel>
                  <MultiChoice
                    ariaLabel="Current symptoms"
                    options={SYMPTOM_OPTIONS}
                    values={draft.symptoms}
                    onToggle={(v) => toggleListValue("symptoms", v)}
                  />
                  <p className="text-[length:var(--text-support)] text-muted-foreground">
                    Leave all unselected if none apply.
                  </p>
                </div>
                {draft.symptoms.length > 0 ? (
                  <div
                    className="rounded-2xl border border-rose/40 bg-rose/10 px-[var(--space-4)] py-[var(--space-3)]"
                    role="alert"
                  >
                    <p className="flex items-start gap-[var(--space-2)] text-[length:var(--text-support)] font-medium leading-[var(--leading-body)] text-foreground">
                      <AlertTriangle className="mt-[var(--space-1)] size-4.5 shrink-0 text-rose" aria-hidden />
                      {SAFETY_CLASS_COPY.urgent_escalation}
                    </p>
                  </div>
                ) : null}
              </SheetItem>
            ) : null}

            {step === "nutrition" ? (
              <SheetItem className="mt-[var(--space-4)] flex flex-col gap-[var(--space-4)]">
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>Your eating pattern</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Eating pattern"
                    options={DIETARY_OPTIONS}
                    value={draft.dietaryPattern}
                    onSelect={(dietaryPattern) => patch({ dietaryPattern })}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>What should your meal suggestions aim for?</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Meal budget"
                    options={BUDGET_OPTIONS}
                    value={draft.foodBudget}
                    onSelect={(choice) => patch({ foodBudget: choice === 0 ? null : choice })}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>Meals a day, usually</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Meals per day"
                    options={MEALS_OPTIONS}
                    value={draft.mealsPerDay}
                    onSelect={(mealsPerDay) => patch({ mealsPerDay })}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>Which country's food do you eat?</FieldLabel>
                  <CountrySelect
                    value={draft.country}
                    onSelect={(country) => patch({ country, foodSide: null })}
                  />
                  <p className="text-[length:var(--text-support)] text-muted-foreground">
                    Bloom builds your plan and your dish shelf from your country's
                    dishes. If there are too few to make a full day, the plan widens
                    and tells you plainly.
                  </p>
                </div>
                {foodSidesForCountry(draft.country).length > 0 ? (
                  <div className="flex flex-col gap-[var(--space-2)]">
                    <FieldLabel>
                      {`Which side of ${countryNameOf(draft.country) ?? "your country"}?`}
                    </FieldLabel>
                    <ChoiceGroup
                      ariaLabel="Side of the country"
                      options={[
                        {
                          value: "all" as const,
                          label: `All of ${countryNameOf(draft.country) ?? "the country"}`,
                        },
                        ...foodSidesForCountry(draft.country).map((side) => ({
                          value: side as FoodSide | "all",
                          label: FOOD_SIDE_LABEL[side],
                        })),
                      ]}
                      value={draft.foodSide ?? "all"}
                      onSelect={(choice) => {
                        const foodSide = choice === "all" ? null : choice;
                        patch({
                          foodSide,
                          /* The side IS the person's North/South answer now:
                             keep the older ranking preference in step, so
                             ranking surfaces never contradict the filter. */
                          cuisinePreference:
                            foodSide === "north_indian"
                              ? "north_indian"
                              : foodSide === "south_indian"
                                ? "south_indian"
                                : "both",
                        });
                      }}
                    />
                    <p className="text-[length:var(--text-support)] text-muted-foreground">
                      Your side's dishes and the country's shared dishes make your
                      shelf. Dishes from other sides are left out.
                    </p>
                  </div>
                ) : null}
                {draft.country === null ? (
                  <div className="flex flex-col gap-[var(--space-2)]">
                    <FieldLabel>North Indian or South Indian food?</FieldLabel>
                    <ChoiceGroup
                      ariaLabel="Cuisine preference"
                      options={CUISINE_PREFERENCE_OPTIONS}
                      value={draft.cuisinePreference}
                      onSelect={(cuisinePreference) => patch({ cuisinePreference })}
                    />
                    <p className="text-[length:var(--text-support)] text-muted-foreground">
                      Bloom leans your plan toward the cooking you prefer. It never rules
                      anything out.
                    </p>
                  </div>
                ) : null}
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>Where do most of your meals come from?</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Where you eat"
                    options={EATING_SETTING_OPTIONS}
                    value={draft.eatingSetting}
                    onSelect={(eatingSetting) => patch({ eatingSetting })}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>How much cooking do you do?</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Cooking experience"
                    options={COOKING_OPTIONS}
                    value={draft.cookingAbility}
                    onSelect={(cookingAbility) => patch({ cookingAbility })}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>What does your kitchen have?</FieldLabel>
                  <MultiChoice
                    ariaLabel="Kitchen equipment"
                    options={EQUIPMENT_OPTIONS}
                    values={draft.equipment}
                    onToggle={toggleEquipment}
                  />
                  <p className="text-[length:var(--text-support)] text-muted-foreground">
                    Tap everything you have. Choose "None of these" if none apply.
                  </p>
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>
                    How long can you spend cooking a main meal, on a typical day?
                  </FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Time to cook a main meal"
                    options={PREP_TIME_OPTIONS}
                    value={draft.prepTimeMaxMinutes}
                    onSelect={(prepTimeMaxMinutes) => patch({ prepTimeMaxMinutes })}
                  />
                </div>
              </SheetItem>
            ) : null}

            {step === "preferences" ? (
              <SheetItem className="mt-[var(--space-4)] flex flex-col gap-[var(--space-4)]">
                <TextListField
                  id="assess-allergies"
                  label="Allergies"
                  hint="For example: peanuts, shellfish"
                  values={draft.allergies}
                  onChange={(allergies) => patch({ allergies })}
                />
                <TextListField
                  id="assess-intolerances"
                  label="Intolerances"
                  hint="For example: lactose, gluten"
                  values={draft.intolerances}
                  onChange={(intolerances) => patch({ intolerances })}
                />
                <TextListField
                  id="assess-disliked"
                  label="Foods you do not eat by choice"
                  hint="For example: mushrooms, coriander"
                  values={draft.dislikedFoods}
                  onChange={(dislikedFoods) => patch({ dislikedFoods })}
                />
                <TextListField
                  id="assess-cuisines"
                  label="Cuisines you enjoy"
                  hint="For example: South Indian, Italian, Thai"
                  values={draft.cuisines}
                  onChange={(cuisines) => patch({ cuisines })}
                />
                <p className="text-[length:var(--text-support)] leading-[var(--leading-body)] text-muted-foreground">
                  Separate items with commas. Leave a field empty if nothing applies.
                </p>
              </SheetItem>
            ) : null}

            {step === "behaviour" ? (
              <SheetItem className="mt-[var(--space-4)] flex flex-col gap-[var(--space-4)]">
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>When is your hunger strongest?</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="When hunger is strongest"
                    options={HUNGER_OPTIONS}
                    value={draft.hungerPattern}
                    onSelect={(hungerPattern) => patch({ hungerPattern })}
                  />
                </div>
                <TextListField
                  id="assess-cravings"
                  label="Foods you crave, if any"
                  hint="For example: chocolate, chips, chai"
                  values={draft.cravings}
                  onChange={(cravings) => patch({ cravings: cravings.slice(0, 5) })}
                />
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>What kind of cravings, mostly?</FieldLabel>
                  <MultiChoice
                    ariaLabel="Kinds of cravings"
                    options={CRAVING_KIND_OPTIONS}
                    values={draft.cravingKinds}
                    onToggle={toggleCravingKind}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>
                    How often does eating follow your feelings, stress, boredom, a hard day?
                  </FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Eating and feelings"
                    options={EMOTIONAL_EATING_OPTIONS}
                    value={draft.emotionalEating}
                    onSelect={(emotionalEating) => patch({ emotionalEating })}
                  />
                </div>
                <PastAttemptsField
                  attempts={draft.pastAttempts}
                  onChange={(pastAttempts) => patch({ pastAttempts })}
                />
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>How motivated do you feel right now?</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Motivation"
                    options={READINESS_OPTIONS}
                    value={draft.motivation}
                    onSelect={(motivation) => patch({ motivation })}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>And how confident are you that you can keep changes up?</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Confidence"
                    options={READINESS_OPTIONS}
                    value={draft.confidence}
                    onSelect={(confidence) => patch({ confidence })}
                  />
                </div>
                <p className="text-[length:var(--text-support)] leading-[var(--leading-body)] text-muted-foreground">
                  Every question on this step can be skipped, leave anything you would rather
                  not answer, and Bloom will simply not use it.
                </p>
              </SheetItem>
            ) : null}

            {step === "sleep" ? (
              <SheetItem className="mt-[var(--space-4)] flex flex-col gap-[var(--space-4)]">
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>How long do you usually sleep?</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Typical sleep length"
                    options={SLEEP_HOURS_OPTIONS}
                    value={draft.sleepHoursTypical}
                    onSelect={(sleepHoursTypical) => patch({ sleepHoursTypical })}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>How would you rate your sleep quality?</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Sleep quality"
                    options={SLEEP_QUALITY_OPTIONS}
                    value={draft.sleepQuality}
                    onSelect={(sleepQuality) => patch({ sleepQuality })}
                  />
                </div>
                <div className="flex flex-col gap-[var(--space-2)]">
                  <FieldLabel>How often do you wake feeling rested?</FieldLabel>
                  <ChoiceGroup
                    ariaLabel="Morning restedness"
                    options={RESTEDNESS_OPTIONS}
                    value={draft.morningRestedness}
                    onSelect={(morningRestedness) => patch({ morningRestedness })}
                  />
                </div>
              </SheetItem>
            ) : null}

            {step === "activity" ? (
              <SheetItem className="mt-[var(--space-4)] flex flex-col gap-[var(--space-4)]">
                <ChoiceGroup
                  ariaLabel="Activity level"
                  options={ACTIVITY_OPTIONS}
                  value={draft.activity}
                  onSelect={(activity) => patch({ activity })}
                />
              </SheetItem>
            ) : null}

            {step === "summary" ? (
              <SheetItem className="mt-[var(--space-1)]">
                {summary ? (
                  <AssessmentSummaryView summary={summary} />
                ) : (
                  <p className="text-[length:var(--text-support)] text-muted-foreground">
                    Your summary will appear here once the assessment is complete.
                  </p>
                )}
              </SheetItem>
            ) : null}
          </SheetBody>
          </motion.div>
        </div>

        <div className="mt-[var(--space-5)] flex items-center justify-between gap-[var(--space-3)] border-t border-border pt-[var(--space-4)]">
          {step === "summary" ? (
            <>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  store.restart();
                  setDraft({ ...EMPTY_ANSWERS, sex: draft.sex });
                  setStep("identity");
                }}
              >
                Start again
              </Button>
              <Button type="button" onClick={close}>
                Done
              </Button>
            </>
          ) : (
            <>
              <Button
                type="button"
                variant="ghost"
                onClick={goBack}
                disabled={step === "intro"}
                className={step === "intro" ? "invisible" : undefined}
              >
                Back
              </Button>
              <Button type="button" onClick={goNext} disabled={step === "intro" && !healthConsent}>
                {step === "intro" ? "Begin" : step === "activity" ? "Finish" : "Continue"}
              </Button>
            </>
          )}
        </div>
      </div>
    </BloomSheet>
  );
}
