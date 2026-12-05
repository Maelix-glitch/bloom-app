import { useMemo, useState } from "react";
import { ArrowLeft, Printer } from "lucide-react";
import { usePeriodLog } from "@/hooks/usePeriodLog";
import { BloomSheet } from "@/components/ui/bloom-sheet";
import { DotsCartridge } from "@/components/dots/DotsControls";
import {
  buildDoctorReportExtras,
  buildDoctorSummary,
  buildIntervalStats,
  doctorRecordChecksum,
  doctorReportId,
  DOCTOR_PARTS,
  type DoctorPart,
} from "@/lib/cycle/doctorSummary";
import { addDays, formatDate, formatDateShort } from "@/lib/cycle/predict";

/**
 * The doctor report (/cycle-report) — M-330: rebuilt as a two-page
 * institute dossier, in the system of the owner's own reference
 * document ("like these but only 2 pages", 2026-12-05).
 *
 * The document: page 1 carries the masthead (institute records
 * series), the document-control strip, the patient routing block,
 * the executive record summary with its four key figures and
 * record-based points, and Section 01 (cycle chronology: interval
 * figures, the interval chart drawn to scale from the real record,
 * the chronological register, the calculation notes). Page 2 carries
 * Section 02 (bleeding & flow), Section 03 (symptoms & severity),
 * Section 04 (prediction review — only when the record actually
 * holds comparisons), the patient's notes when she recorded any,
 * and Section 05 (data coverage, the definitions for the terms the
 * report uses, and the report declaration). Print CSS paginates the
 * two sheets at exactly A4 x 2; the screen shows the same document.
 *
 * Honesty, in the reference's own spirit: everything is labelled as
 * recorded; flow labels are counts of her labels, never measured
 * volume; a section the record cannot support is omitted or states
 * its absence, never padded; the declaration states plainly that
 * this is a summary of her record, not a diagnosis, and that no
 * doctor or dietitian has verified the contents. There is NO
 * signature anywhere on the document (owner decision, 2026-12-05):
 * it is a system-generated record, issued electronically, and says
 * so. Free, always — taking your own history to a doctor is never a
 * paid feature.
 */

/* The dossier is a formal document: its dates are day-first and
   locale-pinned, so the printed page reads the same everywhere. */
const fmt = (key: string) => formatDate(key, "en-GB");
const fmtShort = (key: string) => formatDateShort(key, "en-GB");
const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const daysWord = (n: number) => `${n} ${n === 1 ? "day" : "days"}`;


