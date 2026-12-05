/**
 * MoodPage — the Mood page, laid out exactly like the harmonious-dashboard
 * model (hero window → log your mood → your mood journey → mood distribution
 * → quick insights → streak & consistency → closing banner), with every
 * number read from the real Mood record:
 *
 *   • the six faces are quick check-ins — tapping one saves a MoodEntry
 *     (mood / energy / stress / emotion) through the same storage the
 *     Composer uses; the face lit up is today's latest entry;
 *   • the quiet "Log with a note" action opens the full Composer (note,
 *     context signals, edits) — the faces are the one primary entry (M-135);
 *   • journey = the last 7 logged days, distribution = the real buckets over
 *     the selected range, insights = evidence-backed lines only, streak = the
 *     analytics layer's streak; the rest of Mood Intelligence (heatmap,
 *     correlations, patterns, calendar, history) lives one tap away.
 *
 * The model's own sidebar is ignored on purpose: Bloom's shared rail (AppNav)
 * is the chrome here, and the avatar block the model shows under its sidebar
 * lives at the foot of that rail (HomeSidebar → RailProfile).
 *
 * Phone scale: type and faces run ~15% smaller than desktop through the base
 * Tailwind classes, while the roomy padding and gaps stay untouched — small
 * elements, generous air. The sm:/lg: variants carry full desktop scale.
 */

import { useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  ArrowDown,
  ChartNoAxesColumn,
  Check,
  ChevronDown,
  Gift,
  Leaf,
  Quote,
  Sun,
  Zap,
} from "lucide-react";

import { BloomIcon } from "@/components/icons/BloomIcon";
import { NotificationBell } from "@/components/notifications/NotificationCenter";
import heroWindow from "@/assets/mood/hero-window.jpg";
import flowerBranch from "@/assets/mood/flower-branch.jpg";
import bokeh from "@/assets/mood/bokeh.jpg";
import candle from "@/assets/mood/candle.jpg";
import mountainLake from "@/assets/mood/mountain-lake.jpg";

import type { MoodSystem } from "@/hooks/useMoodSystem";
import type { MoodEntry, RangeKey } from "@/lib/mood/types";
import { contextFromTrackerDay, fillContext } from "@/lib/mood/context";
import { loadDays as loadTrackerDays } from "@/lib/trackers/store";
import { hasSupabaseConfig } from "@/lib/supabase";
import {
  PAGE_MOODS,
  distributionNote,
  distributionSlices,
  entryFromFace,
  faceForEntry,
  journeyPoints,
  localDay,
  quickInsights,
  streakLine,
  todayEntry,
  weekDots,
  consistencyDelta,
  type PageMood,
} from "@/lib/mood/page";
import { longDate } from "@/lib/home/today";
import { ProfileAvatar } from "@/components/profile/ProfileAvatar";
import type { BloomAccent } from "@/lib/profile/types";

import { LiquidGlassScene } from "@/components/glass/LiquidGlassScene";
import { SectionHead as SharedSectionHead } from "@/components/ui/SectionHead";

import { MOOD_LABELS, MoodBlob } from "./MoodBlob";
import "@/styles/mood.css";
import { MoodJourneyChart } from "./MoodJourneyChart";
import { MoodDonut } from "./MoodDonut";
import { MoodGraph, MoodGraphSkeleton } from "./MoodGraph";
import { useEverReady } from "@/hooks/useEverReady";
import { useThemeArt } from "@/hooks/useThemeArt";

export type MoodPageIdentity = {
  displayName: string | null;
  avatarPath: string | null;
  accent: BloomAccent;
  signedIn: boolean;
};

