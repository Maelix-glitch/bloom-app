/**
 * SyncLine — one honest line about where the record lives right now.
 *
 * The page always draws from this device, so a failed sync costs exactly one
 * thing: the entry isn't on the account yet. It says so instead of pretending.
 */

import { Link } from "@tanstack/react-router";

import type { SyncStatus } from "@/hooks/usePeriodLog";

const COPY: Record<SyncStatus["state"], string> = {
  off: "stored in this browser only",
  loading: "checking your account…",
  saved: "saved to your account, periods, daily log and your answers",
  pending: "saving to your account…",
  "signed-out": "saved on this device, sign in to keep it on your account",
  error: "saved here, not yet on your account",
};

const TONE: Record<SyncStatus["state"], string> = {
  off: "var(--ci-text-mute)",
  loading: "var(--ci-text-mute)",
  saved: "var(--ci-follicular)",
  pending: "var(--ci-ovulation)",
  "signed-out": "var(--ci-text-mute)",
  error: "var(--ci-menstrual)",
};

export function SyncLine({
  sync,
  onRetry,
}: {
  sync: SyncStatus;
  onRetry?: (() => void) | undefined;
}) {
  /* Settled states only — the same rule as the Mood and Trackers sync
     lines. The check is a moment; printing it invites it to look stuck. */
  if (sync.state === "loading") return null;
  const showAction = (sync.state === "error" || sync.state === "signed-out") && onRetry;
  return (
    <span className="inline-flex flex-wrap items-center gap-x-[var(--space-2)] gap-y-[var(--space-1)]" aria-live="polite">
      <i
        aria-hidden
        className="h-[5px] w-[5px] shrink-0 rounded-full"
        style={{ background: TONE[sync.state] }}
      />
      <span>
        {sync.state === "saved" && sync.periodsOnDevice
          ? "daily log saved to your account, period entries wait on this device until the cycle_periods table exists"
          : COPY[sync.state]}
      </span>
      {showAction ? (
        <button
          type="button"
          onClick={onRetry}
          className="underline underline-offset-2 transition-opacity hover:opacity-70"
        >
          retry
        </button>
      ) : null}
      {sync.state === "signed-out" ? (
        <Link to="/profile" className="underline underline-offset-2 hover:opacity-70">
          open profile
        </Link>
      ) : null}
    </span>
  );
}

export default SyncLine;
