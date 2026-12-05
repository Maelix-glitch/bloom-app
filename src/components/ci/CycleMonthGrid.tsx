/**
 * CycleMonthGrid (M-316) — a true month grid for the Calendar tab, ADDED
 * above the dial/wave/heatmap (nothing removed). Built from the same
 * analysis + day logs as every other view, so it cannot disagree with
 * them:
 *
 *   · period days — solid menstrual colour (from the logged periods)
 *   · fertile days — hollow (the engine's fertile window, an estimate)
 *   · next-period window — dashed outline, its centre day solid-filled
 *   · a cycle set aside (every start in it excluded) — struck through
 *   · today — ringed
 *
 * Weeks start on Monday. Tapping a day hands it to the day log, exactly
 * like the heatmap.
 */

import { memo, useMemo } from "react";

import {
  addDays,
  diffDays,
  type CycleAnalysis,
  type PeriodLog,
} from "@/lib/cycle/predict";
import type { DayLog } from "@/lib/cycle/dayLogs";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

function monthStartOf(key: string): string {
  return `${key.slice(0, 8)}01`;
}

function CycleMonthGridImpl({
  analysis,
  logs,
  days,
  today,
  onSelectDay,
}: {
  analysis: CycleAnalysis;
  logs: readonly PeriodLog[];
  days: readonly DayLog[];
  today: string;
  onSelectDay?: ((date: string) => void) | undefined;
}) {
  const cells = useMemo(() => {
    const first = monthStartOf(today);
    /* Monday-based offset of the 1st (Mon=0 … Sun=6). */
    const dow = (new Date(`${first}T12:00:00`).getDay() + 6) % 7;
    const gridStart = addDays(first, -dow);
    const month = first.slice(0, 7);

    const bleedDays = new Set<string>();
    const excludedStarts = new Set<string>();
    for (const log of logs) {
      if (log.excluded === true) excludedStarts.add(log.start);
      if (!log.end) {
        bleedDays.add(log.start);
        continue;
      }
      const n = diffDays(log.start, log.end);
      for (let i = 0; i <= n; i++) bleedDays.add(addDays(log.start, i));
    }
    const loggedDays = new Set(days.map((d) => d.date));
    const fertile =
      analysis.fertileStart && analysis.fertileEnd
        ? { from: analysis.fertileStart, to: analysis.fertileEnd }
        : null;
    const win = analysis.nextWindow;
    const centre = analysis.nextStart;

    return Array.from({ length: 42 }, (_, i) => {
      const date = addDays(gridStart, i);
      const inMonth = date.slice(0, 7) === month;
      const isPeriod = bleedDays.has(date);
      const isFertile = fertile !== null && date >= fertile.from && date <= fertile.to;
      const inWindow = win !== null && date >= win.from && date <= win.to;
      const isCentre = centre !== null && date === centre;
      const struck = excludedStarts.has(date);
      return {
        date,
        day: Number(date.slice(8, 10)),
        inMonth,
        isPeriod,
        isFertile,
        inWindow,
        isCentre,
        struck,
        hasLog: loggedDays.has(date),
        isToday: date === today,
      };
    });
  }, [analysis, logs, days, today]);

  const monthLabel = new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
  }).format(new Date(`${today}T12:00:00`));

  return (
    <div data-testid="cycle-month-grid">
      <div className="ci-month__weekdays" aria-hidden="true">
        {WEEKDAYS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="ci-month__grid" role="grid" aria-label={`Calendar for ${monthLabel}`}>
        {cells.map((c) => {
          const cls = [
            "ci-month__cell",
            c.inMonth ? "" : "ci-month__cell--out",
            c.isPeriod ? "ci-month__cell--period" : "",
            c.isFertile && !c.isPeriod ? "ci-month__cell--fertile" : "",
            c.inWindow ? "ci-month__cell--band" : "",
            c.isCentre ? "ci-month__cell--centre" : "",
            c.struck ? "ci-month__cell--struck" : "",
            c.isToday ? "ci-month__cell--today" : "",
          ]
            .filter(Boolean)
            .join(" ");
          const label = `${c.date}${c.isPeriod ? ", period day" : ""}${
            c.isFertile && !c.isPeriod ? ", fertile window estimate" : ""
          }${c.inWindow ? ", next period estimate window" : ""}${c.isToday ? ", today" : ""}`;
          return onSelectDay ? (
            <button
              key={c.date}
              type="button"
              className={cls}
              aria-label={label}
              onClick={() => onSelectDay(c.date)}
            >
              {c.day}
              {c.hasLog && !c.isPeriod ? <span className="ci-month__dot" aria-hidden="true" /> : null}
            </button>
          ) : (
            <span key={c.date} className={cls} role="gridcell" aria-label={label}>
              {c.day}
              {c.hasLog && !c.isPeriod ? <span className="ci-month__dot" aria-hidden="true" /> : null}
            </span>
          );
        })}
      </div>
      <p className="mt-2 text-[length:var(--text-caption)] leading-relaxed ci-muted">
        Solid days are logged period days. Hollow days are the fertile estimate; the dashed
        stretch is the next-period estimate, its filled day the most likely.
      </p>
    </div>
  );
}

export const CycleMonthGrid = memo(CycleMonthGridImpl);