export function MoodPage({
  system,
  identity,
  onCompose,
  onEdit,
}: {
  system: MoodSystem;
  identity: MoodPageIdentity;
  onCompose: () => void;
  onEdit: (entry: MoodEntry) => void;
}) {
  const { entries, analytics: a, loading, sync, range, rangeKey, setRangeKey } = system;
  const today = useMemo(() => localDay(new Date().toISOString()), []);
  const todays = useMemo(() => todayEntry(entries, today), [entries, today]);
  const selected: PageMood | null = todays ? faceForEntry(todays) : null;
  const [saving, setSaving] = useState<PageMood | null>(null);

  /* Device first: a check-in is always possible; the account catches up. */
  const canSave = true;

  const tap = async (face: PageMood) => {
    if (!canSave || saving) return;
    setSaving(face);
    try {
      // Re-logging today replaces today's quick entry instead of stacking a
      // second one; a Composer entry with a note is left alone.
      const replace = todays && todays.tags.includes("quick-log") ? todays : null;
      const fresh = withTrackerContext(entryFromFace(face));
      await system.saveEntry(replace ? { ...fresh, id: replace.id } : fresh);
    } finally {
      setSaving(null);
    }
  };

  const journey = useMemo(() => journeyPoints(a.days, 7), [a.days]);
  const slices = useMemo(() => distributionSlices(a.days), [a.days]);
  const insights = useMemo(
    () =>
      quickInsights({
        entries: a.periodEntries,
        days: a.days,
        avg: a.avg,
        prevAvg: a.prevAvg,
        changePct: a.changePct,
        volatility: a.volatility.avgDelta,
        emotions: a.emotions,
      }),
    [a],
  );
  const dots = useMemo(() => weekDots(a.allDays, today), [a.allDays, today]);
  const delta = useMemo(() => consistencyDelta(a.allDays, today), [a.allDays, today]);
  const loggedThisWeek = dots.filter(Boolean).length;

  const firstName = identity.displayName ? identity.displayName.split(" ")[0]! : null;

  /* B9 — latched: background refetches never re-flash the skeleton. */
  const graphReady = useEverReady(!loading);

  return (
    <div className="page space-y-[var(--space-8)] pt-[var(--space-5)] sm:pt-[var(--space-6)] md:space-y-[var(--space-12)] lg:pt-[var(--space-6)]">
      <div className="mm-enter" data-order="0">
        <TopBar identity={identity} />
      </div>

      <div className="mm-enter" data-order="0">
        <Hero
          firstName={firstName}
          todays={todays}
          selected={selected}
          onCompose={onCompose}
          onEdit={onEdit}
        />
      </div>

      <div className="mm-enter" data-order="1">
        <LogMood
          selected={selected}
          saving={saving}
          disabled={!canSave}
          sync={sync}
          onRetry={() => void system.retrySync()}
          onSelect={(m) => void tap(m)}
          onCompose={onCompose}
        />
      </div>

      <div className="mm-enter" data-order="2">
        <MoodJourney
          loading={loading}
          points={journey}
          rangeKey={rangeKey}
          rangeLabel={range.label}
          onRange={setRangeKey}
          avg={a.avg}
          changePct={a.changePct}
          best={a.bestDay?.date ?? null}
        />
      </div>

      <div className="mm-enter" data-order="3">
        {/* B9 — the web only draws once the record has real data. First paint
            with empty stores used to draw a hollow, broken-looking web. */}
        {graphReady ? (
          <MoodGraph days={a.allDays} entries={entries} correlations={a.correlations} />
        ) : (
          <MoodGraphSkeleton />
        )}
      </div>

      <div className="mm-enter" data-order="4">
        <MoodDistribution
          slices={slices}
          total={a.days.length}
          note={distributionNote(a.days, range.label)}
          rangeKey={rangeKey}
          rangeLabel={range.label}
          onRange={setRangeKey}
        />
      </div>

      <div className="mm-enter" data-order="5">
        <QuickInsights insights={insights} entries={entries.length} />
      </div>

      <div className="mm-enter" data-order="6">
        <Streak
          streak={a.streak}
          dots={dots}
          delta={delta}
          line={streakLine(a.streak, delta, loggedThisWeek)}
        />
      </div>

      <div className="mm-enter" data-order="7">
        <ClosingBanner />
      </div>
    </div>
  );
}

/* --------------------------------- top bar -------------------------------- */

