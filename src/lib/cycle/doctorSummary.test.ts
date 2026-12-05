import { describe, expect, it } from "vitest";

import { analyzeCycle, type PeriodLog } from "./predict";
import type { DayLog } from "./dayLogs";
import { buildDoctorReportExtras, buildDoctorSummary, doctorReportId } from "./doctorSummary";

/**
 * The doctor summary (Wave C13): twelve months of logged history — dates,
 * lengths, symptoms, and the stretches left out of the averages, with the
 * reason recorded at the time. Nothing older than the window is printed.
 */

const TODAY = "2026-11-19";
const logs: PeriodLog[] = [
  { id: "old", start: "2025-10-01", end: "2025-10-05", flow: "medium", notes: null },
  { id: "a", start: "2026-09-21", end: "2026-09-25", flow: "medium", notes: null },
  { id: "b", start: "2026-10-19", end: "2026-10-23", flow: "heavy", notes: null, excluded: true },
  { id: "c", start: "2026-11-16", end: null, flow: null, notes: null },
];
const days: DayLog[] = [
  { date: "2026-09-22", symptoms: ["cramps"] },
  { date: "2026-10-20", symptoms: ["cramps", "acne"] },
  { date: "2025-10-02", symptoms: ["headache"] }, // outside the window
];

describe("buildDoctorSummary", () => {
  const summary = buildDoctorSummary({
    logs,
    days,
    analysis: analyzeCycle(logs, TODAY),
    today: TODAY,
  });

  it("prints only the last twelve months, oldest first", () => {
    expect(summary.rows.map((r) => r.start)).toEqual(["2026-09-21", "2026-10-19", "2026-11-16"]);
  });

  it("carries dates, bleed length, cycle length and the exclusion mark", () => {
    const [a, b, c] = summary.rows;
    expect(a).toMatchObject({ bleedDays: 5, cycleDays: 28, flow: "medium", excluded: false });
    expect(b).toMatchObject({ bleedDays: 5, cycleDays: 28, excluded: true });
    expect(c).toMatchObject({ bleedDays: null, cycleDays: null, endLabel: null });
  });

  it("counts symptom days inside the window only", () => {
    expect(summary.topSymptoms).toEqual([
      { symptom: "cramps", days: 2 },
      { symptom: "acne", days: 1 },
    ]);
  });
});

describe("buildDoctorReportExtras — the M-316 report parts", () => {
  const rlogs: PeriodLog[] = [
    { id: "a", start: "2026-09-01", end: "2026-09-05", flow: "medium", notes: "felt fine" },
    { id: "b", start: "2026-09-29", end: "2026-10-03", flow: "heavy", notes: null },
    { id: "c", start: "2026-10-30", end: "2026-11-03", flow: "medium", notes: null },
  ];
  const rdays: DayLog[] = [
    { date: "2026-09-02", flow: "heavy", clots: true, symptoms: ["cramps"], symptomSeverity: { cramps: 3 }, pain: 4 },
    { date: "2026-09-03", flow: "medium", symptoms: ["cramps"], symptomSeverity: { cramps: 2 }, pain: 2, notes: "slept badly" },
    { date: "2026-10-01", flow: "light", symptoms: ["headache"] },
  ];
  const extras = buildDoctorReportExtras({ logs: rlogs, days: rdays, today: "2026-11-19" });

  it("tallies flow as logged, skipping 'none', and counts clot days", () => {
    expect(extras.flowTallies).toEqual([
      { label: "light", days: 1 },
      { label: "medium", days: 1 },
      { label: "heavy", days: 1 },
    ]);
    expect(extras.clotDays).toBe(1);
  });

  it("averages severity only where she recorded one", () => {
    const cramps = extras.symptomSeverity.find((s) => s.symptom === "cramps");
    expect(cramps).toEqual({ symptom: "cramps", days: 2, averageSeverity: 2.5 });
    const headache = extras.symptomSeverity.find((s) => s.symptom === "headache");
    expect(headache?.averageSeverity).toBeNull();
    expect(extras.pain).toEqual({ days: 2, average: 3 });
  });

  it("lands each prediction against the estimate the record supported", () => {
    /* intervals: 28 then 31. Start b: only one prior interval (28) → the
       estimate needs at least one interval before it, so b has none from
       zero intervals... b's estimate uses intervals before b = [28]? No:
       intervals before b is empty (b is the second start), so only c lands:
       estimate = b.start + mean(28) = 2026-10-27, actual 2026-10-30 → +3. */
    expect(extras.landings).toHaveLength(1);
    expect(extras.landings[0]?.start).toBe("2026-10-30");
    expect(extras.landings[0]?.deltaDays).toBe(3);
    expect(extras.landings[0]?.sentence).toContain("3 days after the estimated date");
  });

  it("collects her notes from periods and days, in date order", () => {
    expect(extras.notes.map((n) => n.text)).toEqual(["felt fine", "slept badly"]);
  });

  it("the report ID is deterministic and shaped BVII-<date>-<hash>", () => {
    const id = doctorReportId("Grace", "2025-11-19", "2026-11-19");
    expect(id).toMatch(/^BVII-20261119-[0-9A-Z]{6}$/);
    expect(doctorReportId("Grace", "2025-11-19", "2026-11-19")).toBe(id);
    expect(doctorReportId("Other", "2025-11-19", "2026-11-19")).not.toBe(id);
  });
});
