import { useCallback, useMemo, useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Loader2, PenLine, Sparkles } from "lucide-react";

import { useMoodSystem } from "@/hooks/useMoodSystem";
import { usualMood } from "@/lib/smart/usual";
import { todayKey } from "@/lib/cycle/predict";
import type { MoodEntry } from "@/lib/mood/types";
import { Hero } from "@/components/mood/Hero";
import { MoodChart } from "@/components/mood/MoodChart";
import { Heatmap } from "@/components/mood/Heatmap";
import { Emotions } from "@/components/mood/Emotions";
import { Calendar } from "@/components/mood/Calendar";
import { Timeline } from "@/components/mood/Timeline";
import { Correlations } from "@/components/mood/Correlations";
import { Patterns, Anomalies } from "@/components/mood/Patterns";
import { Distribution } from "@/components/mood/Distribution";
import { Insights } from "@/components/mood/Insights";
import { History } from "@/components/mood/History";
import { Composer } from "@/components/mood/Composer";
import { MoodUndo } from "@/components/mood/MoodUndo";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { Reveal } from "@/components/mood/primitives";

export const Route = createFileRoute("/mood/intelligence")({
  head: () => ({
    meta: [
      { title: "Bloom - Mood Intelligence" },
      {
        name: "description",
        content:
          "Bloom is a private record of your mood, sleep, habits and cycle, with the patterns worked out from what you log.",
      },
    ],
  }),
  component: MoodIntelligencePage,
});

function EmptyState({ onCompose }: { onCompose: () => void }) {
  return (
    <Reveal delay={120} className="mx-auto max-w-[680px] pt-10 text-center">
      <p className="eyebrow mb-4 flex items-center justify-center gap-2">
        <Sparkles className="size-3.5 text-gold" /> Begin the record
      </p>

      <h2 className="display text-[30px] leading-tight sm:text-[40px]">
        The intelligence arrives
        <br />
        <span className="bg-gradient-to-r from-gold-soft via-gold to-amber bg-clip-text text-transparent">
          once you do.
        </span>
      </h2>

      <p className="mx-auto mt-4 max-w-[52ch] text-[length:var(--text-callout)] leading-relaxed text-muted-foreground">
        Every chart, correlation and insight on this page is computed only from your own check-ins.
        Log your first entry to begin your private Mood Intelligence record.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onCompose}
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[length:var(--text-support)] font-medium text-background transition-transform duration-[var(--motion-signature)] hover:scale-[1.03]"
          style={{
            background: "var(--gold)",
          }}
        >
          <PenLine className="size-4" /> Log your first entry
        </button>
      </div>
    </Reveal>
  );
}

