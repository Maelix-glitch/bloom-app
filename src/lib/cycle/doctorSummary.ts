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
  /** The date the estimate was made — the previous recorded start. */
  madeLabel: string;
  madeKey: string;
  estimatedLabel: string;
  estimatedKey: string;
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
  /** The highest severity she recorded for it; null when none was. */
  maxSeverity: number | null;
  /** Every date she logged it, in order (ISO keys). */
  dates: string[];
}

/** One recorded episode's day-by-day flow, for the dossier's flow
 *  register (M-330): counts of each label she entered inside the
 *  episode window, and the span her entries cover. Labels only —
 *  never a measured volume. */
export interface FlowEpisode {
  start: string;
  startLabel: string;
  /** Last date with a flow entry in the window; null when none. */
  lastFlowLabel: string | null;
  /** Calendar days from the start to the last flow entry, inclusive. */
  spanDays: number | null;
  counts: { light: number; medium: number; heavy: number; spotting: number };
  daysWithEntry: number;
  /** The episode's dated entries, in order (the latest episode's
   *  day-by-day strip in the dossier). */
  strip: { date: string; dateLabel: string; flow: string }[];
}

export interface DoctorReportExtras {
  /** Flow tallies across the window's day logs. */
  flowTallies: { label: string; days: number }[];
  clotDays: number;
  symptomSeverity: SymptomSeverityRow[];
  /** Per-episode flow registers, chronological (M-330). */
  flowEpisodes: FlowEpisode[];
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
  const sevBySymptom = new Map<
    string,
    { days: number; sevSum: number; sevCount: number; max: number | null; dates: string[] }
  >();
  let painDays = 0;
  let painSum = 0;
  const notes: DoctorReportExtras["notes"] = [];

  for (const d of input.days) {
    if (d.date < from) continue;
    if (d.flow && d.flow !== "none") flowCounts.set(d.flow, (flowCounts.get(d.flow) ?? 0) + 1);
    if (d.clots === true) clotDays += 1;
    for (const s of d.symptoms ?? []) {
      const row = sevBySymptom.get(s) ?? { days: 0, sevSum: 0, sevCount: 0, max: null, dates: [] };
      row.days += 1;
      row.dates.push(d.date);
      const sev = d.symptomSeverity?.[s];
      if (typeof sev === "number") {
        row.sevSum += sev;
        row.sevCount += 1;
        row.max = row.max === null ? sev : Math.max(row.max, sev);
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
      maxSeverity: r.max,
      dates: r.dates.slice().sort(),
    }))
    .sort((a, b) => b.days - a.days || a.symptom.localeCompare(b.symptom))
    .slice(0, 8);

  /* Per-episode flow registers (M-330): each period's window runs to
     the next recorded start; the entries inside it are her day logs.
     Counts are of labels she entered — nothing here measures volume. */
  const flowEpisodes: FlowEpisode[] = sorted
    .filter((l) => l.start >= from)
    .map((log, i, arr) => {
      const nextStart = arr[i + 1]?.start ?? null;
      const entries = input.days
        .filter(
          (d) =>
            d.date >= log.start &&
            (nextStart === null || d.date < nextStart) &&
            d.flow &&
            d.flow !== "none",
        )
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date));
      const counts = { light: 0, medium: 0, heavy: 0, spotting: 0 };
      for (const e of entries) {
        if (e.flow === "light" || e.flow === "medium" || e.flow === "heavy" || e.flow === "spotting") {
          counts[e.flow] += 1;
        }
      }
      const last = entries[entries.length - 1] ?? null;
      return {
        start: log.start,
        startLabel: formatDate(log.start),
        lastFlowLabel: last ? formatDate(last.date) : null,
        spanDays: last ? diffDays(log.start, last.date) + 1 : null,
        counts,
        daysWithEntry: entries.length,
        strip: entries.map((e) => ({
          date: e.date,
          dateLabel: formatDate(e.date),
          flow: e.flow as string,
        })),
      };
    });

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
      madeLabel: formatDate(prev.start),
      madeKey: prev.start,
      estimatedLabel: formatDate(estimated),
      estimatedKey: estimated,
      deltaDays: delta,
      sentence,
    });
  }

  return {
    flowTallies,
    clotDays,
    symptomSeverity,
    flowEpisodes,
    pain: {
      days: painDays,
      average: painDays > 0 ? Math.round((painSum / painDays) * 10) / 10 : null,
    },
    landings: landings.filter((l) => l.start >= from),
    notes,
  };
}

