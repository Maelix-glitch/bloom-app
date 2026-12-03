import { memo } from "react";
import dayjs from "dayjs";

import type { Anomaly, DetectedPattern } from "@/lib/mood/types";
import {
  EvidencePill,
  Insufficient,
  Panel,
  SectionHead,
  accentText,
  accentVar,
  type Accent,
} from "./primitives";
import { cn } from "@/lib/utils";

function PatternsImpl({ patterns }: { patterns: DetectedPattern[] }) {
  return (
    <Panel className="p-[var(--space-5)]" glow="sage">
      <SectionHead
        title="Recurring patterns"
        sub="Behavioural splits found in your own history, each with the sample it was derived from."
      />
      {patterns.length === 0 ? (
        <Insufficient>
          Patterns appear once you have logged enough days on both sides of a behaviour.
        </Insufficient>
      ) : (
        <div className="grid gap-[var(--space-3)] md:grid-cols-2">
          {patterns.map((p) => {
            const accent = p.accent as Accent;
            return (
              <article
                key={p.id}
                className="relative overflow-hidden rounded-[var(--radius-control)] border border-border bg-surface-2/40 p-[var(--space-4)] transition-colors hover:border-border-strong"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px"
                  style={{ background: accentVar[accent], opacity: 0.6 }}
                />
                <div className="flex items-start justify-between gap-[var(--space-3)]">
                  <p
                    className={cn(
                      "text-[length:var(--text-support)] font-medium",
                      accentText[accent],
                    )}
                  >
                    {p.title}
                  </p>
                  {p.delta ? (
                    <span className="numeric text-[length:var(--text-body)] text-foreground">
                      {p.delta}
                    </span>
                  ) : null}
                </div>
                <p className="mt-[var(--space-2)] text-[length:var(--text-caption)] leading-relaxed text-muted-foreground">
                  {p.statement}
                </p>
                <div className="mono mt-[var(--space-3)] flex flex-wrap gap-x-[var(--space-4)] gap-y-[var(--space-1)] text-[length:var(--text-meta)]">
                  {p.metrics.map((m) => (
                    <span key={m.label} className="text-faint">
                      {m.label} <span className="text-foreground">{m.value}</span>
                    </span>
                  ))}
                </div>
                <div className="mt-[var(--space-3)]">
                  <EvidencePill evidence={p.evidence} n={p.n} />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </Panel>
  );
}

function AnomaliesImpl({ anomalies }: { anomalies: Anomaly[] }) {
  return (
    <Panel className="p-[var(--space-5)]" glow="rose">
      <SectionHead
        title="Days that broke the pattern"
        sub="Statistical deviations beyond 1.6σ from your baseline, with the context recorded that day."
      />
      {anomalies.length === 0 ? (
        <Insufficient>
          No significant deviations detected, or not enough history to judge yet.
        </Insufficient>
      ) : (
        <div className="flex flex-col divide-y divide-border">
          {anomalies.map((a) => (
            <div key={a.date} className="flex flex-wrap items-center gap-[var(--space-4)] py-[var(--space-3)]">
              <span
                className={cn(
                  "mono rounded-full border px-[var(--space-3)] py-[var(--space-1)] text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-meta)]",
                  a.kind === "high" ? "border-sage/40 text-sage" : "border-rose/40 text-rose",
                )}
              >
                {a.kind === "high" ? "peak" : "dip"}
              </span>
              <span className="text-[length:var(--text-support)] text-foreground">
                {dayjs(a.date).format("ddd, MMM D YYYY")}
              </span>
              <span className="numeric text-[length:var(--text-body)] text-foreground">
                {a.mood.toFixed(1)}
              </span>
              <span
                className={cn(
                  "mono text-[length:var(--text-meta)]",
                  a.deviation > 0 ? "text-sage" : "text-rose",
                )}
              >
                {a.deviation > 0 ? "+" : ""}
                {a.deviation.toFixed(2)} vs {a.baseline.toFixed(2)} baseline
              </span>
              <span className="mono ml-auto flex flex-wrap gap-x-[var(--space-4)] text-[length:var(--text-meta)] text-faint-strong">
                {a.context.map((c) => (
                  <span key={c.label}>
                    {c.label} <span className="text-muted-foreground">{c.value}</span>
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}

export const Patterns = memo(PatternsImpl);
export const Anomalies = memo(AnomaliesImpl);
