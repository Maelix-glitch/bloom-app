import { memo, useLayoutEffect, useRef, useState } from "react";
/**
 * Cycle panels — the overview, the brief, the pattern summary and the
 * evidence-backed insight list.
 *
 * Every figure comes from the one cycle engine (`predict.analyzeCycle`);
 * these components only format its result. They deliberately show the
 * sample next to the claim, and a "why" disclosure next to every estimate.
 */

import { ChevronDown, Moon, RefreshCw } from "lucide-react";

import { LiquidGlassScene, glassAttr } from "@/components/glass/LiquidGlassScene";
import { heroArtFor } from "./cycleArtwork";
import { DEFAULT_THEME_ID } from "@/lib/cycle/themes";
import { Button, Card } from "./primitives";
import {
  describeNextPeriod,
  type Confidence,
  type CycleAnalysis,
  type InsightFlag,
} from "@/lib/cycle/predict";
import type { DayLog } from "@/lib/cycle/dayLogs";

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "14 Nov" — stable across locales and timezones. */
function shortDay(key: string): string {
  const [, m, d] = key.split("-");
  return `${Number(d)} ${MONTHS[Number(m) - 1] ?? "?"}`;
}

/** "14 Nov 2026". */
function longDay(key: string): string {
  return `${shortDay(key)} ${key.slice(0, 4)}`;
}

/** Inclusive range label, collapsing a one-day window. */
function rangeLabel(from: string, to: string): string {
  if (from === to) return shortDay(from);
  const sameMonth = from.slice(0, 7) === to.slice(0, 7);
  return sameMonth
    ? `${Number(from.slice(8))}-${shortDay(to)}`
    : `${shortDay(from)} - ${shortDay(to)}`;
}

const CONFIDENCE_LABEL: Record<Confidence, string> = {
  none: "No estimate",
  low: "Low",
  medium: "Moderate",
  high: "High",
};

const CONFIDENCE_TONE: Record<Confidence, string> = {
  none: "ci-conf--none",
  low: "ci-conf--low",
  medium: "ci-conf--moderate",
  high: "ci-conf--good",
};

/** The honest lines behind an estimate, composed from the engine's own fields. */
export function estimateLines(a: CycleAnalysis): string[] {
  const lines: string[] = [];
  if (a.nextWindow) {
    lines.push(
      `Your next start is estimated between ${rangeLabel(a.nextWindow.from, a.nextWindow.to)}, a ±${a.nextWindow.spread}-day band around ${longDay(a.nextStart ?? a.nextWindow.from)}.`,
    );
    /* H-15 element (3): the basis, next to the prediction — how many of
       her own cycles the window rests on, and how far they ranged. The
       confidence reason below carries element (4), the downgrade. */
    if (a.cycleLengths.length >= 2) {
      lines.push(
        `Based on your last ${a.cycleLengths.length} logged cycles, which ranged ${Math.min(...a.cycleLengths)} to ${Math.max(...a.cycleLengths)} days.`,
      );
    }
  }
  lines.push(a.confidenceReason);
  if (a.fertileSuppressed && a.fertileNote) lines.push(a.fertileNote);
  const excluded = a.gaps.find((g) => !g.plausible && g.reason?.includes("excluded"));
  if (excluded?.reason) lines.push(excluded.reason);
  return [...new Set(lines)];
}

/** Headline + lines for the brief surfaces, from the one engine result. */
export function cycleBrief(a: CycleAnalysis): { headline: string; lines: string[] } {
  const headline =
    describeNextPeriod(a) ??
    a.flags.find((f) => f.kind === "building")?.title ??
    (a.phase ? `${a.phaseLabel} phase` : "Your cycle record");
  const lines = estimateLines(a);
  if (a.trend) {
    lines.push(
      `Your recent cycles are ${a.trend.direction} by about ${a.trend.days} ${plural(a.trend.days, "day", "days")} against your earlier ones.`,
    );
  }
  if (a.fertileStart && a.fertileEnd) {
    lines.push(
      `Fertile window estimated ${rangeLabel(a.fertileStart, a.fertileEnd)}. An estimate from your cycle lengths, not a measurement. Do not use Bloom to prevent pregnancy. It is not a contraceptive.`,
    );
  }
  return { headline, lines: [...new Set(lines)].slice(0, 4) };
}