function MoodIntelligencePage() {
  const navigate = useNavigate();
  const system = useMoodSystem();
  const usual = useMemo(() => usualMood(system.entries, todayKey()), [system.entries]);
  const { loading, entries, analytics: a, emotionFilter, setEmotionFilter, authError } = system;

  const [composerOpen, setComposerOpen] = useState(false);
  const [editing, setEditing] = useState<MoodEntry | null>(null);

  const openNew = useCallback(() => {
    setEditing(null);
    setComposerOpen(true);
  }, []);

  // Stable callbacks so the memoised panels below don't re-render on every
  // range switch.
  const openEdit = useCallback((entry: MoodEntry) => {
    setEditing(entry);
    setComposerOpen(true);
  }, []);

  const shareStory = useCallback(
    (e: MoodEntry) =>
      navigate({
        to: "/profile",
        search: { story: `${e.note?.trim() ? "reflection" : "mood"}:${e.id}` },
      }),
    [navigate],
  );

  return (
    <div className="app-shell relative min-h-screen bg-background text-foreground">
      {/* No <Atmosphere /> here: the opaque .app-shell sits above its -z-10
          layer so it was never visible on this page — only its 11 looping
          animations and rAF spotlight were running. */}

      <main className="relative min-w-0 w-full px-5 pb-28 pt-6 sm:px-8 sm:pt-7 lg:px-10 lg:pb-24 lg:pt-7">
        <Link
          to="/mood"
          className="mono mb-8 inline-flex items-center gap-2 text-[length:var(--text-meta)] uppercase tracking-[var(--tracking-meta)] text-faint-strong transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" /> Mood
        </Link>
        <Reveal>
          <Hero system={system} onCompose={openNew} />
        </Reveal>

        {authError && entries.length === 0 ? (
          <div className="panel mx-auto mt-12 max-w-[680px] p-7 text-center">
            <p className="eyebrow mb-3">Mood Intelligence</p>
            <h2 className="display text-[28px]">Your private record is waiting.</h2>
            <p className="mt-3 text-[length:var(--text-callout)] text-muted-foreground">
              {authError}
            </p>
            <button
              type="button"
              onClick={openNew}
              className="mono mt-6 rounded-full border border-border px-5 py-2.5 text-[length:var(--text-meta)] uppercase tracking-[var(--tracking-meta)] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              Log an entry on this device
            </button>
          </div>
        ) : loading ? (
          <div className="flex items-center justify-center gap-3 py-32 text-faint">
            <Loader2 className="size-4 animate-spin" />
            <span className="mono text-[length:var(--text-meta)] uppercase tracking-[var(--tracking-meta)]">
              Reading your record…
            </span>
          </div>
        ) : entries.length === 0 ? (
          <EmptyState onCompose={openNew} />
        ) : (
          <div className="mt-14 flex flex-col gap-6">
            {/* Chapter signposts (F-41, M-204): thirteen sections read
                as three chapters — same content, same order. */}
            <ChapterMark label="Your patterns" />
            <Reveal delay={80}>
              <MoodChart days={a.days} usualMood={usual?.mood ?? null} />
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-2">
              <Reveal delay={120}>
                <Emotions stats={a.emotions} filter={emotionFilter} onFilter={setEmotionFilter} />
              </Reveal>

              <Reveal delay={160}>
                <Heatmap cells={a.heatmap} />
              </Reveal>
            </div>

            <ChapterMark label="Your rhythm" />
            <div className="grid gap-6 lg:grid-cols-5">
              <Reveal delay={120} className="lg:col-span-3">
                <Calendar days={a.allDays} />
              </Reveal>

              <Reveal delay={160} className="lg:col-span-2">
                <Timeline days={a.days} />
              </Reveal>
            </div>

            <Reveal delay={100} className="scroll-mt-6" id="relationships">
              <Correlations correlations={a.correlations} />
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-2">
              <Reveal delay={120}>
                <Patterns patterns={a.patterns} />
              </Reveal>

              <Reveal delay={160}>
                <Anomalies anomalies={a.anomalies} />
              </Reveal>
            </div>

            <Reveal delay={100}>
              <Distribution buckets={a.distribution} volatility={a.volatility} />
            </Reveal>

            <Reveal delay={120}>
              <Insights insights={a.insights} tier={a.tier} />
            </Reveal>

            <ChapterMark label="Your history" />
            <Reveal delay={140}>
              <History
                entries={entries}
                onEdit={openEdit}
                onDelete={(id) => {
                  // History hands over only the id; the undo needs the
                  // whole entry, looked up from the same record.
                  const entry = entries.find((e) => e.id === id);
                  if (entry) system.removeEntryWithUndo(entry);
                }}
                onShareStory={shareStory}
              />
            </Reveal>

            {/* F-41 (M-204): the page no longer ends on a destructive
                action — the mood reset lives in Settings → Account &
                data now, beside the account's other data controls.
                The footer keeps its one quiet line. */}
            <footer className="mt-6 border-t border-border pt-6">
              <p className="mono text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-meta)] text-faint-strong">
                Bloom · your data is saved securely to your private account
              </p>
            </footer>
          </div>
        )}
      </main>

      <Composer
        open={composerOpen}
        initial={editing}
        onClose={() => setComposerOpen(false)}
        onSave={system.saveEntry}
        onDelete={(entry) => system.removeEntryWithUndo(entry)}
        usual={usual}
      />

      <MoodUndo
        undoable={system.undoable}
        onUndo={system.undoRemove}
        onDismiss={system.dismissUndo}
      />
    </div>
  );
}