function TopBar({ identity }: { identity: MoodPageIdentity }) {
  return (
    <header className="flex items-center justify-between gap-4">
      {/* Local date, client-authoritative — same hydration guard as Today. */}
      <p className="text-xs text-muted-foreground" suppressHydrationWarning>
        {longDate(new Date())}
      </p>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {/* Phone shell carries the bell and the rewards tab — desktop pair only. */}
        <NotificationBell className="hidden lg:grid" />
        <Link
          to="/rewards"
          aria-label="Rewards"
          title="Rewards"
          className="bloom-icon-btn hidden lg:grid"
        >
          <Gift className="size-[18px]" strokeWidth={1.75} />
        </Link>
        <Link
          to="/profile"
          aria-label="Your profile"
          title="Your profile"
          className="hidden rounded-full lg:block"
        >
          <ProfileAvatar
            name={identity.displayName ?? "Bloom"}
            avatarPath={identity.avatarPath}
            accent={identity.accent}
            size={40}
          />
        </Link>
      </div>
    </header>
  );
}

/** A one-tap entry still carries what the day's trackers know (sleep, movement, study, screen). */
function withTrackerContext(entry: MoodEntry): MoodEntry {
  const day = loadTrackerDays().find((d) => d.date === localDay(entry.timestamp)) ?? null;
  return fillContext(entry, contextFromTrackerDay(day));
}

/** Where the record is — the same honest line trackers and cycle show. */
function MoodSyncLine({ sync, onRetry }: { sync: MoodSystem["sync"]; onRetry: () => void }) {
  if (sync.state === "loading") return null;
  const tone =
    sync.state === "error"
      ? "text-gold-soft"
      : sync.state === "signed-out"
        ? "text-muted-foreground"
        : "text-muted-foreground/80";
  return (
    <p
      className={`mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-relaxed ${tone}`}
      data-testid="mood-sync"
      data-state={sync.state}
      aria-live="polite"
    >
      <span
        className={`inline-block h-1.5 w-1.5 rounded-full ${
          sync.state === "saved"
            ? "bg-gold/70"
            : sync.state === "pending"
              ? "animate-pulse bg-gold/70"
              : sync.state === "error"
                ? "bg-gold-soft"
                : "bg-muted-foreground/50"
        }`}
        aria-hidden
      />
      <span>{sync.message}</span>
      {sync.state === "signed-out" && hasSupabaseConfig ? (
        <Link to="/profile" className="text-gold underline-offset-4 hover:underline">
          Sign in
        </Link>
      ) : null}
      {sync.state === "error" && sync.pending > 0 ? (
        <button
          type="button"
          onClick={onRetry}
          className="text-gold underline-offset-4 hover:underline"
          data-testid="mood-sync-retry"
        >
          Retry now
        </button>
      ) : null}
    </p>
  );
}

/* ---------------------------------- hero ---------------------------------- */

function Hero({
  firstName,
  todays,
  selected,
  onCompose,
  onEdit,
}: {
  firstName: string | null;
  todays: MoodEntry | null;
  selected: PageMood | null;
  onCompose: () => void;
  onEdit: (entry: MoodEntry) => void;
}) {
  const dateLine = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  /* M-237: an equipped theme brings its own Mood hero artwork; the
     window photograph stays the fallback when no theme is equipped. */
  const themeArt = useThemeArt();

  /* M-291: the hero is a Liquid Glass scene. The artwork — the same
     M-237 resolution — is the scene's backdrop instead of an <img>:
     the library's canvas fades it in once loaded (its CSS fallback
     shows the art directly, over the same reserved surface tone), the
     de-box feather mask moves onto the scene's canvas/fallback parts
     (mood.css), and the gradient veils and window light stay as
     content overlays exactly where they were. The hero carries no
     floating controls — the check-in faces live on their own solid
     panel below and stay solid — so this scene has no panes; it is
     the audit's hero pattern (art through the scene, words on it)
     with nothing on this hero to lens. */
  return (
    <LiquidGlassScene
      backdrop={themeArt?.mood ?? heroWindow}
      dim="0.1"
      className="mp-hero relative overflow-hidden mp-hero-scene lg-scene rounded-[calc(var(--radius)+0.5rem)] bg-surface-2"
    >
      <div className="mm-hero-light" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

      <div className="relative px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
        <div className="mm-hero-copy max-w-xl">
          <p className="type-label">Mood tracker · {dateLine}</p>
          <h1 className="mt-6 font-display text-3xl leading-[var(--leading-display)] text-foreground sm:text-5xl lg:text-6xl">
            {selected ? (
              <>
                Today you feel
                <span className="mt-1 block italic text-gold-soft">
                  {MOOD_LABELS[selected].toLowerCase()}
                  {firstName ? `, ${firstName}.` : "."}
                </span>
              </>
            ) : (
              <>
                How are you
                <span className="mt-1 block italic text-gold-soft">
                  feeling today{firstName ? `, ${firstName}` : ""}?
                </span>
              </>
            )}
          </h1>
          {/* The pull quote sits in the copy column, under the H1 and
              left-aligned with it (M-137) — it used to float in a
              far-right auto column aligned to nothing. */}
          <p className="mt-6 font-display text-lg italic leading-relaxed text-gold-soft/90 sm:text-2xl">
            Noted honestly, understood over time.
          </p>
          <span className="mt-5 block h-px w-10 bg-gold/50" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
            {todays ? (
              <>
                Logged at{" "}
                {new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(
                  new Date(todays.timestamp),
                )}
                {todays.note ? " with a note" : ""}.{" "}
                <button
                  type="button"
                  onClick={() => onEdit(todays)}
                  className="text-gold underline-offset-4 hover:underline"
                >
                  Refine it
                </button>{" "}
                or{" "}
                <button
                  type="button"
                  onClick={onCompose}
                  className="text-gold underline-offset-4 hover:underline"
                >
                  add another
                </button>
                .
              </>
            ) : (
              "Nothing logged yet today, ten seconds now puts today on the record."
            )}
          </p>
        </div>
      </div>
    </LiquidGlassScene>
  );
}

