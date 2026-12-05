/**
 * CycleHero (M-316) — the page's opening surface, built to Prototype S.
 *
 * The dedicated artwork fills the hero; the day state and the next-period
 * estimate read over its dark lower half. The estimate is DRAWN, not just
 * dated: a hatched band from the window's first day to its last, with the
 * most likely day marked inside it — "drawn as a stretch, not a date".
 * In "best" display mode the centre date leads the wording ("most likely
 * <date>") and the band is still drawn beneath it; the single date is
 * never shown bare (S-COPY-1 H-1).
 *
 * The hero carries no status line of any kind — the record keeps itself
 * up to date quietly, off-page (owner order, M-316). First-run and
 * predictions-off/paused states keep the artwork and go quiet: no band,
 * no estimate tag, nothing invented.
 */

import { memo } from "react";

import { heroArtFor } from "./cycleArtwork";
import {
  addDays,
  diffDays,
  formatDateShort,
  type CycleAnalysis,
} from "@/lib/cycle/predict";

function fullDateLine(key: string): string {
  const d = new Date(`${key}T12:00:00`);
  const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "long" }).format(d);
  const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long" }).format(d);
  return `${weekday} · ${day}`;
}

function shortDay(key: string): string {
  const d = new Date(`${key}T12:00:00`);
  const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "short" }).format(d);
  return `${weekday} ${d.getDate()}`;
}

function CycleHeroImpl({
  analysis,
  theme,
  today,
  expecting,
  quietReason,
  predictionDisplay = "ranges",
}: {
  analysis: CycleAnalysis;
  theme: string;
  today: string;
  /** Tracking with predictions shown — the only state with a band. */
  expecting: boolean;
  /** Why the hero is quiet when it is: "off" (predictions hidden) or "paused". */
  quietReason?: "off" | "paused" | undefined;
  predictionDisplay?: "ranges" | "best" | undefined;
}) {
  const last = analysis.logs.length > 0 ? analysis.logs[analysis.logs.length - 1] : null;
  const win = expecting ? analysis.nextWindow : null;
  const centre = expecting ? analysis.nextStart : null;

  /* The band's scale: the window padded by two days each side, so the
     first and last labels never sit on the track's very edge. */
  let band: { fillLeft: number; fillWidth: number; pointLeft: number } | null = null;
  if (win && centre) {
    const scaleFrom = addDays(win.from, -2);
    const scaleTo = addDays(win.to, 2);
    const span = Math.max(1, diffDays(scaleFrom, scaleTo));
    band = {
      fillLeft: (diffDays(scaleFrom, win.from) / span) * 100,
      fillWidth: Math.max(4, (diffDays(win.from, win.to) / span) * 100),
      pointLeft: (diffDays(scaleFrom, centre) / span) * 100,
    };
  }

  return (
    <header className="ci-hero" data-testid="cycle-hero">
      <img className="ci-hero__art" src={heroArtFor(theme)} alt="" aria-hidden="true" />
      <div className="ci-hero__wash" aria-hidden="true" />
      <div className="ci-hero__scrim" aria-hidden="true" />
      <div className="ci-hero__state">
        <p className="ci-hero__date">{fullDateLine(today)}</p>

        {analysis.entryCount === 0 ? (
          <>
            <h1 className="ci-hero__day">Your cycle, when you log it</h1>
            <p className="ci-hero__phase">
              No period logged yet. The estimates begin from your own record, not from an
              average.
            </p>
          </>
        ) : expecting && analysis.cycleDay !== null ? (
          <>
            <h1 className="ci-hero__day">Day {analysis.cycleDay}</h1>
            <p className="ci-hero__phase">
              {analysis.phaseLabel}
              <span className="ci-tag-est">Estimate</span>
            </p>
          </>
        ) : (
          <>
            <h1 className="ci-hero__day">
              {quietReason === "paused" ? "Predictions paused" : "Estimates hidden"}
            </h1>
            <p className="ci-hero__phase">
              {quietReason === "paused"
                ? "Nothing is due and nothing is late. Your record is kept below."
                : "Logging works exactly as before. Bloom just isn't showing dates."}
            </p>
          </>
        )}

        {win && centre && band ? (
          <div className="ci-hero__next">
            <p className="ci-hero__next-label">Next period</p>
            <p className="ci-hero__next-when">
              {predictionDisplay === "best" ? (
                <>
                  most likely {formatDateShort(centre)}
                  <span className="ci-tag-est">Estimate</span>
                </>
              ) : (
                <>around {formatDateShort(centre)}</>
              )}
            </p>
            <div
              className="ci-band"
              role="img"
              aria-label={`Estimate band from ${formatDateShort(win.from)} to ${formatDateShort(win.to)}, most likely ${formatDateShort(centre)}`}
            >
              <div className="ci-band__track">
                <div
                  className="ci-band__fill"
                  style={{ left: `${band.fillLeft}%`, width: `${band.fillWidth}%` }}
                />
                <div className="ci-band__point" style={{ left: `${band.pointLeft}%` }} />
              </div>
              <div className="ci-band__scale">
                <span style={{ left: `${band.fillLeft}%` }}>{shortDay(win.from)}</span>
                <span style={{ left: `${band.pointLeft}%` }}>{shortDay(centre)}</span>
                <span style={{ left: `${band.fillLeft + band.fillWidth}%` }}>
                  {shortDay(win.to)}
                </span>
              </div>
            </div>
            <p className="ci-band__note">
              Drawn as a stretch, not a date. It could fall anywhere in it.
            </p>
          </div>
        ) : null}

        {last ? (
          <p className="ci-hero__fact">
            <span className="ci-hero__fact-dot" aria-hidden="true" />
            {last.end
              ? `Period logged · ${formatDateShort(last.start)} to ${formatDateShort(last.end)}`
              : `Period started · ${formatDateShort(last.start)}`}
          </p>
        ) : null}
      </div>
    </header>
  );
}

export const CycleHero = memo(CycleHeroImpl);
