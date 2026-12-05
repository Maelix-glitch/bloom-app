/**
 * CycleIntelligence — the whole page body, themeable and embeddable.
 *
 * The page is organised around four destinations — overview, calendar,
 * insights, history — instead of a single wall of cards. Every estimate on the
 * overview comes from `analyseCycle`, so the numbers, their sample sizes and
 * their explanations cannot drift apart from each other.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

import { PhaseWave } from "./PhaseWave";
import { Reveal, CountUp } from "./motion";
import { SymptomPhaseGrid } from "./SymptomPhaseGrid";
import { CycleHeatmap } from "./CycleHeatmap";
import { RhythmChart } from "./RhythmChart";
import { FlowBreakdown, ForecastStrip, PhaseCards, StatsStrip } from "./AnalyticsCards";
import { LogPanel } from "./LogPanel";
import { CycleDial } from "./CycleDial";
import { SymptomBloom } from "./SymptomBloom";
import { VitalDials } from "./VitalDials";
import { DayLogInsights } from "./DayLogInsights";
import { InsightsPanel } from "./InsightsPanel";
import { TipsCard } from "./TipsCard";
import { CycleContextCard } from "./CycleContextCard";
import { buildCycleContext } from "@/lib/womens/context";
import { HistoryTable } from "./HistoryTable";
import { CheckIns } from "./CheckIns";
import { CycleHero } from "./CycleHero";
import { CycleMonthGrid } from "./CycleMonthGrid";
import { CycleSettingsSheet } from "./CycleSettingsSheet";
import { ImportPeriods } from "./ImportPeriods";
import { UndoToast } from "./UndoToast";
import { Button, Card, Disclaimer } from "./primitives";
import { usePeriodLog } from "@/hooks/usePeriodLog";
import { daysToCsv, logsToCsv, saveThemeId } from "@/lib/cycle/periodStore";
import { DEFAULT_THEME_ID } from "@/lib/cycle/themes";
import {
  CYCLE_DEFAULTS,
  PHASE_LABEL,
  formatDate,
  type LogDraft,
  type PeriodLog,
} from "@/lib/cycle/predict";
import { PatternGuidanceCard } from "./PatternGuidanceCard";
import { PmsPatternCard } from "./PmsPatternCard";
import {
  Collapse,
  CollapsibleSection,
  CycleBriefPanel,
  Details,
  CycleComparisonPanel,
  CycleOverviewPanel,
  InsightList,
  IntelTabs,
  ModelNote,
  PersonalPatternPanel,
  WhatChangedPanel,
  cycleBrief,
  type IntelTab,
} from "./CyclePanels";
import { greetingFor } from "@/lib/home/today";
import type { CheckIn } from "@/lib/cycle/reconcile";

export function CycleIntelligence({
  theme = DEFAULT_THEME_ID,
  preview = false,
}: {
  theme?: string;
  /** Disables writes — previews can't edit data. */
  preview?: boolean;
}) {
  const store = usePeriodLog();
  const { analysis, logs, today, hydrated } = store;
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [editing, setEditing] = useState<PeriodLog | null>(null);
  const [pendingStart, setPendingStart] = useState<string | null>(null);
  /** Survives the panel remounting when the first entry switches the layout. */
  const [notice, setNotice] = useState<string | null>(null);
  const [logDate, setLogDate] = useState<string>(store.today);
  const [tab, setTab] = useState<IntelTab>("overview");
  /* B8 — bring history in from another app */
  const [importOpen, setImportOpen] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const hasEntries = analysis.entryCount > 0;
  /* paused / off / predictions hidden by choice: history and the daily log
     stay, everything forward-looking goes quiet */
  const expecting = store.mode === "tracking" && !store.predictionsOff;

  /* One engine result for the whole page — predict.analyzeCycle, via the store. */
  const brief = cycleBrief(analysis);

  /* Women's Health (SYSTEM 16): today's cycle context, built from the same
     logs + effective mode — the prediction module's values verbatim. */
  const cycleContext = useMemo(
    () =>
      buildCycleContext({
        logs,
        today,
        mode: store.mode,
        personalMaxPlausible: store.settings.personalMaxPlausible,
      }),
    [logs, today, store.mode, store.settings.personalMaxPlausible],
  );

  const focusDayLog = useCallback((date?: string) => {
    if (date) setLogDate(date);
    formRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center",
    });
  }, []);

  const focusForm = useCallback(() => {
    setTab("overview");
    formRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center",
    });
    window.setTimeout(() => {
      formRef.current?.querySelector<HTMLInputElement>("input[type='date']")?.focus();
    }, 220);
  }, []);

  /* follow the clock so "today" in the day log stays today */
  useEffect(() => {
    setLogDate((current) => (current === "" ? today : current));
  }, [today]);

  /* when an edit is cancelled from anywhere, drop the draft */
  useEffect(() => {
    if (editing && !logs.some((l) => l.id === editing.id)) setEditing(null);
  }, [logs, editing]);

  const submit = useCallback(
    (draft: LogDraft) => {
      const result = editing ? store.update(editing.id, draft) : store.add(draft);
      if (result.ok) {
        setNotice(
          editing ? "Entry updated, every number below was recalculated." : "Period logged.",
        );
        if (editing) setEditing(null);
      }
      return result;
    },
    [editing, store.add, store.update],
  );

  /* a check-in answer either edits the record itself or hands over to the form */
  const answerCheckIn = useCallback(
    (checkIn: CheckIn, actionId: string) => {
      const next = store.answerCheckIn(checkIn, actionId);
      switch (next.type) {
        case "saved":
          setNotice(next.message);
          break;
        case "focus-form":
          setEditing(null);
          if (next.startPeriod) setPendingStart(next.date);
          else setLogDate(next.date);
          focusForm();
          break;
        case "edit-period": {
          const entry = logs.find((l) => l.id === next.periodId);
          if (entry) {
            setEditing(entry);
            focusForm();
          }
          break;
        }
        default:
          break;
      }
    },
    [store.answerCheckIn, logs, focusForm],
  );

  const exportCsv = useCallback(() => {
    if (logs.length === 0 && store.days.length === 0) return;
    const stamp = today.replace(/-/g, "");
    const download = (name: string, body: string) => {
      const blob = new Blob([body], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      a.click();
      URL.revokeObjectURL(url);
    };
    if (logs.length > 0) download(`bloom-cycle-entries-${stamp}.csv`, logsToCsv(logs));
    if (store.days.length > 0) download(`bloom-daily-log-${stamp}.csv`, daysToCsv(store.days));
  }, [logs, store.days, today]);

  /* Stable handlers for the memoized panels (M-312). The store's own
     functions are useCallback-stable, so these keep one identity across the
     page's local state changes (notice, log date, editing) — that is what
     lets the heavy panels below skip re-rendering when only those change. */
  const cancelEdit = useCallback(() => setEditing(null), []);
  const consumePendingStart = useCallback(() => setPendingStart(null), []);
  const logPeriodFromOverview = useCallback(() => {
    setEditing(null);
    setPendingStart(today);
    focusForm();
  }, [today, focusForm]);
  const logSymptomsFromOverview = useCallback(() => focusDayLog(today), [focusDayLog, today]);
  const editFromHistory = useCallback(
    (entry: PeriodLog) => {
      setEditing(entry);
      focusForm();
    },
    [focusForm],
  );
  const deleteFromHistory = useCallback((id: string) => store.remove(id), [store.remove]);
  const toggleExcludedFromHistory = useCallback(
    (entry: PeriodLog) => store.setPeriodExcluded(entry.id, entry.excluded !== true),
    [store.setPeriodExcluded],
  );
  const clearAllFromHistory = useCallback(() => {
    store.clearAll();
    store.clearDays();
    setEditing(null);
  }, [store.clearAll, store.clearDays]);
  const openImport = useCallback(() => setImportOpen(true), []);
  const addSuggestedFromInsights = useCallback(
    (start: string) => {
      setEditing(null);
      setPendingStart(start);
      focusForm();
    },
    [focusForm],
  );

  const logPanel = (
    <LogPanel
      logs={logs}
      days={store.days}
      today={today}
      analysis={analysis}
      date={logDate}
      onDateChange={setLogDate}
      {...(hasEntries
        ? {
            editing,
            onCancelEdit: cancelEdit,
            pendingStart,
            onPendingConsumed: consumePendingStart,
          }
        : {})}
      disabled={preview}
      onSavePeriod={submit}
      onSetPeriodEnd={store.setPeriodEnd}
      onSaveDay={store.saveDay}
      onDeleteDay={store.removeDay}
      notice={notice}
    />
  );

  return (
    <div className="ci ci-root" data-theme={theme}>
      <div className="ci-grain" aria-hidden />
      <div className="ci-veil" aria-hidden />
      <div className="ci-shell">
        {/* --------------------- the hero (M-316) ---------------------------
            No header block (M-312 stands). The page opens on its own
            dedicated artwork with the day state and the drawn estimate
            band over it. The sync line is GONE on the owner's order — the
            record still syncs, silently; no account text rides the page.
            Under the hero: one slim line — the usual pattern, the
            predictions switch, and the way into Cycle settings, where the
            full mode card now lives. */}
        <CycleHero
          analysis={analysis}
          theme={theme}
          today={today}
          expecting={expecting}
          quietReason={
            store.mode !== "tracking" ? "paused" : store.predictionsOff ? "off" : undefined
          }
          predictionDisplay={store.settings.predictionDisplay ?? "ranges"}
        />
        {preview ? (
          <p
            className="mt-2 text-[length:var(--text-caption)]"
            style={{ color: "var(--ci-ovulation)" }}
          >
            preview, editing disabled
          </p>
        ) : null}

        {hydrated ? (
          <div className="ci-modeline" data-testid="cycle-modeline">
            <p className="ci-modeline__usual">
              {analysis.averageLength !== null
                ? `Usually every ~${Math.round(analysis.averageLength)} days${
                    analysis.stats.averageBleed !== null
                      ? ` · periods ~${Math.round(analysis.stats.averageBleed)} days`
                      : ""
                  }${
                    analysis.stats.predictability !== null
                      ? ` · ${
                          analysis.stats.predictability >= 0.75
                            ? "fairly regular"
                            : analysis.stats.predictability >= 0.45
                              ? "some variation"
                              : "varies quite a bit"
                        }`
                      : ""
                  }`
                : "Your usual pattern appears here once a few cycles are logged."}
            </p>
            <div className="ci-modeline__controls">
              {store.mode === "tracking" ? (
                <span className="ci-modeline__switch">
                  <span aria-hidden="true">Predictions</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={!store.predictionsOff}
                    aria-label="Predictions"
                    className="ci-switch"
                    data-on={!store.predictionsOff ? "true" : "false"}
                    disabled={preview}
                    onClick={() => store.setPredictionsOff(!store.predictionsOff)}
                  >
                    <span className="ci-switch__thumb" aria-hidden="true" />
                  </button>
                </span>
              ) : null}
              <button
                type="button"
                className="ci-modeline__settings"
                onClick={() => setSettingsOpen(true)}
                disabled={preview}
                data-testid="cycle-settings-open"
              >
                Cycle settings
              </button>
            </div>
          </div>
        ) : null}

        {hydrated && store.mode !== "tracking" ? (
          <div className="ci-card ci-card--pad mt-4" data-testid="cycle-mode-banner">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13px] leading-relaxed ci-soft">
                {store.mode === "paused"
                  ? `Paused${store.settings.pause?.reason ? ` · ${store.settings.pause.reason}` : ""}${
                      store.settings.pause?.until
                        ? ` · until ${formatDate(store.settings.pause.until)}`
                        : ""
                    }. Nothing is predicted and nothing is late.`
                  : "Cycle tracking is off. The cycle is out of Today, the sidebar and the coach. Your history is kept."}
              </p>
              {!preview ? (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => store.setMode("tracking")}
                  data-testid="cycle-mode-resume"
                >
                  Periods are back
                </Button>
              ) : null}
            </div>
          </div>
        ) : null}

        {hydrated && store.checkIns.length > 0 ? (
          <div className="mt-4">
            <CheckIns checkIns={store.checkIns} onAnswer={answerCheckIn} disabled={preview} />
          </div>
        ) : null}

        {!hydrated ? (
          <div className="mt-8 space-y-4" aria-hidden>
            <div className="ci-card h-[200px] animate-pulse" />
            <div className="ci-card h-[150px] animate-pulse" />
          </div>
        ) : (
          <>
            {/* ---------------------- first-run: log a period ------------------ */}
            {!hasEntries ? (
              <div className="mt-7 grid gap-4 lg:grid-cols-[1fr_1.05fr]">
                <Card className="ci-rise ci-rise-1">
                  <h2 className="ci-display mt-2 text-[22px] leading-tight sm:text-[26px]">
                    {brief.headline}
                  </h2>
                  <ul className="ci-bullets mt-3">
                    {brief.lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[12px] leading-relaxed ci-muted">
                    No forecast is shown until there is a measured interval. Bloom does not present
                    a population average as your pattern.
                  </p>
                  {!preview ? (
                    <Button variant="primary" className="mt-5" onClick={focusForm}>
                      Log your first period
                      <ArrowRight size={14} aria-hidden />
                    </Button>
                  ) : null}
                </Card>

                <div ref={formRef} className="ci-rise ci-rise-2">
                  {logPanel}
                </div>

                {store.legacyAvailable && !preview ? (
                  <Card className="lg:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div>
                          <p className="text-[length:var(--text-callout)] font-medium">
                            You have periods in an older Bloom log
                          </p>
                          <p className="mt-1 text-[length:var(--text-support)] leading-relaxed ci-soft">
                            The previous version of this page logged individual days. We can group
                            those bleeding days into whole periods and bring them across, no
                            retyping, and nothing leaves your device.
                          </p>
                        </div>
                      </div>
                      <Button onClick={() => store.importLegacy()}>Bring them over</Button>
                    </div>
                  </Card>
                ) : null}
              </div>
            ) : (
              <>
                <div className="mt-6">
                  <IntelTabs
                    active={tab}
                    onChange={setTab}
                    counts={{ insights: analysis.flags.length }}
                  />
                </div>

                {/* ------------------------------ overview --------------------- */}
                {tab === "overview" ? (
                  <div className="mt-4 space-y-4" role="tabpanel" aria-label="Overview">
                    {expecting ? (
                      <>
                        <CycleOverviewPanel
                          analysis={analysis}
                          disabled={preview}
                          onLogPeriod={logPeriodFromOverview}
                          onLogSymptoms={logSymptomsFromOverview}
                        />
                        <CycleBriefPanel analysis={analysis} />
                        <CycleContextCard context={cycleContext} />
                        <Reveal delay={90}>
                          <TipsCard analysis={analysis} dayAnalysis={store.dayAnalysis} />
                        </Reveal>
                      </>
                    ) : store.mode === "tracking" && store.predictionsOff ? (
                      <Card data-testid="cycle-predictions-off-note">
                        <h2 className="ci-display mt-2 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
                          Estimates hidden, logging as usual.
                        </h2>
                        <p className="mt-2 max-w-[62ch] text-[length:var(--text-support)] leading-relaxed ci-soft">
                          Your {analysis.entryCount} logged{" "}
                          {analysis.entryCount === 1 ? "period is" : "periods are"} kept below, and
                          the daily log still works, log bleeding or symptoms any day. Bloom is
                          still learning from your record; it just isn't showing you dates, phases
                          or fertile estimates. Turn predictions back on above whenever you want
                          them.
                        </p>
                      </Card>
                    ) : (
                      <Card data-testid="cycle-paused-note">
                        <h2 className="ci-display mt-2 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
                          Nothing is due, nothing is late.
                        </h2>
                        <p className="mt-2 max-w-[62ch] text-[length:var(--text-support)] leading-relaxed ci-soft">
                          Your {analysis.entryCount} logged{" "}
                          {analysis.entryCount === 1 ? "period is" : "periods are"} kept below, and
                          the daily log still works, log bleeding or symptoms any day. When periods
                          come back, say so above and the phases, dates and fertile window return
                          from your own record.
                        </p>
                      </Card>
                    )}

                    <PersonalPatternPanel analysis={analysis} />

                    <PatternGuidanceCard
                      logs={logs}
                      days={store.days}
                      analysis={analysis}
                      expecting={expecting}
                      personalMaxPlausible={
                        /* Unset means no vouched extension: the population
                           ceiling the engine itself starts from. */
                        store.settings.personalMaxPlausible ?? CYCLE_DEFAULTS.maxPlausible
                      }
                      today={today}
                    />

                    <div ref={formRef}>
                      <Reveal>{logPanel}</Reveal>
                    </div>

                    <ModelNote analysis={analysis} />
                  </div>
                ) : null}

                {/* ------------------------------ calendar --------------------- */}
                {tab === "calendar" ? (
                  <div className="mt-4 space-y-4" role="tabpanel" aria-label="Calendar">
                    {expecting ? (
                      <Card>
                        <div className="flex flex-wrap items-end justify-between gap-3">
                          <div>
                            <h2 className="ci-display mt-1.5 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
                              {analysis.overdue
                                ? `Day ${analysis.cycleDay} · ${analysis.overdueDays} past your usual cycle`
                                : `Day ${analysis.cycleDay} of about ${Math.round(analysis.averageLength)}`}
                            </h2>
                            <p className="mt-1.5 text-[length:var(--text-support)] leading-relaxed ci-soft">
                              {analysis.phaseLabel}
                              {analysis.lastStart
                                ? ` · started ${formatDate(analysis.lastStart)}`
                                : null}
                            </p>
                          </div>
                          {analysis.overdue && !preview ? (
                            <Button variant="primary" onClick={logPeriodFromOverview}>
                              Log a period start
                            </Button>
                          ) : null}
                        </div>
                        <div className="mt-5 grid items-center gap-6 lg:grid-cols-[minmax(230px,300px)_1fr]">
                          <CycleDial analysis={analysis} days={store.days} />
                          <div>
                            <PhaseWave analysis={analysis} />
                            <p className="mt-2 text-[length:var(--text-caption)] leading-relaxed ci-muted">
                              An estimate, not a fact, both assume your next period lands on the
                              predicted date. Log a new start and they redraw immediately.
                            </p>
                          </div>
                        </div>
                      </Card>
                    ) : null}

                    <Card>
                      <h2 className="ci-display mt-1.5 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
                        This month
                      </h2>
                      <p className="mt-1.5 text-[length:var(--text-support)] leading-relaxed ci-soft">
                        The month as a calendar. The same record the dial below reads, in the
                        shape a wall calendar has.
                      </p>
                      <div className="mt-4">
                        <CycleMonthGrid
                          analysis={analysis}
                          logs={logs}
                          days={store.days}
                          today={today}
                          onSelectDay={preview ? undefined : focusDayLog}
                        />
                      </div>
                    </Card>

                    <Card>
                      <h2 className="ci-display mt-1.5 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
                        Twelve weeks, one cell per day
                      </h2>
                      <p className="mt-1.5 text-[length:var(--text-support)] leading-relaxed ci-soft">
                        Each square is a day, coloured by the phase it fell in. Brighter squares
                        carry more logged detail; the outlined square is today.
                      </p>
                      <div className="mt-4">
                        <CycleHeatmap
                          days={store.days}
                          analysis={analysis}
                          onSelectDay={preview ? undefined : focusDayLog}
                        />
                      </div>
                    </Card>

                    {expecting ? (
                      <div className="grid gap-4 lg:grid-cols-2">
                        <Card>
                          <h2 className="ci-display mt-1.5 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
                            This cycle, split into phases
                          </h2>
                          <p className="mt-1.5 max-w-[62ch] text-[length:var(--text-support)] leading-relaxed ci-soft">
                            From your own average, so the dates shift as your record shifts.
                          </p>
                          <div className="mt-4">
                            <PhaseCards analysis={analysis} />
                          </div>
                        </Card>
                        <Card>
                          <h2 className="ci-display mt-1.5 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
                            The next three cycles
                          </h2>
                          <p className="mt-1.5 text-[length:var(--text-support)] leading-relaxed ci-soft">
                            Projected from your average. Useful for planning, never a promise.
                          </p>
                          <div className="mt-4">
                            <ForecastStrip analysis={analysis} />
                          </div>
                        </Card>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                                {/* ------------------------------ insights --------------------- */}
                {tab === "insights" ? (
                  <div className="mt-4 space-y-4" role="tabpanel" aria-label="Insights">
                    {/* 1 — the personal observations come first, and stay open. */}
                    <Card>
                      <h2 className="ci-display mt-1.5 text-[22px] leading-tight sm:text-[26px]">
                        Bloom understands your pattern.
                      </h2>
                      <p className="mt-1.5 text-[length:var(--text-support)] leading-relaxed ci-soft">
                        Only what your own records support, each line carries the count behind it.
                      </p>
                      <div className="mt-4">
                        <InsightList flags={analysis.flags} />
                      </div>
                    </Card>

                    {/* 2 — symptom patterns: the shape first, the phase table one tap away. */}
                    <Card>
                      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,380px)_1fr]">
                        {/* Centred against the taller pattern list: the bloom used
                            to sit at the top and leave a band of empty card below it. */}
                        <div className="lg:self-center">
                          <SymptomBloom
                            tally={store.dayAnalysis.symptoms}
                            total={store.dayAnalysis.total}
                          />
                        </div>
                        <div className="min-w-0">
                          <h2 className="ci-display mt-1.5 text-[length:var(--text-section)] leading-tight sm:text-[22px]">
                            What shows up, and how often
                          </h2>
                          <p className="mt-1.5 max-w-[52ch] text-[length:var(--text-support)] leading-relaxed ci-soft">
                            Counted from the days you logged. A symptom only appears once you have
                            recorded it, nothing here is suggested from a general list.
                          </p>
                          {store.dayAnalysis.symptoms.length > 0 ? (
                            <ul className="mt-3.5 space-y-2.5">
                              {store.dayAnalysis.symptoms.slice(0, 5).map((tally) => (
                                <li key={tally.key} className="min-w-0">
                                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                                    <span className="text-[length:var(--text-support)] font-medium capitalize">
                                      {tally.key}
                                    </span>
                                    <span className="text-[11px] ci-muted">
                                      {Math.round(tally.share * 100)}% of logged days
                                    </span>
                                  </div>
                                  <p className="mt-0.5 text-[length:var(--text-caption)] leading-relaxed ci-muted">
                                    {tally.count}{" "}
                                    {tally.count === 1 ? "day" : "days"} logged
                                    {tally.topPhase
                                      ? ` · mostly ${PHASE_LABEL[tally.topPhase]}`
                                      : ""}
                                  </p>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mt-3 text-[12px] leading-relaxed ci-muted">
                              No recurring symptom yet, one needs to turn up on several days before
                              it means anything.
                            </p>
                          )}
                          <Details summary="Symptom by phase">
                            <SymptomPhaseGrid rows={store.dayAnalysis.symptomPhase} />
                          </Details>
                        </div>
                      </div>
                    </Card>

                    {/* 3 — meaningful historical changes. */}
                    <WhatChangedPanel analysis={analysis} />

                    {/* 4 — cycle comparisons. */}
                    <CycleComparisonPanel analysis={analysis} days={store.days} />

                    {/* Everything below is depth: kept, folded, one tap away. */}
                    <CollapsibleSection
                      title="Cycle lengths, totals and flow mix"
                      summary="Open the charts and totals"
                    >
                      <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
                        <div className="min-w-0">
                          <p className="text-[length:var(--text-support)] font-medium">Your rhythm over time</p>
                          <p className="mt-1 max-w-[52ch] text-[length:var(--text-caption)] leading-relaxed ci-muted">
                            Each bar is one cycle. Dashed bars are outside the typical length used
                            for the median, kept on the chart, not deleted.
                          </p>
                          <div className="mt-3">
                            <RhythmChart analysis={analysis} />
                          </div>
                        </div>
                        <div className="min-w-0">
                          <StatsStrip analysis={analysis} />
                          <div className="mt-5 border-t pt-4 ci-hair">
                            <p className="type-label">Flow mix</p>
                            <div className="mt-3">
                              <FlowBreakdown analysis={analysis} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </CollapsibleSection>

                    <CollapsibleSection
                      title="Energy, mood, sleep and pain by phase"
                      summary="Open the phase averages"
                    >
                      <div className="grid gap-5 lg:grid-cols-2">
                        <div className="min-w-0">
                          <p className="text-[length:var(--text-support)] font-medium">Across every logged day</p>
                          <div className="mt-4">
                            <VitalDials dayAnalysis={store.dayAnalysis} />
                          </div>
                        </div>
                        <div className="min-w-0 space-y-3">
                          <p className="text-[length:var(--text-support)] font-medium">By estimated phase</p>
                          {[
                            { metric: "energy", label: "Energy", rows: store.dayAnalysis.energyByPhase },
                            { metric: "mood", label: "Mood", rows: store.dayAnalysis.moodByPhase },
                          ].map((metric) => {
                            const n = metric.rows.reduce((sum, r) => sum + r.days, 0);
                            return (
                              <div key={metric.metric}>
                                <div className="flex items-baseline justify-between gap-2">
                                  <p className="text-[length:var(--text-support)] font-medium">{metric.label}</p>
                                  <span className="text-[11px] ci-muted">
                                    {n} {n === 1 ? "log" : "logs"}
                                  </span>
                                </div>
                                <div className="ci-phasebars">
                                  {metric.rows.map((phase) => (
                                    <div key={phase.phase} className="ci-phasebars__row">
                                      <span className="ci-phasebars__label">{PHASE_LABEL[phase.phase]}</span>
                                      <span className="ci-phasebars__track">
                                        <span
                                          className="ci-phasebars__fill"
                                          style={{
                                            width: `${phase.average !== null ? Math.round((phase.average / 5) * 100) : 0}%`,
                                          }}
                                        />
                                      </span>
                                      <span className="ci-phasebars__value">
                                        {phase.average !== null ? phase.average.toFixed(1) : "-"}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                          {!store.dayAnalysis.energyByPhase.some((r) => r.days >= 3) &&
                          !store.dayAnalysis.moodByPhase.some((r) => r.days >= 3) ? (
                            <p className="text-[length:var(--text-caption)] leading-relaxed ci-muted">
                              Phase averages appear once a phase has at least three logged values.
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </CollapsibleSection>

                    <Collapse
                      title="Notes triggered by your record"
                      hint="Each note is tied to something specific and disappears when it stops being true."
                    >
                      <InsightsPanel
                        analysis={analysis}
                        onAddSuggested={preview ? undefined : addSuggestedFromInsights}
                      />
                    </Collapse>

                    <Collapse
                      title="Before your period"
                      hint="What repeats in the five days before each period, counted across your cycles."
                    >
                      <PmsPatternCard logs={logs} days={store.days} />
                    </Collapse>

                    <Collapse
                      title="Day-by-day records"
                      hint="Every logged day, with its flow, symptoms and readings."
                    >
                      <DayLogInsights
                        days={store.days}
                        dayAnalysis={store.dayAnalysis}
                        onEditDate={preview ? undefined : focusDayLog}
                        onDeleteDate={preview ? undefined : store.removeDay}
                        disabled={preview}
                      />
                    </Collapse>
                  </div>
                ) : null}

{/* ------------------------------ history ----------------------- */}
                {tab === "history" ? (
                  <div className="mt-4 space-y-4" role="tabpanel" aria-label="History">
                    <HistoryTable
                      analysis={analysis}
                      logs={logs}
                      disabled={preview}
                      onEdit={editFromHistory}
                      onDelete={deleteFromHistory}
                      onToggleExcluded={toggleExcludedFromHistory}
                      onClearAll={clearAllFromHistory}
                      onExport={exportCsv}
                      onImport={preview ? undefined : openImport}
                      storedOn={
                        store.sync.signedIn && !store.sync.periodsOnDevice ? "account" : "device"
                      }
                    />
                    <p className="text-[length:var(--text-support)] ci-soft">
                      Taking this to a doctor?{" "}
                      <a href="/cycle-report" className="ci-link">
                        Open the one-page summary of your last twelve months
                      </a>{", "}
                      dates, lengths, symptoms and the patterns Bloom noticed, ready to print.
                      Free, always.
                    </p>
                    <ModelNote analysis={analysis} />
                  </div>
                ) : null}
              </>
            )}

            {/* ------------------------------ footer ---------------------------- */}
            <footer className="ci-rise mt-8 border-t pt-5 ci-hair">
              <Disclaimer className="max-w-[76ch]" />
            </footer>
          </>
        )}
      </div>
      {!preview ? (
        <>
          <UndoToast undoable={store.undoable} onUndo={store.undo} onDismiss={store.dismissUndo} />
          <ImportPeriods
            open={importOpen}
            onClose={() => setImportOpen(false)}
            logs={logs}
            today={today}
            onAdd={store.add}
          />
          <CycleSettingsSheet
            open={settingsOpen}
            onClose={() => setSettingsOpen(false)}
            mode={store.mode}
            settings={store.settings}
            today={today}
            onChangeMode={store.setMode}
            predictionsOff={store.predictionsOff}
            onTogglePredictions={store.setPredictionsOff}
            onSetEase={store.setEaseBeforePeriod}
            onSetFertileReminder={store.setFertileReminder}
            onSetPredictionDisplay={store.setPredictionDisplay}
            theme={theme}
            onThemeChange={saveThemeId}
            hasRecords={logs.length > 0 || store.days.length > 0}
            onExport={exportCsv}
            onImport={openImport}
            onClearAll={clearAllFromHistory}
          />
        </>
      ) : null}
    </div>
  );
}

/** A time-of-day hello — small, but it makes the page feel addressed to you. */
/* The shared, rotating hello — see src/lib/voice. */
void CountUp;
function greeting(): string {
  return greetingFor(new Date().getHours());
}
