import {
  addDays,
  diffDays,
  formatDate,
  type CycleAnalysis,
  type PeriodLog,
} from "./predict";
import type { DayLog } from "./dayLogs";

/**
 * The doctor summary (Wave C13) — one printable page of the last twelve
 * months, built only from the record: dates, lengths, flow, the symptoms
 * most logged, and the stretches Bloom left out of the averages (with the
 * reason it recorded at the time). No predictions are printed as facts —
 * the summary is the history, which is what an appointment needs.
 */

export interface DoctorPeriodRow {
  start: string;
  startLabel: string;
  endLabel: string | null;
  bleedDays: number | null;
  /** Days from this start to the next start; null for the latest period. */
  cycleDays: number | null;
  flow: string | null;
  excluded: boolean;
  notes: string | null;
}

export interface DoctorSummary {
  fromLabel: string;
  toLabel: string;
  rows: DoctorPeriodRow[];
  stats: { label: string; value: string }[];
  topSymptoms: { symptom: string; days: number }[];
  deviations: string[];
}

/**
 * The selectable parts of the full doctor report (M-316). She ticks which
 * parts go in; the report prints exactly those, in this order.
 */
export type DoctorPart =
  | "history"
  | "flow"
  | "symptoms"
  | "predictions"
  | "pattern"
  | "notes";

export const DOCTOR_PARTS: { id: DoctorPart; label: string }[] = [
  { id: "history", label: "Cycle history table" },
  { id: "flow", label: "Period and flow record" },
  { id: "symptoms", label: "Symptoms and severity patterns" },
  { id: "predictions", label: "Predictions and how they landed" },
  { id: "pattern", label: "Usual pattern" },
  { id: "notes", label: "Notes" },
];

export function isDoctorPart(v: string): v is DoctorPart {
  return DOCTOR_PARTS.some((p) => p.id === v);
}

/** One past period against the estimate the record supported before it. */
export interface PredictionLanding {
  start: string;
  startLabel: string;
  estimatedLabel: string;
  /** Actual minus estimated, in days: positive = started later. */
  deltaDays: number;
  sentence: string;
}

/** Symptom severity as logged, per symptom (M-316 report part). */
export interface SymptomSeverityRow {
  symptom: string;
  days: number;
  /** Mean of the severities she recorded for it, 1–3 as logged; null when
   *  she logged the symptom without a severity. */
  averageSeverity: number | null;
}

export interface DoctorReportExtras {
  /** Flow tallies across the window's day logs. */
  flowTallies: { label: string; days: number }[];
  clotDays: number;
  symptomSeverity: SymptomSeverityRow[];
  /** Pain scores as logged: days counted + mean where present. */
  pain: { days: number; average: number | null };
  landings: PredictionLanding[];
  /** Her own words: period notes and day notes, dated, in order. */
  notes: { date: string; dateLabel: string; text: string }[];
}

/**
 * The extra report parts (M-316), all read off the same record the
 * summary uses. The "predictions" part is reconstructed honestly: for
 * each period start, the estimate is the start the cycles recorded
 * BEFORE it pointed to (previous start + the mean of the intervals
 * before it) — the same basis the engine uses — set against the day the
 * period actually began. Nothing here claims Bloom showed that exact
 * figure at the time; the report words it as what the record supports.
 */
export function buildDoctorReportExtras(input: {
  logs: readonly PeriodLog[];
  days: readonly DayLog[];
  today: string;
}): DoctorReportExtras {
  const { today } = input;
  const from = addDays(today, -365);
  const sorted = input.logs
    .slice()
    .filter((l) => l.excluded !== true)
    .sort((a, b) => a.start.localeCompare(b.start));

  const flowCounts = new Map<string, number>();
  let clotDays = 0;
  const sevBySymptom = new Map<string, { days: number; sevSum: number; sevCount: number }>();
  let painDays = 0;
  let painSum = 0;
  const notes: DoctorReportExtras["notes"] = [];

  for (const d of input.days) {
    if (d.date < from) continue;
    if (d.flow && d.flow !== "none") flowCounts.set(d.flow, (flowCounts.get(d.flow) ?? 0) + 1);
    if (d.clots === true) clotDays += 1;
    for (const s of d.symptoms ?? []) {
      const row = sevBySymptom.get(s) ?? { days: 0, sevSum: 0, sevCount: 0 };
      row.days += 1;
      const sev = d.symptomSeverity?.[s];
      if (typeof sev === "number") {
        row.sevSum += sev;
        row.sevCount += 1;
      }
      sevBySymptom.set(s, row);
    }
    if (typeof d.pain === "number") {
      painDays += 1;
      painSum += d.pain;
    }
    if (d.notes && d.notes.trim() !== "") {
      notes.push({ date: d.date, dateLabel: formatDate(d.date), text: d.notes.trim() });
    }
  }
  for (const log of sorted) {
    if (log.start < from) continue;
    if (log.notes && log.notes.trim() !== "") {
      notes.push({
        date: log.start,
        dateLabel: formatDate(log.start),
        text: log.notes.trim(),
      });
    }
  }
  notes.sort((a, b) => a.date.localeCompare(b.date));

  const FLOW_ORDER = ["spotting", "light", "medium", "heavy"];
  const flowTallies = [...flowCounts.entries()]
    .map(([label, days]) => ({ label, days }))
    .sort(
      (a, b) =>
        FLOW_ORDER.indexOf(a.label) - FLOW_ORDER.indexOf(b.label) ||
        a.label.localeCompare(b.label),
    );

  const symptomSeverity = [...sevBySymptom.entries()]
    .map(([symptom, r]) => ({
      symptom,
      days: r.days,
      averageSeverity: r.sevCount > 0 ? Math.round((r.sevSum / r.sevCount) * 10) / 10 : null,
    }))
    .sort((a, b) => b.days - a.days || a.symptom.localeCompare(b.symptom))
    .slice(0, 8);

  const landings: PredictionLanding[] = [];
  for (let i = 1; i < sorted.length; i++) {
    const prev = sorted[i - 1]!;
    const cur = sorted[i]!;
    const intervals: number[] = [];
    for (let j = 1; j <= i - 1; j++) {
      intervals.push(diffDays(sorted[j - 1]!.start, sorted[j]!.start));
    }
    if (intervals.length === 0) continue;
    const mean = intervals.reduce((a, b) => a + b, 0) / intervals.length;
    const estimated = addDays(prev.start, Math.round(mean));
    const delta = diffDays(estimated, cur.start);
    const sentence =
      delta === 0
        ? `The period beginning ${formatDate(cur.start)} started on the estimated date.`
        : delta > 0
          ? `The period beginning ${formatDate(cur.start)} started ${delta} ${delta === 1 ? "day" : "days"} after the estimated date (${formatDate(estimated)}).`
          : `The period beginning ${formatDate(cur.start)} started ${-delta} ${delta === -1 ? "day" : "days"} before the estimated date (${formatDate(estimated)}).`;
    landings.push({
      start: cur.start,
      startLabel: formatDate(cur.start),
      estimatedLabel: formatDate(estimated),
      deltaDays: delta,
      sentence,
    });
  }

  return {
    flowTallies,
    clotDays,
    symptomSeverity,
    pain: {
      days: painDays,
      average: painDays > 0 ? Math.round((painSum / painDays) * 10) / 10 : null,
    },
    landings: landings.filter((l) => l.start >= from),
    notes,
  };
}