export function DoctorSummaryPage({
  style = "plain",
  parts,
  title = "Mrs",
  name = "",
}: {
  style?: "colour" | "plain" | undefined;
  parts?: DoctorPart[] | undefined;
  title?: "Mrs" | "Ms" | undefined;
  name?: string | undefined;
}) {
  void style; /* M-330: one document — the dossier is the report in
     both of the old renderings; the prop stays for the route. */
  const store = usePeriodLog();
  const { logs, today, hydrated } = store;
  const included = new Set<DoctorPart>(parts ?? DOCTOR_PARTS.map((p) => p.id));
  const displayName = name.trim();
  const preparedFor = displayName ? `${title} ${displayName}` : "The account holder";
  const holder = displayName || "the account holder";

  const from = addDays(today, -365);
  const summary = useMemo(
    () => buildDoctorSummary({ logs, days: store.days, analysis: store.analysis, today }),
    [logs, store.days, store.analysis, today],
  );
  const extras = useMemo(
    () => buildDoctorReportExtras({ logs, days: store.days, today }),
    [logs, store.days, today],
  );
  const intervals = useMemo(() => buildIntervalStats(logs, from), [logs, from]);

  const reportId = doctorReportId(displayName || "account holder", from, today);
  /* M-330, the future-letter register: the record's integrity check is
     computed from the record contents themselves (doctorSummary.ts),
     and the seal carries the actual moment of generation. Neither is
     decoration: change the record and the check value changes. */
  const checksum = doctorRecordChecksum(logs, store.days);
  const [sealedAt] = useState(() => new Date());
  const sealedLabel = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZoneName: "short",
  }).format(sealedAt);

  /* M-319: printing is prepared by the data cartridge. The Print
     button opens the preparation pop; the cartridge runs one
     stream and, as it settles, the pop closes and the print
     dialogue opens. "Print now" stays for every case the cartridge
     cannot carry. */
  const [prepOpen, setPrepOpen] = useState(false);
  const printNow = () => {
    setPrepOpen(false);
    window.setTimeout(() => window.print(), 60);
  };

  if (!hydrated) {
    return (
      <div className="dossier mx-auto w-full max-w-[880px] px-4 py-6" aria-busy="true">
        <span className="sr-only">Reading your record…</span>
        <div className="dossier-page" aria-hidden="true">
          <span className="block h-4 w-56 animate-pulse rounded bg-neutral-200" />
          <span className="mt-6 block h-9 w-96 max-w-full animate-pulse rounded bg-neutral-200" />
          <span className="mt-3 block h-3 w-72 max-w-full animate-pulse rounded-full bg-neutral-200" />
          <span className="mt-10 block h-40 w-full animate-pulse rounded bg-neutral-100" />
          <span className="mt-4 block h-40 w-full animate-pulse rounded bg-neutral-100" />
        </div>
      </div>
    );
  }

  /* ------------------------- derived record facts ------------------------ */
  const rows = summary.rows;
  const starts = rows.length;
  const recordPeriod =
    starts > 0 ? `${fmt(rows[0]!.start)} to ${fmt(today)}` : `${fmt(from)} to ${fmt(today)}`;
  const episodeByStart = new Map(extras.flowEpisodes.map((e) => [e.start, e]));
  const episodesWithEntries = extras.flowEpisodes.filter((e) => e.daysWithEntry > 0);
  const flowTotal = extras.flowTallies.reduce((a, f) => a + f.days, 0);
  const flowCount = (label: string) =>
    extras.flowTallies.find((f) => f.label === label)?.days ?? 0;
  const symptomDaysTotal = extras.symptomSeverity.reduce((a, s) => a + s.days, 0);
  const anySeverity = extras.symptomSeverity.some((s) => s.averageSeverity !== null);
  const latestRow = rows[rows.length - 1] ?? null;
  const latestEpisode = extras.flowEpisodes[extras.flowEpisodes.length - 1] ?? null;
  const showPredictions = included.has("predictions") && extras.landings.length > 0;
  const showNotes = included.has("notes") && extras.notes.length > 0;
  const sameDay = extras.landings.filter((l) => l.deltaDays === 0).length;
  const largestLanding = extras.landings.reduce(
    (worst, l) => (worst === null || Math.abs(l.deltaDays) > Math.abs(worst.deltaDays) ? l : worst),
    null as (typeof extras.landings)[number] | null,
  );

  const points: string[] = [];
  if (intervals.count > 0) {
    const list = intervals.values.join(", ");
    points.push(
      `Recorded start-to-start intervals are ${list} ${intervals.count === 1 ? "day" : "days"} (median ${intervals.median} days; arithmetic mean ${intervals.mean} days).`,
    );
  }
  if (episodesWithEntries.length > 0) {
    const spans = episodesWithEntries.map((e) => e.daysWithEntry);
    const lo = Math.min(...spans);
    const hi = Math.max(...spans);
    points.push(
      lo === hi
        ? `${episodesWithEntries.length} dated bleeding / spotting episodes are represented, each with ${daysWord(lo)} containing a flow entry.`
        : `${episodesWithEntries.length} dated bleeding / spotting episodes are represented, each with between ${lo} and ${hi} days containing a flow entry.`,
    );
  }
  if (extras.symptomSeverity.length > 0) {
    points.push(
      `Symptoms recorded: ${extras.symptomSeverity.map((s) => s.symptom).join(", ")}.`,
    );
  }
  if (extras.landings.length > 0) {
    points.push(
      `${extras.landings.length} retrospective prediction comparisons are present in this record; this is not sufficient to establish predictive reliability.`,
    );
  }
  if (summary.deviations.length > 0) {
    points.push(
      `${summary.deviations.length} recorded ${summary.deviations.length === 1 ? "stretch was" : "stretches were"} set aside from the averages, with the reason recorded at the time (Section 01, notes).`,
    );
  }

  const execProse =
    starts === 0
      ? "No period starts are recorded in this record period. The sections below state what the record does and does not contain; nothing has been estimated or inferred to fill the gap."
      : `This dossier consolidates ${starts} recorded period ${starts === 1 ? "start" : "starts"} and the associated dated flow and symptom entries in the supplied Bloom record. ${intervals.count === 0 ? "No start-to-start interval is available yet: an interval needs two recorded starts." : `${intervals.count} start-to-start ${intervals.count === 1 ? "interval is" : "intervals are"} available for descriptive review.`} The contents are patient-record summaries; they are not laboratory findings, a clinical interpretation or a diagnosis.`;

  const definitions: { term: string; def: string }[] = [];
  if (included.has("history")) {
    definitions.push({
      term: "Cycle interval",
      def: "Days from one recorded period start to the next.",
    });
    if (intervals.count > 0) {
      definitions.push(
        {
          term: "Mean interval",
          def: `Average of the ${intervals.count} available ${intervals.count === 1 ? "interval" : "intervals"}: ${intervals.mean} days.`,
        },
        {
          term: "Median interval",
          def: `Middle value of the sorted intervals: ${intervals.median} days.`,
        },
      );
    }
  }
  if (included.has("flow")) {
    definitions.push(
      {
        term: "Recorded episode span",
        def: "Days between an episode's first and last recorded bleeding or spotting entry.",
      },
      {
        term: "Flow labels",
        def: "Patient-entered categories (light, medium, heavy, spotting), not measured blood-loss volume.",
      },
    );
  }
  if (included.has("symptoms")) {
    definitions.push({
      term: "Symptom days",
      def: "Distinct dates on which the symptom was logged.",
    });
    if (anySeverity) {
      definitions.push({
        term: "Mean symptom severity",
        def: "Mean of entered severity ratings, app scale 1 to 3.",
      });
    }
  }
  if (showPredictions) {
    definitions.push({
      term: "Retrospective estimate",
      def: "For each start, the date the cycles recorded before it pointed to: previous start plus the mean of the intervals before it.",
    });
  }

  const density =
    starts >= 6 && extras.symptomSeverity.length >= 5
      ? "archive"
      : starts > 8 || extras.symptomSeverity.length > 6
        ? "compact"
        : "regular";

  const runningHead = (
    <div className="dossier-runhead" aria-hidden="true">
      <span className="dossier-runhead__brand">Bloom Vitalis</span>
      <span className="dossier-runhead__series">Menstrual Health Records</span>
    </div>
  );

  const figure = (value: string, label: string, sub: string) => (
    <div className="dossier-figure">
      <p className="dossier-figure__value">{value}</p>
      <p className="dossier-figure__label">
        {label} <span className="dossier-figure__sub">· {sub}</span>
      </p>
    </div>
  );

  const sectionHead = (no: string, name: string, line: string) => (
    <div className="dossier-section__head">
      <p className="dossier-section__no">Section {no}</p>
      <h2 className="dossier-section__title">{name}</h2>
      <p className="dossier-section__line">{line}</p>
    </div>
  );

  /* ------------------------------ the document ---------------------------- */
  return (
    <div className="ci-report dossier mx-auto w-full max-w-[900px] px-3 py-6 sm:px-6" data-density={density}>
      <div className="ci-report-print-hide mb-5 flex items-center justify-between gap-3">
        <a href="/cycle" className="ci-btn ci-btn--ghost ci-btn--sm">
          <ArrowLeft size={13} aria-hidden />
          Back to your cycle
        </a>
        <button
          type="button"
          className="ci-btn ci-btn--primary ci-btn--sm"
          onClick={() => setPrepOpen(true)}
        >
          <Printer size={13} aria-hidden />
          Print / save as PDF
        </button>
      </div>

      {/* ================================ PAGE 1 ================================ */}
      <article className="dossier-page" data-testid="dossier-page-1">
        {runningHead}

        <header className="dossier-masthead">
          <p className="dossier-eyebrow">Bloom Vitalis | Institute Records Series</p>
          <p className="dossier-formal">
            Bloom Vitalis International Institute for Advanced Research in Nutrition, Exercise
            &amp; Human Performance Sciences
          </p>
          <p className="dossier-seriesline">Menstrual Health Records and Longitudinal Review</p>
          <p className="dossier-kind">Patient-held health dossier / Doctor consultation copy</p>
          <h1 className="dossier-title">Menstrual Health &amp; Cycle History Report</h1>
          <p className="dossier-subtitle">
            A longitudinal record of menstrual timing, bleeding and symptoms, as recorded by the patient.
          </p>
        </header>

        <div className="dossier-control">
          <div className="dossier-control__grid">
            <div>
              <p className="dossier-control__label">Document ID</p>
              <p className="dossier-control__value dossier-control__value--id">{reportId}</p>
            </div>
            <div>
              <p className="dossier-control__label">Issued</p>
              <p className="dossier-control__value">{fmt(today)}</p>
            </div>
            <div>
              <p className="dossier-control__label">Record period</p>
              <p className="dossier-control__value">{recordPeriod}</p>
            </div>
            <div>
              <p className="dossier-control__label">Source</p>
              <p className="dossier-control__value">Bloom cycle records</p>
            </div>
          </div>
          <p className="dossier-control__strip">
            Revision 1.0&nbsp;&nbsp;|&nbsp;&nbsp;Archive copy&nbsp;&nbsp;|&nbsp;&nbsp;Report status: patient-reported record, no clinician verification
          </p>
          <p className="dossier-integrity">
            Record integrity: {reportId} · Check {checksum} · Computed from the record contents at generation
          </p>
        </div>

        <div className="dossier-routing">
          <p className="dossier-blocklabel">Patient and report routing</p>
          <div className="dossier-routing__grid">
            <div>
              <p className="dossier-control__label">Prepared for</p>
              <p className="dossier-routing__name">{preparedFor}</p>
              <p className="dossier-routing__note">
                {displayName
                  ? "Name shown as entered in Bloom"
                  : "No name was entered; the account holder is the subject"}
              </p>
            </div>
            <div>
              <p className="dossier-control__label">Intended recipient</p>
              <p className="dossier-routing__name">Treating gynaecologist</p>
              <p className="dossier-routing__note">Individual clinician / clinic not specified</p>
            </div>
          </div>
        </div>

        {included.has("pattern") ? (
          <section className="dossier-section" aria-label="Executive record summary">
            <h2 className="dossier-h2">Executive record summary</h2>
            <p className="dossier-prose">{execProse}</p>
            <div className="dossier-figures">
              {figure(
                String(starts).padStart(2, "0"),
                "Recorded starts",
                starts > 0
                  ? starts === 1
                    ? fmt(rows[0]!.start)
                    : `${fmtShort(rows[0]!.start)} - ${fmtShort(latestRow!.start)} ${latestRow!.start.slice(0, 4)}`
                  : "None in this period",
              )}
              {figure(
                intervals.count > 0 ? String(intervals.count).padStart(2, "0") : "Not available",
                "Intervals available",
                "Consecutive starts",
              )}
              {figure(
                intervals.median !== null ? `${intervals.median} d` : "Not available",
                "Median interval",
                intervals.mean !== null ? `Mean: ${intervals.mean} days` : "Needs two recorded starts",
              )}
              {figure(
                intervals.min !== null ? `${intervals.min}-${intervals.max} d` : "Not available",
                "Observed range",
                intervals.count > 0
                  ? `${intervals.count} ${intervals.count === 1 ? "interval" : "intervals"}`
                  : "No intervals yet",
              )}
            </div>
            {points.length > 0 ? (
              <>
                <p className="dossier-blocklabel">Record-based points for clinical review</p>
                <ul className="dossier-points">
                  {points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </section>
        ) : null}

        <div className="dossier-note">
          <p className="dossier-note__title">Document status and interpretation</p>
          <p>
            Generated by the Bloom application from the patient&rsquo;s own entries. The
            institute name is Bloom Vitalis&rsquo;s product identity, not a licensed laboratory,
            hospital or accredited medical institution. No clinician verification is represented.
          </p>
        </div>

        {included.has("history") ? (
          <section className="dossier-section" aria-label="Cycle chronology and interval analysis">
            {sectionHead(
              "01",
              "Cycle chronology & interval analysis",
              "Recorded period starts, the intervals between them, and episode record completeness.",
            )}
            <div className="dossier-figures">
              {figure(
                intervals.mean !== null ? `${intervals.mean} d` : "Not available",
                "Mean interval",
                intervals.count > 0 ? `${intervals.count} ${intervals.count === 1 ? "interval" : "intervals"}` : "No intervals yet",
              )}
              {figure(
                intervals.median !== null ? `${intervals.median} d` : "Not available",
                "Median interval",
                "Middle value",
              )}
              {figure(
                intervals.min !== null ? `${intervals.min} d` : "Not available",
                "Shortest interval",
                "Minimum",
              )}
              {figure(
                intervals.max !== null ? `${intervals.max} d` : "Not available",
                "Longest interval",
                "Maximum",
              )}
            </div>

            {intervals.count > 0 ? (
              <figure className="dossier-chart">
                <figcaption className="dossier-blocklabel">
                  Figure 1. Interval between consecutive recorded period starts
                </figcaption>
                <IntervalChart values={intervals.values} starts={rows.filter((r) => !r.excluded)} />
              </figure>
            ) : (
              <p className="dossier-line">
                No interval can be drawn yet: an interval needs two recorded period starts.
              </p>
            )}

            <p className="dossier-blocklabel">Chronological cycle register</p>
            {rows.length > 0 ? (
              <table className="dossier-table">
                <colgroup>
                  <col style={{ width: "8%" }} />
                  <col style={{ width: "17%" }} />
                  <col style={{ width: "19%" }} />
                  <col style={{ width: "13%" }} />
                  <col style={{ width: "17%" }} />
                  <col style={{ width: "26%" }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Period start</th>
                    <th>Last flow / spotting</th>
                    <th>Recorded span</th>
                    <th>Next-start interval</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => {
                    const ep = episodeByStart.get(r.start);
                    const span = ep?.spanDays ?? r.bleedDays;
                    return (
                      <tr key={r.start}>
                        <td>{String(i + 1).padStart(2, "0")}</td>
                        <td>{fmtShort(r.start)}</td>
                        <td>
                          {ep && ep.strip.length > 0
                            ? fmtShort(ep.strip.at(-1)!.date)
                            : (r.endLabel ?? "Not recorded")}
                        </td>
                        <td>{span !== null && span !== undefined ? daysWord(span) : "Not recorded"}</td>
                        <td>{r.cycleDays !== null ? `${r.cycleDays} days` : "Not available"}</td>
                        <td>
                          {r.excluded
                            ? "Set aside from averages"
                            : i === rows.length - 1
                              ? "Latest record"
                              : "Next start recorded"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <p className="dossier-line">No period starts recorded in this period.</p>
            )}

            {rows.length > 0 ? (
              <figure className="dossier-chart">
                <figcaption className="dossier-blocklabel">
                  Figure 2. The record year: every recorded start in its place, to scale
                </figcaption>
                <YearStrip from={from} today={today} starts={rows.map((r) => r.start)} />
              </figure>
            ) : null}

            <div className="dossier-calcnotes">
              <p className="dossier-blocklabel">Calculation and completeness notes</p>
              <ul>
                <li>
                  Cycle interval: calendar days from one recorded period start to the next.
                  {intervals.count > 0
                    ? ` The ${intervals.count} calculated ${intervals.count === 1 ? "interval falls" : "intervals fall"} between ${intervals.min} and ${intervals.max} days: a description of the recorded dates only, not a diagnosis, a prediction of future timing, or a population-reference comparison.`
                    : ""}
                </li>
                <li>
                  Recorded episode span: calendar days between the first and last date with a
                  bleeding or spotting entry. This is not a measured blood-loss duration.
                </li>
                {latestRow ? (
                  <li>
                    Latest episode: began {fmt(latestRow.start)}
                    {latestEpisode && latestEpisode.strip.length > 0
                      ? `; the last daily flow / spotting entry in the record is ${fmt(latestEpisode.strip.at(-1)!.date)}`
                      : "; no daily flow entries were recorded for it"}
                    . No subsequent period start is included by the report date. A missing
                    next-start date is shown as not available; it is not interpreted as evidence
                    that a period did not occur.
                  </li>
                ) : (
                  <li>
                    A missing next-start date is shown as not available; it is not interpreted
                    as evidence that a period did not occur.
                  </li>
                )}
                {summary.deviations.map((d) => (
                  <li key={d}>Set aside from the averages: {d}</li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <footer className="dossier-footer">
          <span>Confidential | Patient-reported information | Non-diagnostic</span>
          <span>Executive brief | 01 / 02</span>
        </footer>
      </article>

      {/* ================================ PAGE 2 ================================ */}
      <article className="dossier-page" data-testid="dossier-page-2">
        {runningHead}

        {/* Sections 02 and 03 run as parallel registers: two columns
            of one record, the dossier's dense page-2 layout. If only
            one of the pair is selected it takes the full width. */}
        <div className="dossier-pair">
        {included.has("flow") ? (
          <section className="dossier-section" aria-label="Bleeding and flow record">
            {sectionHead(
              "02",
              "Bleeding & flow record",
              "Flow labels reproduced as recorded. Subjective classifications, not measured blood-loss volumes.",
            )}
            {flowTotal > 0 ? (
              <>
                <p className="dossier-figstrip">
                  <b>{flowCount("light")} days</b> light · <b>{flowCount("medium")} days</b>{" "}
                  medium · <b>{flowCount("heavy")} days</b> heavy ·{" "}
                  <b>{flowCount("spotting")} days</b> spotting · recorded labels
                </p>
                <p className="dossier-blocklabel">Episode-level flow register</p>
                <table className="dossier-table">
                  <colgroup>
                    <col style={{ width: "34%" }} />
                    <col style={{ width: "11%" }} />
                    <col style={{ width: "11%" }} />
                    <col style={{ width: "11%" }} />
                    <col style={{ width: "11%" }} />
                    <col style={{ width: "22%" }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>Episode</th>
                      <th>Light</th>
                      <th>Medium</th>
                      <th>Heavy</th>
                      <th>Spotting</th>
                      <th>Days with entry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {extras.flowEpisodes.map((e) => (
                      <tr key={e.start}>
                        <td>
                          {e.strip.length > 0
                            ? `${fmtShort(e.start)} - ${fmtShort(e.strip.at(-1)!.date)} ${e.strip.at(-1)!.date.slice(0, 4)}`
                            : `${fmtShort(e.start)} ${e.start.slice(0, 4)} · no daily entries`}
                        </td>
                        <td>{e.counts.light}</td>
                        <td>{e.counts.medium}</td>
                        <td>{e.counts.heavy}</td>
                        <td>{e.counts.spotting}</td>
                        <td>{e.daysWithEntry}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {latestEpisode && latestEpisode.strip.length > 0 ? (
                  <div className="dossier-latest">
                    <p className="dossier-blocklabel">
                      Latest recorded episode: {fmtShort(latestEpisode.start)} -{" "}
                      {fmt(latestEpisode.strip.at(-1)!.date)}
                    </p>
                    <div className="dossier-strip">
                      {latestEpisode.strip.map((d) => (
                        <div key={d.date} className="dossier-strip__day">
                          <p className="dossier-strip__date">{fmtShort(d.date)}</p>
                          <p className="dossier-strip__flow">{cap(d.flow)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="dossier-note">
                  <p className="dossier-note__title">Flow record limitation</p>
                  <p>
                    This record contains {flowTotal} dated flow-category entries across{" "}
                    {episodesWithEntries.length}{" "}
                    {episodesWithEntries.length === 1 ? "episode" : "episodes"}.{" "}
                    Counts of recorded labels only: they do not quantify blood volume, pad or
                    tampon use, flooding, clot size, or clinical bleeding severity.
                    {extras.clotDays > 0
                      ? ` Clots were logged on ${extras.clotDays} ${extras.clotDays === 1 ? "day" : "days"}, as recorded.`
                      : ""}
                  </p>
                </div>
              </>
            ) : (
              <p className="dossier-line">
                No day-by-day flow entries were recorded in this period. The flow label recorded
                for each period start appears in the cycle register (Section 01).
              </p>
            )}
          </section>
        ) : null}

        {included.has("symptoms") ? (
          <section className="dossier-section" aria-label="Reported symptoms and severity">
            {sectionHead(
              "03",
              "Reported symptoms & severity",
              "Frequency and severity from dated patient entries. Unlogged days are unknown, not symptom-free.",
            )}
            {extras.symptomSeverity.length > 0 ? (
              <>
                <p className="dossier-figstrip">
                  <b>{String(extras.symptomSeverity.length).padStart(2, "0")}</b> distinct
                  symptom types · <b>{String(symptomDaysTotal).padStart(2, "0")}</b>{" "}
                  symptom-day entries · severity scale{" "}
                  <b>{anySeverity ? "1-3" : "not recorded"}</b>
                  {anySeverity ? ", patient-entered ratings" : ""}
                </p>
                <p className="dossier-line">
                  Frequency, in distinct dates logged:{" "}
                  {extras.symptomSeverity.map((s) => `${cap(s.symptom)} ${s.days}`).join(" · ")}.
                  A count of logged dates, not an incidence rate.
                </p>
                <p className="dossier-blocklabel">Symptom record detail</p>
                <table className="dossier-table">
                  <colgroup>
                    <col style={{ width: "24%" }} />
                    <col style={{ width: "11%" }} />
                    <col style={{ width: "15%" }} />
                    <col style={{ width: "10%" }} />
                    <col style={{ width: "40%" }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>Symptom</th>
                      <th>Days logged</th>
                      <th>Mean severity</th>
                      <th>Maximum</th>
                      <th>Recorded dates</th>
                    </tr>
                  </thead>
                  <tbody>
                    {extras.symptomSeverity.map((s) => (
                      <tr key={s.symptom}>
                        <td>{cap(s.symptom)}</td>
                        <td>{s.days}</td>
                        <td>
                          {s.averageSeverity !== null ? `${s.averageSeverity} / 3` : "Not recorded"}
                        </td>
                        <td>{s.maxSeverity !== null ? `${s.maxSeverity}/3` : "-"}</td>
                        <td>{s.dates.map((d) => fmtShort(d)).join(", ")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {extras.pain.days > 0 ? (
                  <p className="dossier-line">
                    Pain was scored on {extras.pain.days}{" "}
                    {extras.pain.days === 1 ? "day" : "days"}
                    {extras.pain.average !== null
                      ? `, averaging ${extras.pain.average} of 5 as recorded`
                      : ""}
                    .
                  </p>
                ) : null}
                <div className="dossier-note">
                  <p className="dossier-note__title">How to interpret these summaries</p>
                  <p>
                    Mean severity values are arithmetic summaries of patient-entered ratings
                    on a 1-to-3 scale, not a clinician-rated assessment. A symptom absent here
                    may simply not have been logged. The report cannot infer absence, cause or
                    diagnosis from missing entries.
                  </p>
                </div>
              </>
            ) : (
              <p className="dossier-line">No symptom entries were recorded in this period.</p>
            )}
          </section>
        ) : null}
        </div>

        {showPredictions ? (
          <section className="dossier-section" aria-label="Prediction review">
            {sectionHead(
              "04",
              "Prediction review",
              "Retrospective comparison of the estimates the recorded cycles supported and the starts that followed.",
            )}
            <table className="dossier-table">
              <colgroup>
                <col style={{ width: "19%" }} />
                <col style={{ width: "21%" }} />
                <col style={{ width: "21%" }} />
                <col style={{ width: "13%" }} />
                <col style={{ width: "26%" }} />
              </colgroup>
              <thead>
                <tr>
                  <th>Prediction made</th>
                  <th>Estimated next start</th>
                  <th>Actual recorded start</th>
                  <th>Difference</th>
                  <th>Observed result</th>
                </tr>
              </thead>
              <tbody>
                {extras.landings.map((l) => (
                  <tr key={l.start}>
                    <td>{fmtShort(l.madeKey)}</td>
                    <td>{fmtShort(l.estimatedKey)}</td>
                    <td>{fmtShort(l.start)}</td>
                    <td>
                      {l.deltaDays === 0
                        ? "0 days"
                        : `${l.deltaDays > 0 ? "+" : "-"}${Math.abs(l.deltaDays)} ${Math.abs(l.deltaDays) === 1 ? "day" : "days"}`}
                    </td>
                    <td>
                      {l.deltaDays === 0
                        ? "Matched date"
                        : l.deltaDays > 0
                          ? `Started ${l.deltaDays} ${l.deltaDays === 1 ? "day" : "days"} later`
                          : `Started ${-l.deltaDays} ${l.deltaDays === -1 ? "day" : "days"} earlier`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="dossier-note">
              <p className="dossier-note__title">Prediction performance caution</p>
              <p>
                Of these {extras.landings.length} comparisons, {sameDay}{" "}
                {sameDay === 1 ? "was" : "were"} a same-day match
                {largestLanding
                  ? ` and the largest difference was ${largestLanding.deltaDays > 0 ? "+" : largestLanding.deltaDays < 0 ? "-" : ""}${Math.abs(largestLanding.deltaDays)} ${Math.abs(largestLanding.deltaDays) === 1 ? "day" : "days"}`
                  : ""}
                .{" "}
                {extras.landings.length < 10 ? "A very small sample" : "A limited sample"}: it
                does not establish the accuracy, reliability or clinical validity of Bloom cycle
                predictions. Estimates are preserved as they were made; they are never rewritten
                after an outcome is known.
              </p>
            </div>
          </section>
        ) : null}

        {included.has("notes") ? (
          <section className="dossier-section" aria-label="Patient notes">
            <p className="dossier-blocklabel">Patient notes: as recorded</p>
            {showNotes ? (
              <ul className="dossier-notes">
                {extras.notes.map((n) => (
                  <li key={`${n.date}-${n.text}`}>
                    <span className="dossier-notes__date">{fmt(n.date)}:</span> “{n.text}”
                  </li>
                ))}
              </ul>
            ) : (
              <p className="dossier-line">No notes were recorded in this period.</p>
            )}
          </section>
        ) : null}

        <section className="dossier-section" aria-label="Data coverage and definitions">
          {sectionHead(
            "05",
            "Data coverage & definitions",
            "What the record contains, its limits, and the meaning of the terms this report uses.",
          )}
          <p className="dossier-blocklabel">Data coverage and integrity statement</p>
          <table className="dossier-table">
            <colgroup>
              <col style={{ width: "18%" }} />
              <col style={{ width: "24%" }} />
              <col style={{ width: "58%" }} />
            </colgroup>
            <thead>
              <tr>
                <th>Data domain</th>
                <th>Record coverage</th>
                <th>Limitation / qualification</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Period starts</td>
                <td>{starts} recorded {starts === 1 ? "date" : "dates"}</td>
                <td>
                  {intervals.count > 0
                    ? `${intervals.count} consecutive start-to-start ${intervals.count === 1 ? "interval" : "intervals"} can be calculated.`
                    : "An interval needs two recorded starts."}
                </td>
              </tr>
              <tr>
                <td>Bleeding / spotting</td>
                <td>
                  {episodesWithEntries.length}{" "}
                  {episodesWithEntries.length === 1 ? "dated sequence" : "dated sequences"}
                </td>
                <td>
                  {episodesWithEntries.length > 0
                    ? Math.min(...episodesWithEntries.map((e) => e.daysWithEntry)) ===
                      Math.max(...episodesWithEntries.map((e) => e.daysWithEntry))
                      ? `${episodesWithEntries[0]!.daysWithEntry} dated flow entries in each recorded episode.`
                      : `Between ${Math.min(...episodesWithEntries.map((e) => e.daysWithEntry))} and ${Math.max(...episodesWithEntries.map((e) => e.daysWithEntry))} dated flow entries per recorded episode.`
                    : "No dated flow entries were recorded."}
                </td>
              </tr>
              <tr>
                <td>Symptoms</td>
                <td>
                  {extras.symptomSeverity.length}{" "}
                  {extras.symptomSeverity.length === 1 ? "symptom category" : "symptom categories"}
                </td>
                <td>
                  {symptomDaysTotal > 0
                    ? `${symptomDaysTotal} distinct symptom-day entries in the record.`
                    : "No symptom entries were recorded."}
                </td>
              </tr>
              {showPredictions ? (
                <tr>
                  <td>Predictions</td>
                  <td>{extras.landings.length} retrospective comparisons</td>
                  <td>Not sufficient to validate prediction performance.</td>
                </tr>
              ) : null}
              <tr>
                <td>Clinical verification</td>
                <td>Not performed</td>
                <td>
                  No independent clinician review, examination or diagnostic testing is
                  represented.
                </td>
              </tr>
            </tbody>
          </table>

          {definitions.length > 0 ? (
            <>
              <p className="dossier-blocklabel">Definitions and calculation method</p>
              <dl className="dossier-defs">
                {definitions.map((d) => (
                  <div key={d.term}>
                    <dt>{d.term}: </dt>
                    <dd>{d.def}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : null}

          <div className="dossier-declaration">
            <p className="dossier-note__title">Report declaration</p>
            <p>
              This document is a structured summary of the records {holder} entered into the
              Bloom application. It contains patient-reported descriptions, calculated
              summaries and retrospective estimates. This report is not a clinical verification, not a diagnosis, and no doctor or dietitian has verified the contents. It does not
              constitute a medical opinion or treatment recommendation. The treating healthcare
              professional should interpret the records alongside the patient interview,
              examination and any relevant investigations. Generated from the account record of{" "}
              {holder}, unaltered.
            </p>
            <p className="dossier-systemline">System-generated record, issued electronically from the account record. No signature required.</p>
          </div>

          <p className="dossier-doccontrol">
            Document control: {reportId} | Revision 1.0 | Record sealed {sealedLabel} |
            Integrity check {checksum} | Generated by the Bloom application from the
            patient&rsquo;s record
          </p>
        </section>

        <footer className="dossier-footer">
          <span>Confidential | Patient-reported information | Non-diagnostic</span>
          <span>Context and methodology | 02 / 02</span>
        </footer>
      </article>

      {/* M-319: the print preparation pop — unchanged. */}
      <BloomSheet
        open={prepOpen}
        onClose={() => setPrepOpen(false)}
        title="Preparing your report"
        placement="pop"
        panelClassName="ci-report-print-hide"
      >
        <div className="dots-shred">
          <h2 className="dots-shred__title">Preparing your report</h2>
          <p className="dots-shred__line">One moment while the report is made ready to print.</p>
          <div className="dots-cart">
            <DotsCartridge
              autoStart
              finish
              onSettled={printNow}
              ariaLabel="Preparing your report for print"
            />
          </div>
          <button type="button" className="ci-btn ci-btn--ghost ci-btn--sm" onClick={printNow}>
            Print now
          </button>
        </div>
      </BloomSheet>
    </div>
  );
}

/** Figure 1: one column per interval, height proportional to its
 *  length — drawn to scale from the record, never decorated. */
function IntervalChart({
  values,
  starts,
}: {
  values: readonly number[];
  starts: readonly { start: string }[];
}) {
  const max = Math.max(...values, 1);
  const W = 660;
  const H = 70;
  const base = 54;
  const plot = 32;
  const step = W / values.length;
  const colW = Math.min(56, step * 0.52);
  return (
    <svg
      className="dossier-chart__svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Interval chart: ${values.join(", ")} days`}
    >
      <line x1="0" y1={base} x2={W} y2={base} className="dossier-chart__axis" />
      {values.map((v, i) => {
        const h = Math.max(6, (v / max) * plot);
        const x = step * i + (step - colW) / 2;
        return (
          <g key={i}>
            <rect x={x} y={base - h} width={colW} height={h} className="dossier-chart__bar" />
            <text x={x + colW / 2} y={base - h - 7} textAnchor="middle" className="dossier-chart__value">
              {v}
            </text>
            <text x={x + colW / 2} y={base + 15} textAnchor="middle" className="dossier-chart__date">
              {starts[i] ? fmtShort(starts[i]!.start) : ""}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Figure 2: the record year as one ruled strip — month hairlines
 *  across the twelve-month window and a marker at each recorded
 *  period start, positioned by its true date. An instrument, not a
 *  decoration: distance on the strip is time. */
function YearStrip({
  from,
  today,
  starts,
}: {
  from: string;
  today: string;
  starts: readonly string[];
}) {
  const utc = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    return Date.UTC(y!, m! - 1, d!);
  };
  const W = 660;
  const H = 30;
  const span = Math.max(1, utc(today) - utc(from));
  const x = (key: string) => ((utc(key) - utc(from)) / span) * W;

  const months: { key: string; label: string }[] = [];
  {
    const d = new Date(utc(from));
    d.setUTCDate(1);
    d.setUTCMonth(d.getUTCMonth() + 1);
    while (d.getTime() <= utc(today)) {
      const key = d.toISOString().slice(0, 10);
      months.push({
        key,
        label: new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }).format(d),
      });
      d.setUTCMonth(d.getUTCMonth() + 1);
    }
  }

  return (
    <svg
      className="dossier-chart__svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Record year strip: starts on ${starts.join(", ")}`}
    >
      <line x1="0" y1="16" x2={W} y2="16" className="dossier-chart__axis" />
      {months.map((m) => (
        <g key={m.key}>
          <line x1={x(m.key)} y1="8" x2={x(m.key)} y2="21" className="dossier-chart__grid" />
          <text x={x(m.key) + 3} y="27" className="dossier-chart__month">
            {m.label}
          </text>
        </g>
      ))}
      {starts.map((s, i) => (
        <g key={s}>
          <line x1={x(s)} y1="3" x2={x(s)} y2="16" className="dossier-chart__tick" />
          <circle cx={x(s)} cy="3" r="2.4" className="dossier-chart__dot" />
          <text
            x={x(s)}
            y="27"
            textAnchor={i === 0 ? "start" : i === starts.length - 1 ? "end" : "middle"}
            className="dossier-chart__date"
          >
            {fmtShort(s)}
          </text>
        </g>
      ))}
    </svg>
  );
}
