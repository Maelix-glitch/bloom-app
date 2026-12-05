/**
 * Your body — the body record's home on Profile (M-300; the
 * editor removed by M-317).
 *
 * Slice C (M-298) took the Body & daily targets section out of
 * Trackers and surfaced four inputs that lived only there: the
 * BodyForm editor, the weigh-in logger and its history, the M-268
 * hot-day water switch, and the M-279 clear-body-data control.
 * Slice E (M-300) re-homed them here, beside the Assessment's
 * starting point (decision 2026-12-03 ~22:21 IST).
 *
 * M-317 (owner order 2026-12-05): the BodyForm editor is REMOVED
 * from this page, completely. The Assessment is the one place the
 * body numbers are set — the "Your starting point" card on this
 * same page carries its Retake — so a second editor here only
 * duplicated it. What stays is what the editor never owned: the
 * weigh-in logger and its history (the feed Adaptation V2's trend
 * re-anchoring reads), the hot-day water switch, and the
 * clear-body-data control, each writing through the same hooks
 * and stores as before. The data layer is untouched: the
 * Assessment-led profile still resolves and mirrors into
 * health.body.v1 exactly as it did (M-267), and targets compute
 * from it unchanged. BodyForm itself still exists inside
 * HealthTools (the unmounted shell) — this slice removes only
 * its Profile mount.
 */

import { useState, type CSSProperties } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Ruler,
  Scale,
  Trash2,
} from "lucide-react";

import { NUM } from "@/components/health/HealthTools";
import { DotsShredder } from "@/components/dots/DotsControls";
import { BloomSheet } from "@/components/ui/bloom-sheet";
import { Button } from "@/components/ui/button";
import { useBodyProfile } from "@/hooks/useBodyProfile";
import { formatDate } from "@/lib/cycle/predict";
import { usePrefValue } from "@/lib/prefsStore";
import { waterHeatCopy } from "@/lib/reasons";
import {
  WATER_HEAT_KEY,
  parseWaterHeatAllowance,
  setWaterHeatAllowance,
} from "@/lib/trackers/waterHeat";
import { cn } from "@/lib/utils";

