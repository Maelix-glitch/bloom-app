/**
 * CycleSettingsSheet (M-316) — every cycle preference in one place, on
 * the house BloomSheet (capped height, opaque panel, real backdrop).
 *
 * Sections:
 *   · Tracking mode — the full CycleModeCard logic, moved here verbatim.
 *   · Preferences — predictions display, ease-before-period (gathered in
 *     from Today's PhaseCard; that path still works), and the
 *     fertile-window reminder as its own SEPARATE opt-in (default off),
 *     carrying the H-8 contraception line because it names the fertile
 *     window.
 *   · Look — the eight directions plus Cycle's own twelve themes, each
 *     with its own artwork; the choice rides the existing stored theme
 *     key (bloom.cycle.theme.v1), no new store.
 *   · Your record — CSV export, import, clear all (the same guarded
 *     paths History uses).
 *   · For your doctor — the print section: she picks the parts, the
 *     title and the name; the report itself lives at /cycle-report.
 *
 * Every preference writes through the one settings doc (device +
 * cycle_state cloud row) via the store setters — nothing here keeps a
 * second copy.
 */

import { memo, useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

import { BloomSheet } from "@/components/ui/bloom-sheet";
import { CycleModeCard } from "./CycleModeCard";
import { Button } from "./primitives";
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
import type { CycleMode, CyclePause, CycleSettings } from "@/lib/cycle/periodStore";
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

function CycleSettingsSheetImpl({
  open,
  onClose,
  mode,
  settings,
  today,
  disabled = false,
  onChangeMode,
  predictionsOff,
  onTogglePredictions,
  onSetEase,
  onSetFertileReminder,
  onSetPredictionDisplay,
  theme,
  onThemeChange,
  hasRecords,
  onExport,
  onImport,
  onClearAll,
}: {
  open: boolean;
  onClose: () => void;
  mode: CycleMode;
  settings: CycleSettings;
  today: string;
  disabled?: boolean | undefined;
  onChangeMode: (mode: CycleMode, pause?: Partial<Omit<CyclePause, "since">>) => void;
  predictionsOff: boolean;
  onTogglePredictions: (off: boolean) => void;
  onSetEase: (on: boolean) => void;
  onSetFertileReminder: (on: boolean) => void;
  onSetPredictionDisplay: (display: "ranges" | "best") => void;
  theme: string;
  onThemeChange: (id: string) => void;
  hasRecords: boolean;
  onExport: () => void;
  onImport: () => void;
  onClearAll: () => void;
}) {
  const [clearArmed, setClearArmed] = useState(false);
  const [title, setTitle] = useState("Mrs");
  const [name, setName] = useState("");
  const [parts, setParts] = useState<DoctorPart[]>(DOCTOR_PARTS.map((p) => p.id));

  useEffect(() => {
    if (!open) return;
    const saved = loadReportName();
    setTitle(saved.title);
    setName(saved.name);
    setClearArmed(false);
  }, [open ]);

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
      disabled={disabled}
      onClick={() => onThemeChange(t.id)}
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
      disabled={disabled}
      onClick={() => onThemeChange(t.id)}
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
    <BloomSheet open={open} onClose={onClose} title="Cycle settings" size="lg">
      {/* The sheet renders in a portal outside the page's .ci root, so the
          content carries the class + theme itself — every --ci-* token
          (switch, seg, inputs, theme chips) resolves from here. */}
      <div className="ci ci-settings" data-theme={theme} data-testid="cycle-settings-sheet">
        <h2 className="ci-display text-[22px] leading-tight">Cycle settings</h2>

        {/* ------------------------- tracking mode ------------------------- */}
        <section aria-label="Tracking mode">
          <CycleModeCard
            mode={mode}
            settings={settings}
            today={today}
            disabled={disabled}
            onChange={onChangeMode}
            predictionsOff={predictionsOff}
            onTogglePredictions={onTogglePredictions}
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
              onToggle={onSetEase}
              disabled={disabled}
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
              onToggle={onSetFertileReminder}
              disabled={disabled}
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
                disabled={disabled}
                onClick={() => onSetPredictionDisplay("ranges")}
              >
                Range
              </button>
              <button
                type="button"
                className="ci-seg-item"
                aria-pressed={settings.predictionDisplay === "best"}
                disabled={disabled}
                onClick={() => onSetPredictionDisplay("best")}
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
            <Button size="sm" onClick={onExport} disabled={disabled || !hasRecords}>
              Download CSV
            </Button>
            <Button
              size="sm"
              disabled={disabled}
              onClick={() => {
                onClose();
                onImport();
              }}
            >
              Import history
            </Button>
            {clearArmed ? (
              <Button
                size="sm"
                variant="primary"
                disabled={disabled}
                onClick={() => {
                  onClearAll();
                  setClearArmed(false);
                  onClose();
                }}
              >
                Tap again to clear everything
              </Button>
            ) : (
              <Button size="sm" variant="ghost" disabled={disabled || !hasRecords} onClick={() => setClearArmed(true)}>
                Clear all
              </Button>
            )}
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
                  disabled={disabled}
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
                  disabled={disabled}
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
                    disabled={disabled}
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
      </div>
    </BloomSheet>
  );
}

export const CycleSettingsSheet = memo(CycleSettingsSheetImpl);
