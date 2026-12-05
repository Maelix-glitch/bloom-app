import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, LifeBuoy, Loader2, SendHorizontal } from "lucide-react";

import { useCoachSystem, type CoachMessage } from "@/hooks/useCoachSystem";
import {
  useCoachSystemContext,
  type CoachSystem,
} from "@/components/coach/CoachSystemProvider";
import { buildCoachContext, type CoachHabitData } from "@/lib/coach/intelligence";
import type { MoodEntry } from "@/lib/mood/types";
import type { HabitsStore } from "@/hooks/useHabits";

const DRAFT_KEY = "bloom-coach-draft";

/**
 * A short read from the real Coach: the same grounded responder that powers
 * /coach, fed today's record. One question here continues on the Coach page
 * with the same thread (messages are saved through the same hook).
 *
 * The store comes from the app-wide provider when one is mounted (the
 * root layout mounts it, so this panel, the Coach tab and the orb share
 * one store instance); outside the provider the panel falls back to its
 * own instance, as before.
 */
export function CoachPanel(props: { entries: MoodEntry[]; habitsStore: HabitsStore }) {
  const shared = useCoachSystemContext();
  if (shared) return <CoachPanelView {...props} coach={shared} />;
  return <CoachPanelStandalone {...props} />;
}

function CoachPanelStandalone(props: { entries: MoodEntry[]; habitsStore: HabitsStore }) {
  const coach = useCoachSystem();
  return <CoachPanelView {...props} coach={coach} />;
}

