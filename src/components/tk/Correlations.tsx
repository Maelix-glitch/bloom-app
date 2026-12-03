/**
 * Correlations — what moves together in this record.
 *
 * Every line carries the number of days behind it and says plainly that it is
 * an observation. Two things rising together is not one causing the other, and
 * the page never implies that it is.
 */

import { trackerDef, type Correlation } from "@/lib/trackers/core";

export function Correlations({ items }: { items: Correlation[] }) {
  if (items.length === 0) {
    return (
      <p className="text-[length:var(--text-caption)] leading-relaxed ci-muted">
        Correlations appear once two trackers have at least five days logged side by side. Nothing
        here is filled in before that.
      </p>
    );
  }

  return (
    <ul className="space-y-[var(--space-3)]">
      {items.map((c) => {
        const a = trackerDef(c.a);
        const b = trackerDef(c.b);
        const positive = c.r >= 0;
        const magnitude = Math.min(1, Math.abs(c.r));
        return (
          <li key={`${c.a}-${c.b}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-[var(--space-2)]">
              <p className="text-[length:var(--text-caption)] font-medium">
                {a.name} <span className="ci-muted">and</span> {b.name}
              </p>
              <p className="ci-num text-[length:var(--text-meta)] ci-muted">
                {positive ? "moves together" : "moves apart"} · r = {c.r.toFixed(2)} · {c.n} days
              </p>
            </div>
            <div
              className="mt-[var(--space-2)] h-[6px] overflow-hidden rounded-full"
              style={{ background: "color-mix(in oklab, var(--ci-text) 10%, transparent)" }}
              aria-hidden
            >
              <div
                style={{
                  width: `${Math.round(magnitude * 100)}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: positive ? a.accent : b.accent,
                  /* OTT pass: the house curve + signature duration — this
                     bar grew over 0.8s on a foreign cubic-bezier. */
                  transition: "width var(--motion-signature) var(--ease-out-expo)",
                }}
              />
            </div>
            {/* OTT pass: support (13px), matching the page's other insight
                lines (at-finelist) — the sentence is the content here. */}
            <p className="mt-[var(--space-2)] text-[length:var(--text-support)] leading-relaxed ci-soft">
              {c.sentence}
            </p>
          </li>
        );
      })}
      <li>
        <p className="text-[length:var(--text-meta)] leading-relaxed ci-muted">
          These describe your own logged days. They are observations, not causes, and they are not
          advice.
        </p>
      </li>
    </ul>
  );
}

export default Correlations;