/* ------------------------------ section head ------------------------------ */

/**
 * The Mood page's panel head — a delegate to the one shared
 * SectionHead (Final Audit F-17, M-204), with the panel's gold glyph
 * seated in the shared component's icon slot and its action in the
 * right slot. Same words, one treatment.
 */
function SectionHead({
  icon: Icon,
  title,
  subtitle,
  action,
}: {
  icon: React.ElementType;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <SharedSectionHead
      icon={<Icon className="h-5 w-5" strokeWidth={1.5} />}
      title={title}
      subline={subtitle}
      right={action}
    />
  );
}

/* The Log panel's head glyph — Bloom's own mood mark, in the shape the
 * shared SectionHead delegate passes to every panel icon. */
function LogMoodIcon({
  className,
  strokeWidth,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <BloomIcon
      name="mood"
      size={20}
      {...(strokeWidth !== undefined ? { strokeWidth } : {})}
      className={className}
    />
  );
}

/* -------------------------------- log mood -------------------------------- */

function LogMood({
  selected,
  saving,
  disabled,
  sync,
  onRetry,
  onSelect,
  onCompose,
}: {
  selected: PageMood | null;
  saving: PageMood | null;
  disabled: boolean;
  sync: MoodSystem["sync"];
  onRetry: () => void;
  onSelect: (m: PageMood) => void;
  onCompose: () => void;
}) {
  return (
    <section className="mp-panel overflow-hidden" data-testid="mood-log">
      <div className="p-[var(--space-5)] sm:p-[var(--space-6)] lg:p-[var(--space-8)]">
        <SectionHead
          icon={LogMoodIcon}
          title="Log your mood"
          subtitle="Take a moment. Be honest with yourself."
          action={
            /* The faces below are the one primary entry point (M-135):
               a tap saves the check-in. The full Composer (note,
               context, edits) stays reachable as a quiet text action —
               no gold fill competing with the faces. */
            <button
              type="button"
              onClick={onCompose}
              className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Log with a note
            </button>
          }
        />

        <MoodSyncLine sync={sync} onRetry={onRetry} />

        <div className="mt-10 grid grid-cols-3 gap-x-4 gap-y-9 sm:grid-cols-6 sm:gap-x-6 lg:gap-x-8">
          {PAGE_MOODS.map((mood) => {
            const active = selected === mood;
            return (
              <button
                key={mood}
                type="button"
                onClick={() => onSelect(mood)}
                disabled={disabled || saving !== null}
                className="mm-face-btn group flex flex-col items-center gap-4 disabled:cursor-not-allowed"
                aria-pressed={active}
                aria-label={`I feel ${MOOD_LABELS[mood].toLowerCase()}`}
                data-testid={`mood-face-${mood}`}
              >
                <span
                  className="mm-face [&_svg]:h-[68px] [&_svg]:w-[68px] sm:[&_svg]:h-20 sm:[&_svg]:w-20"
                  data-active={active}
                >
                  <MoodBlob mood={mood} active={active} size={80} fullOpacity />
                </span>
                <span
                  className={`mm-face-label text-sm ${
                    active ? "text-gold" : "text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  {MOOD_LABELS[mood]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-border">
        <img
          src={flowerBranch}
          alt=""
          width={1376}
          height={768}
          className="mm-leaves absolute inset-y-0 right-0 h-full w-2/3 object-cover opacity-30"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-surface/55" />

        <div className="relative grid gap-8 p-[var(--space-5)] sm:p-[var(--space-6)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:p-[var(--space-8)]">
          <div className="flex min-w-0 items-start gap-4">
            <Quote className="mt-1 h-5 w-5 shrink-0 text-gold/60" strokeWidth={1.5} />
            <p className="font-display text-lg leading-relaxed text-foreground sm:text-2xl">
              However today lands, it goes on the record exactly as it felt.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- range pill ------------------------------- */

const RANGES: { key: RangeKey; label: string }[] = [
  { key: "7d", label: "Last 7 days" },
  { key: "30d", label: "Last 30 days" },
  { key: "90d", label: "Last 90 days" },
];

function RangePill({
  value,
  label,
  onChange,
}: {
  value: RangeKey;
  label: string;
  onChange: (k: RangeKey) => void;
}) {
  return (
    <label className="relative inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2.5 text-xs text-foreground/80 transition-colors hover:bg-secondary sm:text-sm">
      <span>{label}</span>
      <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.5} />
      <select
        aria-label="Period"
        value={RANGES.some((r) => r.key === value) ? value : "30d"}
        onChange={(e) => onChange(e.target.value as RangeKey)}
        className="mp-range-select absolute inset-0 cursor-pointer opacity-0"
      >
        {RANGES.map((r) => (
          <option key={r.key} value={r.key}>
            {r.label}
          </option>
        ))}
      </select>
    </label>
  );
}

/* ------------------------------ mood journey ------------------------------ */

function MoodJourney({
  loading,
  points,
  rangeKey,
  rangeLabel,
  onRange,
  avg,
  changePct,
  best,
}: {
  loading: boolean;
  points: ReturnType<typeof journeyPoints>;
  rangeKey: RangeKey;
  rangeLabel: string;
  onRange: (k: RangeKey) => void;
  avg: number;
  changePct: number | null;
  best: string | null;
}) {
  const bestLabel = best
    ? new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(new Date(`${best}T12:00:00`))
    : null;
  return (
    <section className="mp-panel p-[var(--space-5)] sm:p-[var(--space-6)] lg:p-[var(--space-8)]" data-testid="mood-journey">
      <SectionHead
        icon={ChartNoAxesColumn}
        title="Your mood over time"
        subtitle="Drawn from your check-ins, day by day."
        action={<RangePill value={rangeKey} label={rangeLabel} onChange={onRange} />}
      />

      <div className="mt-10 flex gap-5 sm:gap-8">
        <div className="hidden shrink-0 flex-col justify-between py-4 sm:flex">
          <MoodBlob mood="happy" size={30} active />
          <MoodBlob mood="neutral" size={30} active />
          <MoodBlob mood="sad" size={30} active />
        </div>
        <div className="min-w-0 flex-1">
          {loading ? (
            /* M-328: a shaped skeleton in the chart's own slot — the
               spinner + line that used to sit here was a second,
               shapeless treatment. */
            <div className="flex h-36 flex-col justify-end gap-2 sm:h-56" aria-busy="true">
              <span className="sr-only">Reading your record…</span>
              <div className="flex flex-1 items-end gap-2" aria-hidden="true">
                {[0.45, 0.7, 0.55, 0.85, 0.6, 0.75, 0.5].map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 animate-pulse rounded-t-md bg-surface-2/60"
                    style={{ height: `${h * 100}%` }}
                  />
                ))}
              </div>
              <span className="block h-3 w-full animate-pulse rounded-full bg-surface-2/50" aria-hidden="true" />
            </div>
          ) : points.length >= 2 ? (
            <MoodJourneyChart data={points} />
          ) : (
            <EmptyLine
              text={
                points.length === 1
                  ? `One day in the ${rangeLabel.toLowerCase()}. The line appears with your second check-in.`
                  : "Your chart appears with your second check-in."
              }
            />
          )}
        </div>
      </div>

      <div className="mp-insight-callout relative mt-[var(--space-8)]">
        <div className="relative grid gap-6 p-[var(--space-5)] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-[var(--space-6)]">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <Leaf className="h-4.5 w-4.5 shrink-0 text-gold" strokeWidth={1.5} />
              <span className="font-display text-lg text-foreground">A small insight</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/80 sm:text-base">
              {points.length >= 2
                ? changePct !== null && Math.abs(changePct) >= 1
                  ? `Your average mood is ${avg.toFixed(1)} out of 10, ${changePct > 0 ? "up" : "down"} ${Math.abs(changePct).toFixed(0)}% on the period before.${bestLabel ? ` ${bestLabel} was your brightest day.` : ""}`
                  : `Your average mood is ${avg.toFixed(1)} out of 10 across the ${rangeLabel.toLowerCase()}.${bestLabel ? ` ${bestLabel} was your brightest day.` : ""}`
                : "Once a few days are logged, this is where the first pattern shows up."}
            </p>
            <span className="mt-5 block h-px w-10 bg-gold/50" />
          </div>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 sm:justify-self-end">
            <Sun className="h-5 w-5 text-gold" strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </section>
  );
}

function EmptyLine({ text }: { text: string }) {
  return (
    <div className="flex h-36 items-center justify-center rounded-2xl border border-dashed border-border px-6 text-center sm:h-56">
      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}

/* ---------------------------- mood distribution --------------------------- */

function MoodDistribution({
  slices,
  total,
  note,
  rangeKey,
  rangeLabel,
  onRange,
}: {
  slices: ReturnType<typeof distributionSlices>;
  total: number;
  note: string;
  rangeKey: RangeKey;
  rangeLabel: string;
  onRange: (k: RangeKey) => void;
}) {
  return (
    <section className="mp-panel p-[var(--space-5)] sm:p-[var(--space-6)] lg:p-[var(--space-8)]" data-testid="mood-distribution">
      <SectionHead
        icon={Sun}
        title="Mood distribution"
        subtitle="Where your days have been landing lately."
        action={<RangePill value={rangeKey} label={rangeLabel} onChange={onRange} />}
      />
      <div className="mt-10 grid gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-14">
        <div className="lg:max-w-md">
          <MoodDonut slices={slices} total={total} unit={total === 1 ? "day" : "days"} />
        </div>

        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={bokeh}
            alt=""
            width={1376}
            height={768}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-card/95 to-card/70" />
          <div className="relative p-7 sm:p-10">
            <p className="font-display text-xl leading-snug text-foreground">
              Your days, grouped by how they felt.
            </p>
            <span className="mt-6 block h-px w-10 bg-gold/50" />
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ quick insights ---------------------------- */

const INSIGHT_ICON = { trend: ChartNoAxesColumn, leaf: Leaf, sun: Sun } as const;

function QuickInsights({
  insights,
  entries,
}: {
  insights: ReturnType<typeof quickInsights>;
  entries: number;
}) {
  return (
    <section className="mp-panel p-[var(--space-5)] sm:p-[var(--space-6)] lg:p-[var(--space-8)]" data-testid="mood-insights">
      <SectionHead
        icon={Sun}
        title="Quick insights"
        subtitle="Patterns Bloom noticed in your entries."
        action={
          <Link
            to="/mood/intelligence"
            className="inline-flex items-center gap-2 text-sm text-gold transition-opacity hover:opacity-80"
          >
            See all
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        }
      />

      {insights.length > 0 ? (
        <ul className="mm-insights mt-[var(--space-8)]">
          {insights.map(({ id, icon, text }) => {
            const Icon = INSIGHT_ICON[icon];
            return (
              <li key={id}>
                <Link
                  to="/mood/intelligence"
                  className="mm-insight grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 p-[var(--space-4)] text-left sm:p-[var(--space-5)]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary">
                    <Icon className="mm-insight-icon h-5 w-5 text-gold" strokeWidth={1.5} />
                  </span>
                  <span className="min-w-0 text-sm leading-relaxed text-foreground/85 sm:text-base">
                    {text}
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground">
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-10">
          <EmptyLine
            text={
              entries === 0
                ? "Insights are computed only from your own check-ins. The first ones appear after a couple of days."
                : "A couple more days and the first patterns will be here, nothing is guessed."
            }
          />
        </div>
      )}
    </section>
  );
}

/* ---------------------------------- streak -------------------------------- */

/** The streak panel's subtitle — also streakLine's resting sentence,
 *  which is exactly why the panel must carry it only once (F-12). */
const STREAK_SUBTITLE = "Small check-ins, kept up gently.";

function Streak({
  streak,
  dots,
  delta,
  line,
}: {
  streak: number;
  dots: boolean[];
  delta: number | null;
  line: string;
}) {
  return (
    <section className="mp-panel relative overflow-hidden" data-testid="mood-streak">
      <img
        src={candle}
        alt=""
        width={1376}
        height={768}
        className="absolute inset-y-0 right-0 h-full w-1/2 object-cover opacity-25"
        loading="lazy"
      />
      {/* the flame's warmth flickers — a pseudo-element over the photo, never the photo itself */}
      <div className="mm-candle absolute inset-y-0 right-0 w-1/2" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/95 to-surface/60" />

      <div className="relative p-[var(--space-5)] sm:p-[var(--space-6)] lg:p-[var(--space-8)]">
        <SectionHead
          icon={Zap}
          title="Streak & consistency"
          subtitle={STREAK_SUBTITLE}
        />

        <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-12 sm:divide-x sm:divide-border">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
            <div>
              <p
                className="font-display text-5xl leading-none text-gold"
                data-testid="mood-streak-value"
              >
                {streak}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">day streak</p>
            </div>
            <div className="flex items-center gap-2.5" aria-label="Last seven days">
              {dots.map((done, i) => (
                <span
                  key={i}
                  className={`grid h-7 w-7 place-items-center rounded-full border ${
                    done ? "border-gold/50 bg-gold/15 text-gold" : "border-border text-transparent"
                  }`}
                >
                  <Check className="h-4 w-4" strokeWidth={2} />
                </span>
              ))}
            </div>
          </div>

          <div className="sm:pl-12">
            {/* F-12 (M-204): streakLine's resting sentence IS the
                panel's subtitle — when the line repeats it, the
                subtitle alone carries it (the sentence stays on the
                card exactly once). Any other line renders here. */}
            {line !== STREAK_SUBTITLE ? (
              <p className="max-w-xs text-sm leading-relaxed text-foreground/85 sm:text-base">
                {line}
              </p>
            ) : null}
            <div className="mt-6 flex items-center gap-3 text-gold">
              {delta === null ? (
                <span className="text-sm text-muted-foreground">
                  {dots.filter(Boolean).length} of 7 days this week
                </span>
              ) : (
                <>
                  {delta >= 0 ? (
                    <ArrowUp className="h-4 w-4" strokeWidth={2} />
                  ) : (
                    <ArrowDown className="h-4 w-4" strokeWidth={2} />
                  )}
                  <span className="text-sm tabular-nums">{Math.abs(delta)}%</span>
                  <span className="text-sm text-muted-foreground">vs last week</span>
                </>
              )}
              <ChartNoAxesColumn className="ml-2 h-5 w-5" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ closing banner ---------------------------- */

function ClosingBanner() {
  return (
    <section className="relative overflow-hidden rounded-[calc(var(--radius)+0.25rem)]">
      <img
        src={mountainLake}
        alt=""
        width={1376}
        height={768}
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />

      <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="min-w-0">
          <p className="font-display text-xl leading-snug text-foreground sm:text-3xl">
            A calmer you,
            <br />
            a brighter tomorrow.
          </p>
          <span className="mt-6 block h-px w-10 bg-gold/50" />
        </div>
        <Link
          to="/mood/intelligence"
          className="mm-btn inline-flex items-center justify-center gap-2.5 rounded-full border border-gold/40 px-6 py-3.5 text-sm text-gold hover:bg-gold/10 lg:justify-self-end"
        >
          Explore your insights
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