/**
 * A deterministic report ID: BVII-MH-<yyyymmdd>-<short hash of the name
 * and the data range> (the M-330 dossier's document-control series —
 * the same generation as before, MH-prefixed). The same record on the
 * same day yields the same ID, so a printed copy can be matched back
 * to its generation.
 */
export function doctorReportId(name: string, fromKey: string, toKey: string): string {
  const seed = `${name}|${fromKey}|${toKey}`;
  let h = 5381;
  for (let i = 0; i < seed.length; i++) h = ((h * 33) ^ seed.charCodeAt(i)) >>> 0;
  const short = h.toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
  return `BVII-MH-${toKey.replace(/-/g, "")}-${short}`;
}

/**
 * Record integrity check (M-330): a REAL checksum computed from the
 * record contents at generation time — every period start/end, its
 * set-aside flag, and every day entry's flow, symptoms, severities,
 * pain, clots and note text. The same record always yields the same
 * value; any change to the record changes it. It shows the document
 * was generated from this record — nothing more; it is not a
 * clinical or cryptographic attestation.
 */
export function doctorRecordChecksum(
  logs: readonly PeriodLog[],
  days: readonly DayLog[],
): string {
  const parts: string[] = [];
  const sortedLogs = [...logs].sort((a, b) => a.start.localeCompare(b.start));
  for (const p of sortedLogs) {
    parts.push(`P:${p.start}>${p.end ?? ""}${p.excluded ? "!" : ""}`);
  }
  const sortedDays = [...days].sort((a, b) => a.date.localeCompare(b.date));
  for (const d of sortedDays) {
    const sym = [...(d.symptoms ?? [])].sort().join(",");
    const sev = Object.entries(d.symptomSeverity ?? {})
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}=${v}`)
      .join(",");
    parts.push(
      `D:${d.date}:${d.flow ?? ""}:${sym}:${sev}:${d.pain ?? ""}:${d.clots ? 1 : 0}:${d.notes ?? ""}`,
    );
  }
  let h = 0x811c9dc5;
  const s = parts.join("|");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
}

/** Start-to-start interval statistics over the non-excluded record
 *  (M-330): the dossier's chronology figures, computed from the same
 *  filtered starts the extras use — set-aside cycles never enter. */
export interface IntervalStats {
  values: number[];
  count: number;
  /** One decimal, as a number (28.2); null when there are no intervals. */
  mean: number | null;
  median: number | null;
  min: number | null;
  max: number | null;
}

export function buildIntervalStats(
  logs: readonly PeriodLog[],
  fromKey: string,
): IntervalStats {
  const starts = logs
    .slice()
    .filter((l) => l.excluded !== true && l.start >= fromKey)
    .sort((a, b) => a.start.localeCompare(b.start));
  const values: number[] = [];
  for (let i = 1; i < starts.length; i++) {
    values.push(diffDays(starts[i - 1]!.start, starts[i]!.start));
  }
  if (values.length === 0) {
    return { values, count: 0, mean: null, median: null, min: null, max: null };
  }
  const sorted = values.slice().sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median =
    sorted.length % 2 === 1 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
  return {
    values,
    count: values.length,
    mean: Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 10) / 10,
    median,
    min: sorted[0]!,
    max: sorted[sorted.length - 1]!,
  };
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