/* -------------------------------- tabs -------------------------------- */

export type IntelTab = "overview" | "calendar" | "insights" | "history";

/**
 * The section switcher — the zerowing glass CONTROL, replicated
 * exactly (M-318, owner order 2026-12-05 ~12:00 IST: "turn this
 * navigation bar into the control one exact too exact no changes").
 *
 * The control is the library demo's own segmented control
 * (zerowing.in/glass, CONTROL section), built the way the demo
 * builds it: a `glass` container holding one `glass` indicator
 * span in front of plain buttons; the selected button carries
 * `is-on`. Its geometry, material and slide are the demo's values,
 * held in cycle.css (.ci-navcontrol) exactly as the demo states
 * them — 48px height, 4px padding, 999px radius, --glass-press: 1
 * on the container; the indicator at top/bottom 4px with the
 * demo's --glass-tint .5 override; the slide a .55s
 * cubic-bezier(.3, 1.35, .45, 1) transition of left/width to the
 * clicked button's offsetLeft/offsetWidth; and on load, resize
 * and font-ready the indicator re-settles WITHOUT animation.
 * Those two --glass-* declarations are the demo's own, carried
 * with the control on the owner's exact-replication order — the
 * one sanctioned exception to the M-309 no-tuning law, pinned in
 * the glass guard. Bloom invents nothing here.
 *
 * The scene's backdrop is the page's own artwork for the equipped
 * cycle theme (the demo refracts a photograph; Cycle refracts
 * its own). The seat stays sticky, as the tab bar before it was —
 * the sections stay reachable however long the panel is. The
 * tablist semantics the page's panels answer to are unchanged:
 * same four views, same state, same counts.
 */
export function IntelTabs({
  active,
  onChange,
  counts,
  theme = DEFAULT_THEME_ID,
}: {
  active: IntelTab;
  onChange: (tab: IntelTab) => void;
  counts?: Partial<Record<IntelTab, number>>;
  /** The equipped cycle theme — its artwork is the scene's backdrop. */
  theme?: string;
}) {
  const tabs: { id: IntelTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "calendar", label: "Calendar" },
    { id: "insights", label: "Insights" },
    { id: "history", label: "History" },
  ];
  const controlRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [seat, setSeat] = useState<{ left: number; width: number } | null>(null);
  const [animate, setAnimate] = useState(false);

  /* The demo's settle: place the indicator on the active button.
     Runs on mount, on selection change, on resize and when the
     fonts land — the first placement is animation-free (the
     transition arms only after it), every later one slides. */
  useLayoutEffect(() => {
    const control = controlRef.current;
    if (!control) return;
    let raf = 0;
    const settle = (withAnimation: boolean) => {
      const idx = tabs.findIndex((t) => t.id === active);
      const btn = buttonRefs.current[idx];
      if (!btn) return;
      const next = { left: btn.offsetLeft, width: btn.offsetWidth };
      setSeat((prev) =>
        prev && prev.left === next.left && prev.width === next.width ? prev : next,
      );
      if (withAnimation) setAnimate(true);
    };
    settle(animate);
    if (!animate) {
      raf = requestAnimationFrame(() => setAnimate(true));
    }
    const onResize = () => settle(true);
    window.addEventListener("resize", onResize);
    const fonts = document.fonts;
    if (fonts) {
      void fonts.ready.then(() => settle(true));
    }
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, counts]);

  return (
    <div className="ci-navseat">
      <LiquidGlassScene
        backdrop={heroArtFor(theme)}
        className="ci-navscene lg-scene"
      >
        <div
          {...glassAttr}
          ref={controlRef}
          className="ci-navcontrol"
          role="tablist"
          aria-label="Cycle sections"
        >
          <span
            {...glassAttr}
            aria-hidden="true"
            className="ci-navcontrol__indicator"
            data-animate={animate ? "true" : "false"}
            style={
              seat
                ? { left: `${seat.left}px`, width: `${seat.width}px` }
                : undefined
            }
          />
          {tabs.map((tab, i) => {
            const count = counts?.[tab.id];
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  buttonRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active === tab.id}
                className={active === tab.id ? "is-on" : undefined}
                onClick={() => onChange(tab.id)}
              >
                {tab.label}
                {count !== undefined && count > 0 ? (
                  <span className="ci-tab__count">{count}</span>
                ) : null}
              </button>
            );
          })}
        </div>
      </LiquidGlassScene>
    </div>
  );
}

