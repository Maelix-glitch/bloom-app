import { memo } from "react";
/**
 * CycleHeatmap — the last twelve weeks as a grid, one cell per day, coloured
 * by the phase that day fell in. Days with more logged detail read brighter.
 *
 * It gives the page a sense of time passing: you can see the rhythm of
 * someone's month rather than reading it off a number.
 */

import { placeDate, type DayLog } from "@/lib/cycle/dayLogs";
import { diffDays, formatDate, type CycleAnalysis } from "@/lib/cycle/predict";

const WEEKS = 12;
const DAY_LABELS = ["Mon", "", "Wed", "", "Fri", "", "Sun"];

function observationCount(day: DayLog | undefined): number {
  if (!day) return 0;
  let n = 0;
  if (day.flow) n += 1;
  if ((day.symptoms ?? []).length > 0) n += 1;
  if (day.mood) n += 1;
  if (typeof day.energy === "number") n += 1;
  if (typeof day.pain === "number") n += 1;
  if (typeof day.sleep === "number") n += 1;
  if (typeof day.temperature === "number") n += 1;
  if (day.mucus) n += 1;
  if (day.lh) n += 1;
  if (day.notes) n += 1;
  return n;
}

/** Monday of the week containing `key`. */
function weekStart(key: string): string {
  const dt = new Date(`${key}T00:00:00Z`);
  const dow = (dt.getUTCDay() + 6) % 7; // Monday = 0
  dt.setUTCDate(dt.getUTCDate() - dow);
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(
    dt.getUTCDate(),
  ).padStart(2, "0")}`;
}

function CycleHeatmapImpl({
  days,
  analysis,
  compact = false,
  onSelectDay,
}: {
  days: DayLog[];
  analysis: CycleAnalysis;
  compact?: boolean;
  /** When given, every past-or-today cell is a button that opens that day in the log. */
  onSelectDay?: ((date: string) => void) | undefined;
}) {
  if (analysis.entryCount === 0) {
    return (
      <p className="text-[length:var(--text-support)] ci-muted">
        Log a period and the last twelve weeks start filling in here.
      </p>
    );
  }

  const byDate = new Map(days.map((d) => [d.date, d]));
  const end = weekStart(analysis.today);
  const gridStart = weekStart(
    new Date(new Date(`${end}T00:00:00Z`).getTime() - (WEEKS - 1) * 7 * 86_400_000)
      .toISOString()
      .slice(0, 10),
  );

  const cells: { date: string; day: DayLog | undefined; phase: string | null; count: number }[] =
    [];
  const totalDays = diffDays(gridStart, end) + 7;
  for (let i = 0; i < totalDays; i += 1) {
    const date = new Date(new Date(`${gridStart}T00:00:00Z`).getTime() + i * 86_400_000)
      .toISOString()
      .slice(0, 10);
    const day = byDate.get(date);
    const place = placeDate(analysis, date);
    cells.push({
      date,
      day,
      phase: place?.phase ?? null,
      count: observationCount(day),
    });
  }

  const logged = cells.filter((c) => c.day).length;

  return (
    <div>
      <div className="flex gap-[var(--space-2)]">
        <div className="flex flex-col justify-between py-[var(--space-1)] pr-[var(--space-1)]">
          {DAY_LABELS.map((label, i) => (
            <span key={i} className="h-[13px] text-[length:var(--text-micro)] leading-[var(--leading-meta)] ci-muted">
              {label}
            </span>
          ))}
        </div>
        <div
          className="grid flex-1 gap-[var(--space-1)]"
          style={{ gridTemplateColumns: `repeat(${totalDays / 7}, minmax(0, 1fr))` }}
          role={onSelectDay ? "group" : "img"}
          aria-label={`The last ${WEEKS} weeks: ${logged} days logged. Cells are coloured by the phase each day fell in.${
            onSelectDay ? " Tap a day to log it." : ""
          }`}
        >
          {cells.map((cell) => {
            const intensity = cell.count === 0 ? 0 : Math.min(1, 0.35 + cell.count * 0.16);
            const style = {
              background: cell.day
                ? `color-mix(in oklab, var(--ci-${cell.phase ?? "follicular"}) ${Math.round(25 + intensity * 70)}%, transparent)`
                : "var(--ci-surface-2)",
              outline:
                cell.date === analysis.today
                  ? "1px solid var(--ci-text)"
                  : cell.day
                    ? `1px solid color-mix(in oklab, var(--ci-${cell.phase ?? "follicular"}) 35%, transparent)`
                    : "none",
            };
            const label = describe(cell, analysis);
            /* tap a day to log it — "I bled last Tuesday" without hunting for the date input */
            if (onSelectDay && cell.date <= analysis.today) {
              return (
                <button
                  key={cell.date}
                  type="button"
                  title={`${label}, tap to log this day`}
                  aria-label={`${label}. Log this day.`}
                  onClick={() => onSelectDay(cell.date)}
                  className="h-[13px] cursor-pointer rounded-[var(--radius-control)] border-0 p-0 transition-transform hover:scale-[1.35] focus-visible:scale-[1.35] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ci-text)]"
                  style={style}
                  data-testid={`cycle-heat-${cell.date}`}
                />
              );
            }
            return (
              <span
                key={cell.date}
                title={label}
                className="h-[13px] rounded-[var(--radius-control)]"
                style={style}
              />
            );
          })}
        </div>
      </div>

      {!compact ? (
        <div className="mt-[var(--space-3)] flex flex-wrap items-center gap-x-[var(--space-4)] gap-y-[var(--space-2)] text-[length:var(--text-meta)] ci-muted">
          <span className="flex items-center gap-[var(--space-2)]">
            <span
              className="h-2.5 w-2.5 rounded-[var(--radius-control)]"
              style={{ background: "var(--ci-surface-2)" }}
            />
            not logged
          </span>
          {(["menstrual", "follicular", "ovulation", "luteal"] as const).map((phase) => (
            <span key={phase} className="flex items-center gap-[var(--space-2)]">
              <span
                className="h-2.5 w-2.5 rounded-[var(--radius-control)]"
                style={{ background: `var(--ci-${phase})`, opacity: 0.85 }}
              />
              {phase}
            </span>
          ))}
          <span className="ml-auto">{logged} days logged in 12 weeks</span>
        </div>
      ) : null}
    </div>
  );
}

function describe(
  cell: { date: string; day: DayLog | undefined; phase: string | null; count: number },
  analysis: CycleAnalysis,
): string {
  if (!cell.day) {
    return `${formatDate(cell.date)} · ${cell.phase ?? "unplaced"} · nothing logged`;
  }
  const parts: string[] = [];
  if (cell.day.flow) parts.push(`${cell.day.flow} flow`);
  if ((cell.day.symptoms ?? []).length > 0) parts.push((cell.day.symptoms ?? []).join(", "));
  if (cell.day.mood) parts.push(`${cell.day.mood} mood`);
  if (typeof cell.day.pain === "number") parts.push(`pain ${cell.day.pain}`);
  if (typeof cell.day.sleep === "number") parts.push(`${cell.day.sleep}h sleep`);
  const place = placeDate(analysis, cell.date);
  const head = `${formatDate(cell.date)} · day ${place?.cycleDay ?? "?"} · ${cell.phase ?? "?"}`;
  return parts.length > 0 ? `${head} - ${parts.join(" · ")}` : `${head}, logged`;
}

export const CycleHeatmap = memo(CycleHeatmapImpl);