export function BodySection() {
  const body = useBodyProfile();
  /* M-268: the hot-day water switch — the same preference the
     water card hosted. useBodyProfile's own targets resolve with
     the flag, so flipping it here moves every surface, exactly
     as it did there. */
  const waterHeatOn = usePrefValue(WATER_HEAT_KEY, parseWaterHeatAllowance, false);
  const [weighIn, setWeighIn] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  /* M-319: the clear's confirm is the Safety Shredder sheet now —
     the sheet opens here, and the clear itself fires only from the
     shredder's completion (see the sheet below). */
  const [clearOpen, setClearOpen] = useState(false);

  const lastWeighIns = body.weighIns.slice(-6).reverse();
  const weightDelta =
    body.weighIns.length >= 2
      ? Math.round(
          (body.weighIns[body.weighIns.length - 1]!.kg - body.weighIns[0]!.kg) * 10,
        ) / 10
      : null;

  const doWeighIn = () => {
    const value = NUM(weighIn);
    if (!value) return;
    body.logWeight(value);
    setWeighIn("");
    setSaved(`Today's weight saved, ${value} kg.`);
    window.setTimeout(() => setSaved(null), 3200);
  };

  /* Clearing is destructive. M-319: the house two-tap is replaced
     by the Safety Shredder — this runs only when the shred
     completes inside the sheet, never from a plain tap. */
  const clearBodyData = () => {
    body.clear();
    setWeighIn("");
    setClearOpen(false);
  };

  return (
    <div className="pf-card pf-card--pad">
      <div className="pf-section-head">
        <div>
          <h2 className="pf-title">Your body</h2>
        </div>
      </div>

      {/* The remaining controls keep their own dress — the .bt-*
          family in health-tools.css, which arrives with the
          HealthTools import. That family's two surface vars were
          defined by the old section's shell, so the wrapper sets
          them here instead. */}
      <div
        style={
          {
            "--bt-line": "var(--border)",
            "--bt-fill": "var(--surface)",
          } as CSSProperties
        }
      >
        <article className="bt-weigh">
              <div className="bt-weigh__head">
                <p className="bt-card__label">
                  <Scale className="size-3.5" strokeWidth={1.8} aria-hidden />
                  Weight check-in
                </p>
                {weightDelta !== null ? (
                  <span className={cn("bt-delta", weightDelta <= 0 ? "is-down" : "is-up")}>
                    {weightDelta <= 0 ? (
                      <ArrowDownRight className="size-3.5" aria-hidden />
                    ) : (
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    )}
                    {Math.abs(weightDelta)} kg since your first entry
                  </span>
                ) : null}
              </div>
              <div className="bt-weigh__row">
                <label className="bt-field bt-field--inline">
                  <span className="sr-only">Today's weight in kg</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    value={weighIn}
                    placeholder={`${body.profile.weightKg ?? 70}`}
                    step={0.1}
                    min={25}
                    max={350}
                    onChange={(event) => setWeighIn(event.target.value)}
                  />
                  <span className="bt-field__suffix">kg</span>
                </label>
                <button type="button" className="bt-primary bt-primary--sm" onClick={doWeighIn}>
                  Log today
                </button>
              </div>
              {saved ? (
                <p className="bt-saved" role="status">
                  {saved}
                </p>
              ) : null}
              {lastWeighIns.length > 0 ? (
                <ul className="bt-log">
                  {lastWeighIns.map((entry) => (
                    <li key={entry.date}>
                      <span>{formatDate(entry.date)}</span>
                      <b>{entry.kg} kg</b>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="bt-note">No weigh-ins yet. One a week is plenty.</p>
              )}
              <div className="bt-weigh__foot">
                {body.profile.heightCm != null ? (
                  <p className="bt-note">
                    <Ruler className="mr-1 inline size-3" aria-hidden />
                    Height {body.profile.heightCm} cm · logged privately on your account.
                  </p>
                ) : null}
                <button type="button" className="bt-danger" onClick={() => setClearOpen(true)}>
                  <Trash2 className="size-3.5" aria-hidden />
                  Clear body data
                </button>
              </div>
            </article>

            {/* M-268: the switch stood on the water card, the
                surface that showed the figure it moves. Here it
                stands under the weigh-in, in the section that owns
                the body inputs. Same preference, same copy. */}
            <button
              type="button"
              role="switch"
              aria-checked={waterHeatOn}
              className="bt-switch-row"
              onClick={() => setWaterHeatAllowance(!waterHeatOn)}
            >
              <span className="bt-switch-row__text">
                <span className="bt-switch-row__label">{waterHeatCopy().label}</span>
                <span className="bt-switch-row__line">{waterHeatCopy().line}</span>
              </span>
              <span className="bt-switch" data-on={waterHeatOn} aria-hidden>
                <span className="bt-switch-knob" />
              </span>
            </button>
      </div>

      {/* M-319: the Safety Shredder carries the clear. The heading
          names the record being destroyed (the component's sliced
          document is its own fixed visual), the consequence stands
          in plain words above the control, and nothing clears until
          the shred completes. */}
      <BloomSheet open={clearOpen} onClose={() => setClearOpen(false)} title="Clear body data">
        <div className="dots-shred">
          <h2 className="dots-shred__title">Clear your body record</h2>
          <p className="dots-shred__line">
            Shredding resets your body details, height, weight and goal, and deletes every
            weigh-in you have logged. This cannot be undone.
          </p>
          <DotsShredder
            ariaLabel="Shred your body record"
            onShred={clearBodyData}
          />
          <p className="dots-shred__hint">Press the shredder to clear. Nothing happens until the shred finishes.</p>
          <Button type="button" variant="secondary" onClick={() => setClearOpen(false)}>
            Keep my record
          </Button>
        </div>
      </BloomSheet>
    </div>
  );
}