/**
 * A deterministic report ID: BVII-<yyyymmdd>-<short hash of the name and
 * the data range>. The same record on the same day yields the same ID,
 * so a printed copy can be matched back to its generation.
 */
export function doctorReportId(name: string, fromKey: string, toKey: string): string {
  const seed = `${name}|${fromKey}|${toKey}`;
  let h = 5381;
  for (let i = 0; i < seed.length; i++) h = ((h * 33) ^ seed.charCodeAt(i)) >>> 0;
  const short = h.toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
  return `BVII-${toKey.replace(/-/g, "")}-${short}`;
}

export function buildDoctorSummary(input: {
  logs: readonly PeriodLog[];
  days: readonly DayLog[];
  analysis: CycleAnalysis;
  today: string;
}): DoctorSummary {
  const { analysis, today } = input;
  const from = addDays(today, -365);
  const sorted = input.logs.slice().sort((a, b) => a.start.localeCompare(b.start));
  const inWindow = sorted.filter((l) => l.start >= from);

  const rows: DoctorPeriodRow[] = inWindow.map((log) => {
    const next = sorted[sorted.indexOf(log) + 1] ?? null;
    return {
      start: log.start,
      startLabel: formatDate(log.start),
      endLabel: log.end ? formatDate(log.end) : null,
      bleedDays: log.end ? diffDays(log.start, log.end) + 1 : null,
      cycleDays: next ? diffDays(log.start, next.start) : null,
      flow: log.flow ?? null,
      excluded: log.excluded === true,
      notes: log.notes ?? null,
    };
  });

  const { stats } = analysis;
  const statRows: { label: string; value: string }[] = [
    {
      label: "Cycles logged (12 months)",
      value: String(rows.length),
    },
    {
      label: "Typical cycle length",
      value:
        analysis.averageLength !== null
          ? `${Math.round(analysis.averageLength)} days`
          : "Not enough data",
    },
    {
      label: "Shortest, longest counted cycle",
      value:
        stats.shortest !== null && stats.longest !== null
          ? `${stats.shortest} - ${stats.longest} days`
          : "-",
    },
    {
      label: "Typical period length",
      value: stats.averageBleed !== null ? `${Math.round(stats.averageBleed)} days` : "-",
    },
  ];
  if (stats.excludedCycles > 0) {
    statRows.push({
      label: "Cycles excluded from averages (kept in history)",
      value: String(stats.excludedCycles),
    });
  }

  const symptomDays = new Map<string, number>();
  for (const d of input.days) {
    if (d.date < from) continue;
    for (const s of d.symptoms ?? []) symptomDays.set(s, (symptomDays.get(s) ?? 0) + 1);
  }
  const topSymptoms = [...symptomDays.entries()]
    .map(([symptom, days]) => ({ symptom, days }))
    .sort((a, b) => b.days - a.days || a.symptom.localeCompare(b.symptom))
    .slice(0, 6);

  const deviations = analysis.gaps
    .filter((g) => !g.plausible && g.fromStart >= from && g.reason !== null)
    .map(
      (g) =>
        `${formatDate(g.fromStart)} → ${formatDate(g.toStart)}: ${g.days} days. ${g.reason}`,
    );

  return {
    fromLabel: formatDate(from),
    toLabel: formatDate(today),
    rows,
    stats: statRows,
    topSymptoms,
    deviations,
  };
}
