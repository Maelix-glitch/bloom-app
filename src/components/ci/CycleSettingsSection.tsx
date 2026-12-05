/**
 * CycleSettingsSection (M-318) — every cycle preference, living on the
 * main Settings page.
 *
 * Until M-318 these lived in a sheet on the Cycle page itself
 * (CycleSettingsSheet, M-316). The owner ordered the settings button
 * off the Cycle page (2026-12-05 ~12:00 IST: "remove the cycle
 * setting button from the cycle — we will be adding setting related
 * things in the real setting page"), so the sheet's whole contents
 * moved here, verbatim: the tracking mode card, the gathered
 * preferences, the look gallery, the record actions and the doctor
 * print section. Nothing about the plumbing changed — every
 * preference still writes through the one settings doc (device +
 * cycle_state cloud row) via the period store's setters, the theme
 * choice still rides the stored theme key (bloom.cycle.theme.v1),
 * and the report still lives at /cycle-report.
 *
 * The section renders only for someone whose Bloom includes the
 * cycle at all (the onboarding answer). Mode "off" still renders:
 * this section is the way back, exactly as the sheet was.
 *
 * The content carries `.ci` + the cycle theme itself, the way the
 * sheet did — every --ci-* token (switch, seg, inputs, theme chips)
 * resolves from here, and the Settings route loads cycle.css for it.
 */

