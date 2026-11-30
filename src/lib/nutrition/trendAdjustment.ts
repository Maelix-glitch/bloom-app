/**
 * Nutrition — the weight-trend proposal (M-268, Grand Phase
 * targets pass).
 *
 * The SECOND source for the existing target-adjustment machinery
 * (targetAdjustment.ts): Adaptation V2's expenditure estimate
 * reads the person's logged intake, which needs ten complete
 * logged days before it can speak. A person who weighs in but
 * logs loosely had no re-anchoring at all — their target stayed
 * whatever the equation said on day one, while the evidence is
 * plain that equation targets drift from the person: Mifflin-St
 * Jeor misses by more than 10% for roughly a fifth to a third of
 * adults (Frankenfield et al. 2005), and expenditure itself moves
 * as weight changes (Leibel et al., NEJM 1995; Hall et al., Lancet
 * 2011). This module reads the weigh-in record alone and proposes
 * the same confirm-first adjustment through the same stored
 * record — it builds NO parallel system: the proposal lands in
 * health.targetAdjustment.v1 via confirmTargetAdjustment, rides
 * the plan through targetAdjustmentKcal, and clears the same way.
 *
 * The reading, kept deliberately plain:
 *   - LOSE and GAIN only. Recomposition is judged over ~12-week
 *     windows by waist and strength, and maintenance has no pace
 *     to miss — neither ever gets a trend proposal.
 *   - The window is the weigh-ins within 35 days back from the
 *     latest one (the expenditure estimate's own span discipline),
 *     and it needs at least 4 entries spanning at least 14 days.
 *   - The trend is first-to-last over the window — the house
 *     method (the Twin's weightTrendFor and the expenditure
 *     estimate both read a record this way; one method, honestly
 *     labelled an estimate, never a fitted measurement).
 *   - implied error (kcal/day) = (expected − actual) kg/week ×
 *     1,100, where 1,100 = 7,700 kcal per kg ÷ 7 days (the same
 *     energy constant the engine uses everywhere, imported, not
 *     restated). A gap of 75 kcal/day or less is noise — no
 *     proposal. The proposed step is the implied error clamped to
 *     ±200 kcal: one proposal never swings a target further, and
 *     the trend is re-read as new weigh-ins land, so a real gap
 *     closes over successive confirmations.
 *   - The expectation compared against is the DELIVERED pace
 *     (BodyTargets.expectedRateKgPerWeek — what the floored target
 *     was actually built to do), never the pace the person asked
 *     for: judging the record against a promise the floor already
 *     broke would propose corrections for the floor, not the body.
 *
 * Everything here is an estimate from a short, noisy record, and
 * the proposal copy (reasons.ts trendProposalCopy) says exactly
 * that. Nothing applies without the person's tap.
 */

import type { WeighIn } from "@/lib/health/body";
import { ENERGY_KCAL_PER_KG } from "./expenditure";

/** At least this many weigh-ins before a trend is a trend. */
export const TREND_MIN_POINTS = 4;
/** The window must span at least this many days. */
export const TREND_MIN_SPAN_DAYS = 14;
/** Weigh-ins older than this (back from the latest) are history,
 *  not trend — the expenditure estimate's span cap, shared. */
export const TREND_MAX_SPAN_DAYS = 35;
/** An implied error at or under this many kcal/day is noise. */
export const TREND_TOLERANCE_KCAL_PER_DAY = 75;
/** One proposal never moves a target further than this. */
export const TREND_MAX_STEP_KCAL = 200;
/** kcal/day per kg/week of pace gap: the engine's own energy
 *  constant restated per week (7,700 ÷ 7). */
export const TREND_KCAL_PER_KG_WEEK = ENERGY_KCAL_PER_KG / 7;

export interface TrendProposal {
  /** Weigh-ins inside the window the trend was read from. */
  points: number;
  spanDays: number;
  fromDate: string;
  toDate: string;
  /** Signed kg over the window (negative = lost). */
  weightChangeKg: number;
  /** Signed kg per week the weigh-ins actually show. */
  actualKgPerWeek: number;
  /** Signed kg per week the current target was built to deliver. */
  expectedKgPerWeek: number;
  /** The signed gap between the two, in kcal/day, before clamping. */
  impliedErrorKcal: number;
  /** The step proposed for the daily target, clamped to ±200. */
  proposedDeltaKcal: number;
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * The trend proposal for a record, or null when the record cannot
 * carry one: the goal has no pace to judge (maintain/recomp), the
 * target delivered no pace to expect (expectedRateKgPerWeek null),
 * the weigh-ins are too few or too close together, or the gap is
 * inside the noise tolerance.
 */
export function trendProposalFor(args: {
  weighIns: readonly WeighIn[];
  goal: "lose" | "gain" | "maintain" | "recomp" | "general_health" | null;
  /** The delivered pace from the resolved targets (signed as a
   *  magnitude: 0.5 means half a kilo a week toward the goal). */
  expectedRateKgPerWeek: number | null;
  today: string;
}): TrendProposal | null {
  if (args.goal !== "lose" && args.goal !== "gain") return null;
  if (args.expectedRateKgPerWeek === null || args.expectedRateKgPerWeek <= 0) return null;

  const points = args.weighIns
    .filter((w) => w.date <= args.today)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date));
  const last = points[points.length - 1];
  if (!last) return null;
  const windowed = points.filter(
    (w) => daysBetween(w.date, last.date) <= TREND_MAX_SPAN_DAYS,
  );
  if (windowed.length < TREND_MIN_POINTS) return null;
  const first = windowed[0]!;
  const spanDays = daysBetween(first.date, last.date);
  if (spanDays < TREND_MIN_SPAN_DAYS) return null;

  const weightChangeKg = round1(last.kg - first.kg);
  const actualKgPerWeek = round2((weightChangeKg / spanDays) * 7);
  const expectedKgPerWeek =
    args.goal === "lose" ? -args.expectedRateKgPerWeek : args.expectedRateKgPerWeek;
  const impliedErrorKcal = Math.round(
    (expectedKgPerWeek - actualKgPerWeek) * TREND_KCAL_PER_KG_WEEK,
  );
  if (Math.abs(impliedErrorKcal) <= TREND_TOLERANCE_KCAL_PER_DAY) return null;
  const proposedDeltaKcal = Math.max(
    -TREND_MAX_STEP_KCAL,
    Math.min(TREND_MAX_STEP_KCAL, impliedErrorKcal),
  );
  return {
    points: windowed.length,
    spanDays,
    fromDate: first.date,
    toDate: last.date,
    weightChangeKg,
    actualKgPerWeek,
    expectedKgPerWeek,
    impliedErrorKcal,
    proposedDeltaKcal,
  };
}