function CoachPanelView({
  entries,
  habitsStore,
  coach,
}: {
  entries: MoodEntry[];
  habitsStore: HabitsStore;
  coach: CoachSystem;
}) {
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [reply, setReply] = useState<CoachMessage | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  /* the coach reads habits from the localStorage mirror at mount; hand it
     the live set instead so the read is never stale */
  const habitData = useMemo<CoachHabitData>(
    () =>
      habitsStore.habits.length === 0
        ? coach.habitData
        : {
            available: true,
            habits: habitsStore.habits.map((h) => ({
              id: h.id,
              name: h.name,
              frequency: h.frequency,
              days: h.days,
              timesPerWeek: h.timesPerWeek,
              reminderTime: h.reminderTime,
              priority: h.priority,
              tags: h.tags,
              goal: h.goal,
              startDate: h.startDate,
            })),
            logs: habitsStore.logs.map((l) => ({ habitId: l.habitId, date: l.date })),
          },
    [coach.habitData, habitsStore.habits, habitsStore.logs],
  );

  const memories = useMemo(
    () =>
      coach.memories.map((m) => ({
        id: m.id,
        category: m.category,
        text: m.text,
        pinned: m.pinned,
        learnedAt: m.learnedAt ?? "",
      })),
    [coach.memories],
  );

  const lastCoach = [...coach.messages].reverse().find((m) => m.role === "coach") ?? null;
  const shown = reply ?? lastCoach;
  const plan = shown?.blocks.find((b) => b.type === "plan");

  const ask = async () => {
    const text = draft.trim();
    if (!text || thinking) return;
    if (!coach.profileId) {
      try {
        window.sessionStorage.setItem(DRAFT_KEY, text);
      } catch {
        /* private mode */
      }
      setNotice("Sign in on the Coach page to send a private message, your draft is kept.");
      return;
    }
    setThinking(true);
    setNotice(null);
    const userMessage: CoachMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      time: new Date().toISOString(),
      paragraphs: [text],
      sources: [],
      blocks: [],
      status: "sent",
    };
    try {
      const response = await coach.requestResponse({
        text,
        mode: "ask",
        context: buildCoachContext(entries, memories, habitData, "ask", text),
        history: [...coach.messages, userMessage],
      });
      const coachMessage: CoachMessage = {
        id: `coach-${Date.now()}`,
        role: "coach",
        time: new Date().toISOString(),
        paragraphs: response.paragraphs,
        sources: response.sources,
        blocks: response.blocks,
        status: "sent",
      };
      coach.setMessages((current) => [...current, userMessage, coachMessage]);
      setReply(coachMessage);
      setDraft("");
      const saved = await Promise.all([
        coach.saveMessage(userMessage),
        coach.saveMessage(coachMessage),
      ]);
      if (saved.some((ok) => !ok))
        setNotice("Answered, but the thread couldn't be saved to your account just now.");
    } catch (e) {
      console.warn("[bloom:home] coach ask:", e);
      setNotice("Bloom couldn't answer that just now.");
    } finally {
      setThinking(false);
    }
  };

  return (
    <section className="home-panel p-[var(--space-4)]" aria-labelledby="home-coach-title">
      <header className="flex items-center justify-between">
        <h2 id="home-coach-title" className="flex items-center gap-[var(--space-2)] font-display text-xl">
          <LifeBuoy className="size-4.5 text-primary" /> Coach
        </h2>
        <Link
          to="/coach"
          className="flex items-center gap-[var(--space-1)] text-xs text-muted-foreground hover:text-foreground"
        >
          Open <ArrowUpRight className="size-4.5" />
        </Link>
      </header>

      <div className="mt-[var(--space-4)] space-y-[var(--space-2)] text-[length:var(--text-support)] leading-relaxed">
        {shown ? (
          <>
            {shown.paragraphs.slice(0, 2).map((p, i) => (
              <p key={i} className={i === 0 ? "" : "text-muted-foreground"}>
                {p}
              </p>
            ))}
            {plan && plan.type === "plan" ? (
              <ul className="mt-[var(--space-2)] space-y-[var(--space-2)] rounded-xl border border-border bg-surface-2/40 p-[var(--space-3)]">
                {plan.steps.slice(0, 4).map((s, i) => (
                  <li
                    key={i}
                    className="flex items-baseline justify-between gap-[var(--space-3)] text-[length:var(--text-caption)]"
                  >
                    <span>{s.label}</span>
                    {s.time ? (
                      <span className="shrink-0 text-[length:var(--text-micro)] text-muted-foreground">
                        {s.time}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}
            {shown.sources.length ? (
              <p className="text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-meta)] text-muted-foreground/80">
                From {shown.sources.slice(0, 3).join(" · ")}
              </p>
            ) : null}
          </>
        ) : (
          /* M-328: shaped pulse lines in the answer's own shape — the
             spinner + "Reading your record…" line was a spinner-block
             where the layout is known. The panel's aria state is
             carried by the section landmark; the lines are the one
             treatment. */
          <div className="space-y-2" aria-hidden="true">
            <span className="block h-4 w-3/5 animate-pulse rounded-full bg-surface-2/60" />
            <span className="block h-4 w-4/5 animate-pulse rounded-full bg-surface-2/60" />
            <span className="block h-4 w-2/5 animate-pulse rounded-full bg-surface-2/60" />
          </div>
        )}
      </div>

      <form
        className="mt-[var(--space-4)] flex items-center gap-[var(--space-2)] rounded-full border border-border bg-surface-2/50 p-[var(--space-1)] pl-[var(--space-3)]"
        onSubmit={(e) => {
          e.preventDefault();
          void ask();
        }}
      >
        <label htmlFor="home-coach-draft" className="sr-only">
          Ask the coach
        </label>
        <input
          id="home-coach-draft"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask about your sleep, mood, cycle…"
          className="min-w-0 flex-1 bg-transparent py-[var(--space-2)] text-[length:var(--text-support)] outline-none placeholder:text-muted-foreground/70"
        />
        <button
          type="submit"
          disabled={thinking || !draft.trim()}
          aria-label="Send"
          className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-surface transition-colors enabled:hover:border-primary/60 disabled:opacity-50"
        >
          {thinking ? (
            <Loader2 className="size-4.5 animate-spin" />
          ) : (
            <SendHorizontal className="size-4.5" />
          )}
        </button>
      </form>
      {notice ? (
        <p className="mt-[var(--space-2)] text-[length:var(--text-meta)] text-muted-foreground" role="status">
          {notice}{" "}
          {!coach.profileId ? (
            <Link to="/coach" className="underline underline-offset-2 hover:text-foreground">
              Go to Coach
            </Link>
          ) : null}
        </p>
      ) : null}
    </section>
  );
}