import { memo, useCallback, useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

import { CycleModeCard } from "./CycleModeCard";
import { ImportPeriods } from "./ImportPeriods";
import { UndoToast } from "./UndoToast";
import { Button } from "./primitives";
import { DotsShredder } from "@/components/dots/DotsControls";
import { BloomSheet } from "@/components/ui/bloom-sheet";
import { Button as UiButton } from "@/components/ui/button";
import { CYCLE_ONLY_ART } from "./cycleArtwork";
import {
  CYCLE_ONLY_THEMES,
  CYCLE_THEMES,
  type CycleTheme,
  type CycleOnlyTheme,
} from "@/lib/cycle/themes";
import {
  DOCTOR_PARTS,
  type DoctorPart,
} from "@/lib/cycle/doctorSummary";
import { daysToCsv, logsToCsv, saveThemeId } from "@/lib/cycle/periodStore";
import { useCycleTheme, usePeriodLog } from "@/hooks/usePeriodLog";
import { useCycleVisible } from "@/hooks/useCycleVisible";
import { localIdentity } from "@/lib/profile/localIdentity";

const REPORT_NAME_KEY = "bloom.cycle.reportName.v1";

function loadReportName(): { title: string; name: string } {
  try {
    const raw = window.localStorage.getItem(REPORT_NAME_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { title?: unknown; name?: unknown };
      return {
        title: parsed.title === "Ms" ? "Ms" : "Mrs",
        name: typeof parsed.name === "string" ? parsed.name : "",
      };
    }
  } catch {
    /* fall through to the device identity */
  }
  /* Prefill from the name on the account where this device knows it.
     Never invented: an unknown name stays blank for her to type. */
  try {
    const local = localIdentity.read();
    if (local && local.displayName.trim() !== "" && local.displayName !== "Bloom User") {
      return { title: "Mrs", name: local.displayName.trim() };
    }
  } catch {
    /* no local identity on this device */
  }
  return { title: "Mrs", name: "" };
}

function saveReportName(title: string, name: string) {
  try {
    window.localStorage.setItem(REPORT_NAME_KEY, JSON.stringify({ title, name }));
  } catch {
    /* non-fatal */
  }
}

function Switch({
  on,
  onToggle,
  disabled,
  label,
}: {
  on: boolean;
  onToggle: (next: boolean) => void;
  disabled?: boolean | undefined;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className="ci-switch"
      data-on={on ? "true" : "false"}
      disabled={disabled}
      onClick={() => onToggle(!on)}
    >
      <span className="ci-switch__thumb" aria-hidden="true" />
    </button>
  );
}

function CycleSettingsSectionImpl() {
  const { optedOut } = useCycleVisible();
  const store = usePeriodLog();
  const [theme] = useCycleTheme();
  const { logs, today, settings } = store;
  const [importOpen, setImportOpen] = useState(false);
  /* M-319: the clear's two-step arm is replaced by the Safety
     Shredder sheet — the clear fires only when the shred completes. */
  const [clearOpen, setClearOpen] = useState(false);
  const [title, setTitle] = useState("Mrs");
  const [name, setName] = useState("");
  const [parts, setParts] = useState<DoctorPart[]>(DOCTOR_PARTS.map((p) => p.id));

  useEffect(() => {
    const saved = loadReportName();
    setTitle(saved.title);
    setName(saved.name);
  }, []);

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

  const clearAll = useCallback(() => {
    store.clearAll();
    store.clearDays();
    setClearOpen(false);
  }, [store.clearAll, store.clearDays]);

  /* The onboarding answer said the cycle isn't part of their Bloom —
     no section, no trace, exactly as the nav treats it. */
  if (optedOut) return null;

  const hasRecords = logs.length > 0 || store.days.length > 0;

  const togglePart = (id: DoctorPart) =>
    setParts((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));

  const reportHref = (() => {
    const q = new URLSearchParams();
    q.set("style", "colour");
    if (parts.length > 0 && parts.length < DOCTOR_PARTS.length) q.set("parts", parts.join(","));
    q.set("title", title);
    if (name.trim() !== "") q.set("name", name.trim());
    return `/cycle-report?${q.toString()}`;
  })();

  const directionChip = (t: CycleTheme) => (
    <button
      key={t.id}
      type="button"
      className="ci-theme-chip"
      aria-pressed={theme === t.id}
      onClick={() => saveThemeId(t.id)}
    >
      <span className="ci-theme-chip__dots" aria-hidden="true">
        {t.palette.slice(3).map((p) => (
          <i key={p.label} style={{ background: p.hex }} />
        ))}
      </span>
      {t.name}
    </button>
  );

  const cycleOnlyCard = (t: CycleOnlyTheme) => (
    <button
      key={t.id}
      type="button"
      className="ci-theme-card"
      aria-pressed={theme === t.id}
      onClick={() => saveThemeId(t.id)}
      data-testid={`cycle-theme-${t.id}`}
    >
      <img src={CYCLE_ONLY_ART[t.id]} alt="" aria-hidden="true" />
      <span className="ci-theme-card__meta">
        <span className="ci-theme-card__name">{t.name}</span>
        <span className="ci-theme-card__mood">{t.mood}</span>
      </span>
      {theme === t.id ? (
        <span className="ci-theme-card__on">
          <Check size={12} aria-hidden /> On
        </span>
      ) : null}
    </button>
  );

  return (
    <section id="pf-cycle" className="pf-section pf-jump" aria-label="Cycle">
      <div className="pf-section-head">
        <div>
          <h2 className="pf-title">Cycle</h2>
        </div>
      </div>
      {/* The content carries the class + theme itself — every --ci-*
          token (switch, seg, inputs, theme chips) resolves from
          here, as it did inside the retired sheet. */}
      <div className="ci ci-settings" data-theme={theme} data-testid="cycle-settings-section">
        {/* ------------------------- tracking mode ------------------------- */}
        <section aria-label="Tracking mode">
          <CycleModeCard
            mode={store.mode}
            settings={settings}
            today={today}
            onChange={store.setMode}
            predictionsOff={store.predictionsOff}
            onTogglePredictions={store.setPredictionsOff}
          />
        </section>

        {/* -------------------------- preferences -------------------------- */}
        <section className="ci-settings__section" aria-label="Preferences">
          <h3 className="type-label">Preferences</h3>

          <div className="ci-settings__row">
            <div>
              <p className="text-[13px] font-medium">Ease this week</p>
              <p className="mt-0.5 text-[length:var(--text-support)] leading-relaxed ci-soft">
                On the days just before a period is due, Today suggests one habit instead of
                two. The same switch as on Today. One preference, two places.
              </p>
            </div>
            <Switch
              label="Ease this week"
              on={settings.easeBeforePeriod === true}
              onToggle={store.setEaseBeforePeriod}
            />
          </div>

          <div className="ci-settings__row">
            <div>
              <p className="text-[13px] font-medium">Fertile-window reminder</p>
              <p className="mt-0.5 text-[length:var(--text-support)] leading-relaxed ci-soft">
                A reminder when the estimated fertile window begins. Off unless you ask for
                it. It is separate from the period reminders.{" "}
                {"Do not use Bloom to prevent pregnancy. It is not a contraceptive."}
              </p>
            </div>
            <Switch
              label="Fertile-window reminder"
              on={settings.fertileReminder === true}
              onToggle={store.setFertileReminder}
            />
          </div>

          <div className="ci-settings__row ci-settings__row--stack">
            <div>
              <p className="text-[13px] font-medium">How the next period is shown</p>
              <p className="mt-0.5 text-[length:var(--text-support)] leading-relaxed ci-soft">
                As a range, or with the single most likely day leading. The stretch is drawn
                either way. The estimate never becomes one bare date.
              </p>
            </div>
            <div className="ci-seg" role="group" aria-label="Prediction display">
              <button
                type="button"
                className="ci-seg-item"
                aria-pressed={settings.predictionDisplay !== "best"}
                onClick={() => store.setPredictionDisplay("ranges")}
              >
                Range
              </button>
              <button
                type="button"
                className="ci-seg-item"
                aria-pressed={settings.predictionDisplay === "best"}
                onClick={() => store.setPredictionDisplay("best")}
              >
                Most likely day
              </button>
            </div>
          </div>
        </section>

        {/* ------------------------------ look ------------------------------ */}
        <section className="ci-settings__section" aria-label="Look">
          <h3 className="type-label">Look</h3>
          <p className="mt-1 text-[length:var(--text-support)] leading-relaxed ci-soft">
            The eight directions re-light the page's one artwork. The twelve below are
            Cycle's own. Each has its own artwork and colours, and they live only on this
            page.
          </p>
          <div className="ci-theme-row mt-3">{CYCLE_THEMES.map(directionChip)}</div>
          <div className="ci-theme-grid mt-3">{CYCLE_ONLY_THEMES.map(cycleOnlyCard)}</div>
        </section>

        {/* --------------------------- your record -------------------------- */}
        <section className="ci-settings__section" aria-label="Your record">
          <h3 className="type-label">Your record</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" onClick={exportCsv} disabled={!hasRecords}>
              Download CSV
            </Button>
            <Button size="sm" onClick={() => setImportOpen(true)}>
              Import history
            </Button>
            <Button size="sm" variant="ghost" disabled={!hasRecords} onClick={() => setClearOpen(true)}>
              Clear all
            </Button>
          </div>
          <p className="mt-2 text-[length:var(--text-caption)] leading-relaxed ci-muted">
            Clearing can be undone from the toast straight after. Export and import use the
            same files as the History tab.
          </p>
        </section>

        {/* -------------------------- for your doctor ------------------------ */}
        <section className="ci-settings__section" aria-label="For your doctor" data-testid="doctor-section">
          <h3 className="type-label">For your doctor</h3>
          <p className="mt-1 text-[length:var(--text-support)] leading-relaxed ci-soft">
            A formal report of your record, issued by Vitalis International, to take to an
            appointment. Choose what goes in. Nothing is included that you did not tick.
          </p>

          <div className="mt-3 grid gap-3 sm:grid-cols-[110px_1fr]">
            <label className="ci-field block">
              <span className="ci-label">Title</span>
              <span className="mt-1.5 block">
                <select
                  className="ci-input"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    saveReportName(e.target.value, name);
                  }}
                  data-testid="doctor-title"
                >
                  <option value="Mrs">Mrs</option>
                  <option value="Ms">Ms</option>
                </select>
              </span>
            </label>
            <label className="ci-field block">
              <span className="ci-label">Your name, as it should appear</span>
              <span className="mt-1.5 block">
                <input
                  type="text"
                  className="ci-input"
                  value={name}
                  maxLength={80}
                  placeholder="Your full name"
                  onChange={(e) => {
                    setName(e.target.value);
                    saveReportName(title, e.target.value);
                  }}
                  data-testid="doctor-name"
                />
              </span>
            </label>
          </div>

          <fieldset className="mt-3">
            <legend className="ci-label">Include in the report</legend>
            <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {DOCTOR_PARTS.map((p) => (
                <label key={p.id} className="ci-checkrow">
                  <input
                    type="checkbox"
                    className="ci-check"
                    checked={parts.includes(p.id)}
                    onChange={() => togglePart(p.id)}
                    data-testid={`doctor-part-${p.id}`}
                  />
                  <span>{p.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a
              href={reportHref}
              className="ci-btn ci-btn--primary ci-btn--sm"
              data-testid="doctor-report-open"
            >
              Open the report
              <ArrowRight size={13} aria-hidden />
            </a>
            <a href="/cycle-report" className="ci-btn ci-btn--ghost ci-btn--sm">
              Plain print view
            </a>
          </div>
          <p className="mt-2 text-[length:var(--text-caption)] leading-relaxed ci-muted">
            Free, always. The report is a summary of what you recorded. It is not a
            diagnosis, and no doctor has verified it.
          </p>
        </section>
        {/* The record actions above promise an undo toast ("Clearing
            can be undone from the toast straight after") — the toast
            rides along, inside the .ci root so its tokens resolve,
            so the promise stays true on this page too. */}
        <UndoToast undoable={store.undoable} onUndo={store.undo} onDismiss={store.dismissUndo} />
      </div>
      <ImportPeriods
        open={importOpen}
        onClose={() => setImportOpen(false)}
        logs={logs}
        today={today}
        onAdd={store.add}
      />
      {/* M-319: the Safety Shredder carries the clear. The heading
          names the record being destroyed, and the clear runs the
          same store path as before, so the undo toast's promise
          ("Clearing can be undone from the toast straight after")
          stays true. */}
      <BloomSheet open={clearOpen} onClose={() => setClearOpen(false)} title="Clear your cycle record">
        <div className="dots-shred">
          <h2 className="dots-shred__title">Clear your cycle record</h2>
          <p className="dots-shred__line">
            Shredding deletes every period you have logged and every daily entry with it.
            Clearing can be undone from the toast straight after.
          </p>
          <DotsShredder
            ariaLabel="Shred your cycle record"
            onShred={clearAll}
          />
          <p className="dots-shred__hint">Press the shredder to clear. Nothing happens until the shred finishes.</p>
          <UiButton type="button" variant="secondary" onClick={() => setClearOpen(false)}>
            Keep my record
          </UiButton>
        </div>
      </BloomSheet>
    </section>
  );
}

export const CycleSettingsSection = memo(CycleSettingsSectionImpl);