/* ------------------------------ overview ------------------------------ */

function CycleOverviewPanelImpl({
  analysis,
  onLogPeriod,
  onLogSymptoms,
  disabled = false,
}: {
  analysis: CycleAnalysis;
  onLogPeriod?: (() => void) | undefined;
  onLogSymptoms?: (() => void) | undefined;
  disabled?: boolean | undefined;
}) {
  const a = analysis;
  const { stats } = a;

  const status =
    a.cycleDay === null
      ? a.entryCount === 0
        ? "Nothing logged yet"
        : a.phaseLabel
      : `Cycle day ${a.cycleDay}${a.expectedCycleLength ? ` of ~${a.expectedCycleLength}` : ""}`;

  const next = a.nextWindow
    ? rangeLabel(a.nextWindow.from, a.nextWindow.to)
    : a.nextStart
      ? longDay(a.nextStart)
      : "No estimate yet";

  return (
    <Card className="ci-overview">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="ci-display mt-1.5 text-[24px] leading-tight sm:text-[30px]">{status}</h2>
          <p className="mt-1.5 text-[length:var(--text-support)] leading-relaxed ci-soft">
            {a.phase !== null ? `${a.phaseLabel} · ` : ""}
            {a.isGeneric
              ? "population average, not your pattern yet"
              : a.lastStart !== null
                ? "estimated from your record"
                : "not yet placeable"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {onLogPeriod ? (
            <Button variant="primary" onClick={onLogPeriod} disabled={disabled}>
              Log period
            </Button>
          ) : null}
          {onLogSymptoms ? (
            <Button variant="ghost" onClick={onLogSymptoms} disabled={disabled}>
              Log symptoms
            </Button>
          ) : null}
        </div>
      </div>

      <dl className="ci-overview__grid">
        <div>
          <dt className="type-label">Next expected</dt>
          <dd className="ci-overview__value">{next}</dd>
          <dd className="ci-overview__sub">
            {a.daysUntilNext !== null
              ? a.daysUntilNext >= 0
                ? `${a.daysUntilNext} ${plural(a.daysUntilNext, "day", "days")} away`
                : `${Math.abs(a.daysUntilNext)} ${plural(Math.abs(a.daysUntilNext), "day", "days")} past the estimate`
              : a.entryCount < 2
                ? "needs two period starts"
                : "no interval to estimate from"}
          </dd>
        </div>
        <div>
          <dt className="type-label">Confidence</dt>
          <dd className="ci-overview__value">
            <span className={`ci-conf ${CONFIDENCE_TONE[a.confidence]}`}>
              {CONFIDENCE_LABEL[a.confidence]}
            </span>
          </dd>
          <dd className="ci-overview__sub">
            {a.cycleLengths.length}{" "}
            {plural(a.cycleLengths.length, "cycle", "cycles")} measured · a band, not a
            probability
          </dd>
        </div>
        <div>
          <dt className="type-label">Record through</dt>
          <dd className="ci-overview__value">{longDay(a.today)}</dd>
          <dd className="ci-overview__sub">recalculated from your full record</dd>
        </div>
        <div>
          <dt className="type-label">Your baseline</dt>
          <dd className="ci-overview__value">
            {a.cycleLengths.length > 0 ? `${Math.round(a.averageLength)} days` : "-"}
          </dd>
          <dd className="ci-overview__sub">
            {a.cycleLengths.length === 0
              ? "no completed cycle yet"
              : stats.shortest !== null && stats.longest !== null
                ? `${stats.shortest}-${stats.longest} day range · weighted average`
                : "weighted average of your cycles"}
          </dd>
        </div>
      </dl>

      <Details summary="Why this estimate?">
        <ul className="ci-bullets">
          {estimateLines(a).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Details>

      <Details summary="How the confidence grade is worked out">
        <p className="text-[12px] leading-relaxed ci-soft">{a.confidenceReason}</p>
        <ul className="ci-bullets mt-2.5">
          <li>
            Usable cycles - {a.cycleLengths.length}{" "}
            {plural(a.cycleLengths.length, "cycle", "cycles")} stand behind the estimate
          </li>
          <li>
            Variation - your lengths move by about ±{a.variability.toFixed(1)}{" "}
            {plural(Math.round(a.variability), "day", "days")}
          </li>
        </ul>
        <p className="mt-3 border-t pt-3 text-[length:var(--text-caption)] leading-relaxed ci-muted ci-hair">
          The grade is a plain-language read of how much evidence stands behind the estimate for
          your record. It is not a probability, not a confidence interval and not an accuracy
          percentage. The band is what this page reports.
        </p>
      </Details>

      <div className="ci-model">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <span className="ci-model__chip">
            <Moon size={12} aria-hidden /> confidence grade: {CONFIDENCE_LABEL[a.confidence]}
          </span>
          <span className="ci-model__chip">plain-language grade, not a probability</span>
        </div>
      </div>
    </Card>
  );
}

/* -------------------------------- brief -------------------------------- */

function CycleBriefPanelImpl({ analysis }: { analysis: CycleAnalysis }) {
  const brief = cycleBrief(analysis);
  return (
    <Card className="ci-brief">
      <div className="flex items-start gap-3">
        <div className="min-w-0">
          <p className="ci-display mt-1.5 text-[length:var(--text-section)] leading-snug sm:text-[22px]">
            {brief.headline}
          </p>
          <ul className="ci-bullets mt-3">
            {brief.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}

/* ------------------------------- pattern ------------------------------- */

function PersonalPatternPanelImpl({ analysis }: { analysis: CycleAnalysis }) {
  const a = analysis;
  const { stats } = a;
  const flow = stats.mostCommonFlow;
  const cells: { label: string; value: string; sub: string }[] = [
    {
      label: "Typical cycle",
      value: a.cycleLengths.length > 0 ? `${Math.round(a.averageLength)}d` : "-",
      sub:
        a.cycleLengths.length > 0
          ? `weighted average of ${a.cycleLengths.length} ${plural(a.cycleLengths.length, "cycle", "cycles")}`
          : "needs one completed cycle",
    },
    {
      label: "Recorded range",
      value: stats.shortest !== null && stats.longest !== null ? `${stats.shortest}-${stats.longest}d` : "-",
      sub: stats.shortest !== null ? "shortest to longest" : "not measurable yet",
    },
    {
      label: "Bleed length",
      value: stats.averageBleed !== null ? `${Math.round(stats.averageBleed * 10) / 10}d` : "-",
      sub:
        stats.averageBleed !== null
          ? `from ${stats.entriesWithEnd} closed ${plural(stats.entriesWithEnd, "period", "periods")}`
          : "no period end recorded",
    },
    {
      label: "Variation",
      value: a.cycleLengths.length > 0 ? `±${a.variability.toFixed(1)}d` : "-",
      sub: a.nextWindow ? `next window ±${a.nextWindow.spread}d` : "needs two intervals",
    },
    {
      label: "Most common flow",
      value: flow && flow !== "unspecified" ? flow : "-",
      sub:
        flow && flow !== "unspecified"
          ? `${stats.flowCounts[flow]} of ${a.entryCount} ${plural(a.entryCount, "period", "periods")}`
          : "flow not recorded",
    },
    {
      label: "History",
      value: `${a.entryCount}`,
      sub: `${plural(a.entryCount, "start", "starts")} recorded · ${stats.excludedCycles} excluded`,
    },
  ];

  return (
    <Card>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="ci-display mt-1.5 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
            What your record adds up to
          </h2>
        </div>
      </div>
      <dl className="ci-pattern">
        {cells.map((cell) => (
          <div key={cell.label} className="min-w-0">
            <dt className="type-label">{cell.label}</dt>
            <dd className="ci-pattern__value">{cell.value}</dd>
            <dd className="ci-pattern__sub">{cell.sub}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

/* ------------------------------- insights ------------------------------- */

export function InsightList({ flags }: { flags: readonly InsightFlag[] }) {
  if (flags.length === 0) {
    return (
      <p className="text-[length:var(--text-support)] leading-relaxed ci-muted">
        Nothing in your record supports an observation yet. Bloom would rather say nothing than
        manufacture one.
      </p>
    );
  }
  return (
    <ul className="ci-insights">
      {flags.map((flag) => (
        <li key={flag.id} className="ci-insight">
          <p className="text-[length:var(--text-callout)] font-medium">{flag.title}</p>
          <p className="mt-1.5 text-[length:var(--text-support)] leading-relaxed ci-soft">{flag.body}</p>
        </li>
      ))}
    </ul>
  );
}

const CHANGE_KINDS: ReadonlySet<InsightFlag["kind"]> = new Set(["trend", "variability", "anomaly", "long-cycles"]);

function WhatChangedPanelImpl({ analysis }: { analysis: CycleAnalysis }) {
  const changes = analysis.flags.filter((f) => CHANGE_KINDS.has(f.kind));
  return (
    <Card>
      <h2 className="ci-display mt-1.5 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
        Against your own earlier record
      </h2>
      {changes.length === 0 ? (
        <p className="mt-3 text-[length:var(--text-support)] leading-relaxed ci-muted">
          No change stands out against your history. That is the finding, not a gap in the page, a
          shift needs several cycles to be visible.
        </p>
      ) : (
        <ul className="ci-insights mt-4">
          {changes.map((finding) => (
            <li key={finding.id} className="ci-insight">
              <p className="text-[length:var(--text-callout)] font-medium">{finding.title}</p>
              <p className="mt-1.5 text-[length:var(--text-support)] leading-relaxed ci-soft">{finding.body}</p>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 border-t pt-3 text-[length:var(--text-caption)] leading-relaxed ci-muted ci-hair">
        These are comparisons with your own logged history, not diagnoses. Persistent or worrying
        changes are worth discussing with a qualified clinician. Bloom cannot tell you what they
        mean.
      </p>
    </Card>
  );
}

/* ----------------------------- comparison ----------------------------- */

interface CycleRow {
  start: string;
  lengthDays: number | null;
  bleedingDays: number | null;
  topFlow: string | null;
  symptomDays: number;
  topSymptom: string | null;
}

/** Per-cycle bookkeeping over the record — counts, never estimates. */
function recentCycleRows(a: CycleAnalysis, days: readonly DayLog[], count: number): CycleRow[] {
  const starts = a.logs.map((l) => l.start).sort();
  const recent = starts.slice(-count);
  return recent.map((start, i) => {
    const nextStart = recent[i + 1] ?? a.gaps.find((g) => g.fromStart === start)?.toStart ?? null;
    const log = a.logs.find((l) => l.start === start);
    const gap = a.gaps.find((g) => g.fromStart === start);
    const inWindow = days.filter(
      (d) => d.date >= start && (nextStart === null || d.date < nextStart),
    );
    const symptomCounts = new Map<string, number>();
    let symptomDays = 0;
    for (const d of inWindow) {
      const symptoms = d.symptoms ?? [];
      if (symptoms.length > 0) symptomDays += 1;
      for (const s of symptoms) symptomCounts.set(s, (symptomCounts.get(s) ?? 0) + 1);
    }
    const topSymptom =
      [...symptomCounts.entries()].sort((x, y) => y[1] - x[1])[0]?.[0] ?? null;
    const flowCounts = new Map<string, number>();
    for (const d of inWindow) {
      if (d.flow && d.flow !== "none" && d.flow !== "spotting") {
        flowCounts.set(d.flow, (flowCounts.get(d.flow) ?? 0) + 1);
      }
    }
    const topFlow =
      [...flowCounts.entries()].sort((x, y) => y[1] - x[1])[0]?.[0] ?? log?.flow ?? null;
    return {
      start,
      lengthDays: gap ? gap.days : null,
      bleedingDays:
        log?.end != null
          ? Math.max(1, Math.round((Date.parse(log.end) - Date.parse(start)) / 86_400_000) + 1)
          : null,
      topFlow,
      symptomDays,
      topSymptom,
    };
  });
}

function CycleComparisonPanelImpl({
  analysis,
  days,
}: {
  analysis: CycleAnalysis;
  days: readonly DayLog[];
}) {
  const rows = recentCycleRows(analysis, days, 3);

  return (
    <Card>
      <h2 className="ci-display mt-1.5 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
        Your last {rows.length} recorded cycles, side by side
      </h2>
      <p className="mt-1.5 text-[length:var(--text-support)] leading-relaxed ci-soft">
        Differences only, a longer cycle is not a better or worse one.
      </p>
      <div className="ci-compare">
        <table>
          <thead>
            <tr>
              <th scope="col">Cycle</th>
              <th scope="col">Length</th>
              <th scope="col">Bleed</th>
              <th scope="col">Top flow</th>
              <th scope="col">Symptom days</th>
              <th scope="col">Most logged</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.start}>
                <th scope="row">{longDay(row.start)}</th>
                <td>{row.lengthDays !== null ? `${row.lengthDays}d` : "open"}</td>
                <td>{row.bleedingDays !== null ? `${row.bleedingDays}d` : "-"}</td>
                <td>{row.topFlow ?? "-"}</td>
                <td>{row.symptomDays}</td>
                <td>{row.topSymptom ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[length:var(--text-caption)] leading-relaxed ci-muted">
        {rows.length < 2
          ? "A comparison needs at least two recorded cycles."
          : "Each row is one recorded cycle, measured from its first day to the next cycle's first day."}
      </p>
    </Card>
  );
}

/* ------------------------------- model note ------------------------------- */

function ModelNoteImpl({ analysis }: { analysis: CycleAnalysis }) {
  const a = analysis;
  const { stats } = a;
  return (
    <div className="ci-model">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="ci-model__chip">
          <Moon size={12} aria-hidden /> one cycle engine
        </span>
        <span className="ci-model__chip">
          <RefreshCw size={12} aria-hidden /> recalculated {longDay(a.today)}
        </span>
        <span className="ci-model__chip">
          {a.entryCount} {plural(a.entryCount, "start", "starts")} ·{" "}
          {a.cycleLengths.length} {plural(a.cycleLengths.length, "cycle", "cycles")} measured
        </span>
        <span className="ci-model__chip">
          {stats.predictability !== null
            ? `${Math.round(stats.predictability * 100)}% of cycles within ±3 days of your average`
            : "no steadiness measure yet"}
        </span>
        <span className="ci-model__chip">
          confidence grade: {CONFIDENCE_LABEL[a.confidence]}, a plain grade, not a probability
        </span>
      </div>
    </div>
  );
}

/* --------------------------- foldable sections --------------------------- */

/**
 * A whole section behind one header, where the section already renders its own
 * card. The summary is the closed card, so nothing is boxed inside a box, and
 * the content is folded rather than dropped.
 */
export function Collapse({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <details className="ci-collapse">
      <summary className="ci-collapse__summary">
        <span className="min-w-0">
          <span className="block">{title}</span>
          {hint ? <span className="ci-collapse__hint block">{hint}</span> : null}
        </span>
        <ChevronDown size={14} aria-hidden className="ci-details__chev shrink-0" />
      </summary>
      <div className="ci-collapse__body">{children}</div>
    </details>
  );
}

/**
 * The same fold for content that is not already a card: the reading stays on
 * screen, the charts and tables behind it wait one tap away.
 */
export function CollapsibleSection({
  title,
  summary,
  children,
}: {
  title: string;
  summary: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <h2 className="ci-display mt-1.5 text-[length:var(--text-section)] leading-tight sm:text-[22px]">{title}</h2>
      <Details summary={summary}>{children}</Details>
    </Card>
  );
}

/* -------------------------------- shared -------------------------------- */

export function Details({
  summary,
  children,
}: {
  summary: string;
  children: React.ReactNode;
}) {
  return (
    <details className="ci-details">
      <summary className="ci-details__summary">
        {summary}
        <ChevronDown size={14} aria-hidden className="ci-details__chev" />
      </summary>
      <div className="ci-details__body">{children}</div>
    </details>
  );
}

export const CycleOverviewPanel = memo(CycleOverviewPanelImpl);

export const CycleBriefPanel = memo(CycleBriefPanelImpl);

export const PersonalPatternPanel = memo(PersonalPatternPanelImpl);

export const WhatChangedPanel = memo(WhatChangedPanelImpl);

export const CycleComparisonPanel = memo(CycleComparisonPanelImpl);

export const ModelNote = memo(ModelNoteImpl);
