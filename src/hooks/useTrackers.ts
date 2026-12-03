/**
 * State for the daily trackers: loads from this browser, keeps every view in
 * sync, and recomputes the analysis whenever a day or a goal changes.
 *
 * Nothing here owns logic — that lives in core.ts. This hook is storage plus
 * React.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { formatDate, todayKey } from "@/lib/cycle/predict";
import { UNDO_WINDOW_MS, restoreRemoved, type Undoable } from "@/lib/undo";
import {
  DEFAULT_GOALS,
  analyzeTrackers,
  isEmptyDay,
  validateDay,
  type DayEntry,
  type DayFieldErrors,
  type Goals,
  type TrackerAnalysis,
  type TrackerId,
} from "@/lib/trackers/core";
import { watchAccountCheck } from "@/lib/accountCheck";
import {
  currentProfileId,
  deleteDay,
  hasCloud,
  mergeDayLists,
  pullDays,
  pushDay,
} from "@/lib/trackers/trackerCloud";
import {
  clearDays,
  forgetSubject,
  loadActiveTrackers,
  loadCustomSubjects,
  loadDays,
  loadGoals,
  rememberSubject,
  saveActiveTrackers,
  saveDays,
  saveGoals,
  TRACKERS_CHANGED,
} from "@/lib/trackers/store";
import { getPref, PREFS_CHANGED } from "@/lib/prefs";
import {
  BODY_KEY,
  DEFAULT_BODY,
  parseBodyProfile,
  type BodyProfile,
} from "@/lib/health/body";
import { goalsWithWaterTarget, planWaterTargetMlOf } from "@/lib/trackers/waterTarget";
import { WATER_HEAT_KEY, parseWaterHeatAllowance } from "@/lib/trackers/waterHeat";
import {
  ASSESSMENT_KEY,
  EMPTY_ASSESSMENT_STATE,
  parseAssessmentState,
  type AssessmentState,
} from "@/lib/assessment/state";

export type SaveDayResult = { ok: true } | { ok: false; errors: DayFieldErrors };

/** Where a day currently lives. Shown on the page, never as an error state. */
export type TrackerSyncState = "off" | "loading" | "signed-out" | "saved" | "pending" | "error";

export interface TrackerSyncStatus {
  state: TrackerSyncState;
  message: string;
  signedIn: boolean;
}

export interface TrackerStore {
  /** Whether these days are on the account, on the device, or on their way up. */
  sync: TrackerSyncStatus;
  /** Pull the table again and reconcile. Safe to call at any time. */
  syncNow: () => void;
  days: DayEntry[];
  goals: Goals;
  /**
   * The day's water target from the plan's guide, resolved from the
   * same assembled profile the plan uses (the Assessment, goal-filled
   * from the body profile). While set, it — not the stored manual
   * goal — is what the analysis (and so the tile, the flower and the
   * Targets list) measures water against. Optional in the type
   * because test fixtures construct stores; the real hook always sets
   * it (null when there is no guide value).
   */
  waterTargetMl?: number | null;
  analysis: TrackerAnalysis;
  today: string;
  hydrated: boolean;
  saveDay: (draft: DayEntry) => SaveDayResult;
  /** Removes a day. It can be taken back for a few seconds via `undo`. */
  removeDay: (date: string) => void;
  /** Removes every day. It can be taken back for a few seconds via `undo`. */
  clearAll: () => void;
  setGoal: (key: keyof Goals, value: number) => void;
  resetGoals: () => void;
  /** The trackers this person tracks. Everything else is kept but out of the way. */
  active: TrackerId[];
  setActive: (ids: readonly TrackerId[]) => void;
  toggleActive: (id: TrackerId) => void;
  /** Study subjects the person typed, newest first. */
  customSubjects: string[];
  rememberSubject: (subject: string) => void;
  forgetSubject: (subject: string) => void;
  /** The last delete / clear, while it can still be taken back. */
  undoable: Undoable | null;
  undo: () => void;
  dismissUndo: () => void;
}

export function useTrackers(): TrackerStore {
  const [days, setDays] = useState<DayEntry[]>([]);
  const [goals, setGoals] = useState<Goals>(() => ({ ...loadGoals() }));
  /* The body profile and the Assessment ride along for one reason:
     together they are the resolved profile the plan's guide — and so
     the day's water target — is computed from (see waterTargetMl
     below). Read through the same prefs useBodyProfile and
     useAssessment read, refreshed on the same event. The Assessment
     leg is the one that matters on most accounts: it is where Bloom
     asks for the numbers, and a person who answered there may never
     have touched the Trackers body form at all. */
  const [bodyProfile, setBodyProfile] = useState<BodyProfile>(() =>
    getPref(BODY_KEY, parseBodyProfile, DEFAULT_BODY),
  );
  const [assessmentState, setAssessmentState] = useState<AssessmentState>(() =>
    getPref(ASSESSMENT_KEY, parseAssessmentState, EMPTY_ASSESSMENT_STATE),
  );
  const [active, setActiveState] = useState<TrackerId[]>(() => loadActiveTrackers());
  const [customSubjects, setCustomSubjects] = useState<string[]>(() => loadCustomSubjects());
  const [today, setToday] = useState<string>(() => todayKey());
  const [hydrated, setHydrated] = useState(false);
  const skipPersist = useRef(true);
  const skipGoalPersist = useRef(true);
  const [sync, setSync] = useState<TrackerSyncStatus>({
    state: "off",
    message: "",
    signedIn: false,
  });
  const syncRef = useRef(sync);
  syncRef.current = sync;
  const profileId = useRef<string | null>(null);
  /** Dates the device holds that the table hasn't seen yet. */
  const dirtyDates = useRef<Set<string>>(new Set());
  const deletedDates = useRef<Set<string>>(new Set());
  const syncing = useRef(false);
  const daysRef = useRef<DayEntry[]>(days);
  daysRef.current = days;
  /* a delete keeps the days it removed for a moment */
  const [undoable, setUndoable] = useState<Undoable | null>(null);
  const undoSeq = useRef(0);
  const snapshot = useRef<{ id: number; days: DayEntry[] } | null>(null);

  /* read once on mount, then follow other instances of the hook */
  useEffect(() => {
    const read = () => {
      setDays(loadDays());
      setToday(todayKey());
      setHydrated(true);
    };
    read();
    const onExternal = () => setDays(loadDays());
    /* preferences arrive from the account (or another tab) — re-read them */
    const onPrefs = () => {
      setActiveState(loadActiveTrackers());
      setCustomSubjects(loadCustomSubjects());
      const g = loadGoals();
      setGoals((prev) =>
        (Object.keys(g) as (keyof Goals)[]).every((k) => g[k] === prev[k]) ? prev : g,
      );
      const bp = getPref(BODY_KEY, parseBodyProfile, DEFAULT_BODY);
      const as = getPref(ASSESSMENT_KEY, parseAssessmentState, EMPTY_ASSESSMENT_STATE);
      /* M-268: the hot-day switch is part of the resolved figure,
         so a flip of the switch alone must read as a target change
         here — otherwise the card would keep the old number. */
      const waterHeatAllowance = getPref(WATER_HEAT_KEY, parseWaterHeatAllowance, false);
      setAssessmentState((prev) =>
        as.updatedAt === prev.updatedAt && as.status === prev.status ? prev : as,
      );
      setBodyProfile((prev) =>
        bp.updatedAt === prev.updatedAt &&
        planWaterTargetMlOf({ assessmentState: as, bodyProfile: bp, today: todayKey(), waterHeatAllowance }) ===
          planWaterTargetMlOf({
            assessmentState: as,
            bodyProfile: prev,
            today: todayKey(),
            waterHeatAllowance,
          })
          ? prev
          : bp,
      );
    };
    window.addEventListener(TRACKERS_CHANGED, onExternal);
    window.addEventListener("storage", onExternal);
    window.addEventListener(PREFS_CHANGED, onPrefs);
    onPrefs();
    return () => {
      window.removeEventListener(TRACKERS_CHANGED, onExternal);
      window.removeEventListener("storage", onExternal);
      window.removeEventListener(PREFS_CHANGED, onPrefs);
    };
  }, []);

  /* roll the date over at midnight, or when the tab comes back */
  useEffect(() => {
    const tick = () => setToday(todayKey());
    const id = window.setInterval(tick, 60_000);
    window.addEventListener("focus", tick);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("focus", tick);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  useEffect(() => {
    if (skipPersist.current) {
      skipPersist.current = false;
      return;
    }
    if (!hydrated) return;
    saveDays(days);
  }, [days, hydrated]);

  useEffect(() => {
    if (skipGoalPersist.current) {
      skipGoalPersist.current = false;
      return;
    }
    if (!hydrated) return;
    /* only a real change is written — a re-read from the account must not
       re-stamp the same numbers as "newer" */
    const stored = loadGoals();
    if ((Object.keys(goals) as (keyof Goals)[]).every((k) => stored[k] === goals[k])) return;
    saveGoals(goals);
  }, [goals, hydrated]);

  const setActive = useCallback((ids: readonly TrackerId[]) => {
    saveActiveTrackers(ids);
    setActiveState(loadActiveTrackers());
  }, []);

  const toggleActive = useCallback((id: TrackerId) => {
    const current = loadActiveTrackers();
    const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    if (next.length === 0) return; // one always stays on
    saveActiveTrackers(next);
    setActiveState(loadActiveTrackers());
  }, []);

  const rememberSubjectCb = useCallback((subject: string) => {
    setCustomSubjects(rememberSubject(subject));
  }, []);

  const forgetSubjectCb = useCallback((subject: string) => {
    setCustomSubjects(forgetSubject(subject));
  }, []);

  const saveDay = useCallback((draft: DayEntry): SaveDayResult => {
    const errors = validateDay(draft, todayKey());
    if (Object.keys(errors).length > 0) return { ok: false, errors };
    setDays((prev) => {
      const next = prev.filter((d) => d.date !== draft.date);
      if (!isEmptyDay(draft)) next.push({ ...draft, updatedAt: new Date().toISOString() });
      return next.sort((a, b) => a.date.localeCompare(b.date));
    });
    deletedDates.current.delete(draft.date);
    dirtyDates.current.add(draft.date);
    return { ok: true };
  }, []);

  /* ------------------------------- undo ---------------------------------- */

  /** Keep the days about to disappear, then let the caller remove them. */
  const keepForUndo = useCallback((removed: DayEntry[], message: string) => {
    if (removed.length === 0) return;
    const id = ++undoSeq.current;
    snapshot.current = { id, days: removed };
    setUndoable({ id, message, until: Date.now() + UNDO_WINDOW_MS });
  }, []);

  /* the snapshot expires by itself */
  useEffect(() => {
    if (!undoable) return;
    const ms = Math.max(0, undoable.until - Date.now());
    const t = window.setTimeout(() => {
      setUndoable((u) => (u && u.id === undoable.id ? null : u));
      if (snapshot.current?.id === undoable.id) snapshot.current = null;
    }, ms);
    return () => window.clearTimeout(t);
  }, [undoable]);

  const undo = useCallback(() => {
    const snap = snapshot.current;
    if (!snap) return;
    snapshot.current = null;
    setUndoable(null);
    setDays((current) => {
      /* put back what was removed (unless it was re-logged meanwhile) and
         re-queue it for the account instead of the delete */
      const { merged, restored } = restoreRemoved(current, snap.days, (d) => d.date);
      for (const d of restored) {
        deletedDates.current.delete(d.date);
        dirtyDates.current.add(d.date);
      }
      return merged.sort((a, b) => a.date.localeCompare(b.date));
    });
  }, []);

  const dismissUndo = useCallback(() => {
    snapshot.current = null;
    setUndoable(null);
  }, []);

  const removeDay = useCallback(
    (date: string) => {
      const gone = daysRef.current.filter((d) => d.date === date);
      keepForUndo(gone, `Removed ${formatDate(date)} from your record.`);
      setDays((prev) => {
        if (prev.some((d) => d.date === date)) deletedDates.current.add(date);
        return prev.filter((d) => d.date !== date);
      });
      dirtyDates.current.delete(date);
    },
    [keepForUndo],
  );

  const clearAll = useCallback(() => {
    const gone = daysRef.current;
    keepForUndo(
      gone,
      `Cleared ${gone.length} ${gone.length === 1 ? "day" : "days"} from your record.`,
    );
    setDays((prev) => {
      for (const d of prev) deletedDates.current.add(d.date);
      return [];
    });
    dirtyDates.current.clear();
    clearDays();
  }, [keepForUndo]);

  const setGoal = useCallback((key: keyof Goals, value: number) => {
    setGoals((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetGoals = useCallback(() => {
    setGoals({ ...DEFAULT_GOALS });
  }, []);

  /* ------------------------------ cloud sync ------------------------------ */

  const pushPending = useCallback(async () => {
    const pid = profileId.current;
    if (!pid || syncing.current) return;
    const pushes = [...dirtyDates.current]
      .map((date) => daysRef.current.find((d) => d.date === date) ?? null)
      .filter((d): d is DayEntry => d !== null);
    const removals = [...deletedDates.current];
    if (pushes.length === 0 && removals.length === 0) return;

    syncing.current = true;
    dirtyDates.current.clear();
    deletedDates.current.clear();
    setSync((prev) => ({ ...prev, state: "pending", message: "Saving…" }));
    try {
      for (const day of pushes) await pushDay(pid, day);
      for (const date of removals) await deleteDay(pid, date);
      setSync({ state: "saved", message: "Saved to your account", signedIn: true });
    } catch {
      /* put them back so the next attempt retries instead of losing them */
      for (const day of pushes) dirtyDates.current.add(day.date);
      for (const date of removals) deletedDates.current.add(date);
      setSync({
        state: "error",
        message: "Saved here, not on your account yet",
        signedIn: true,
      });
    } finally {
      syncing.current = false;
    }
  }, []);

  const syncNow = useCallback(() => {
    void (async () => {
      if (!hasCloud()) {
        setSync({
          state: "off",
          message: "Saved on this device",
          signedIn: false,
        });
        return;
      }
      setSync((prev) => ({ ...prev, state: "loading", message: "Checking your account…" }));
      /* If the round-trip never settles (a hung auth lock, a dead
         connection), the watchdog lands the line on the honest device
         state instead of leaving "checking" up for the whole session. */
      const cancelWatch = watchAccountCheck(
        () => syncRef.current.state === "loading",
        () =>
          setSync({
            state: "error",
            message: "Saved here, not on your account yet",
            signedIn: profileId.current !== null,
          }),
      );
      try {
        const pid = await currentProfileId();
        profileId.current = pid;
        if (!pid) {
          setSync({
            state: "signed-out",
            message: "Saved on this device, not signed in",
            signedIn: false,
          });
          return;
        }
        const remote = await pullDays(pid);
        const merged = mergeDayLists(daysRef.current, remote);
        setDays(merged.days);
        for (const date of merged.newerLocal) dirtyDates.current.add(date);
        setSync({ state: "saved", message: "Synced with your account.", signedIn: true });
        if (merged.newerLocal.length > 0) void pushPending();
      } catch {
        setSync({
          state: "error",
          message: "Saved here, not on your account yet",
          signedIn: profileId.current !== null,
        });
      } finally {
        cancelWatch();
      }
    })();
  }, [pushPending]);

  /* pull once, after the device has been read */
  useEffect(() => {
    if (!hydrated) return;
    syncNow();
  }, [hydrated, syncNow]);

  /* flush whatever changed, a beat after the last edit */
  useEffect(() => {
    if (!hydrated) return;
    const id = window.setTimeout(() => void pushPending(), 700);
    return () => window.clearTimeout(id);
  }, [days, hydrated, pushPending]);

  /* One water target (Brief v7 WATER; owner directive 2026-11-20):
     the plan's guide sets it, and the analysis measures water against
     the guide's figure whenever one exists. The stored manual goal is
     left in the record untouched — superseded, never rewritten — and
     returns if the guide stops producing a figure. The figure is
     resolved from the SAME assembled profile the plan uses
     (planWaterTargetMlOf: the Assessment, goal-filled from the body
     profile) — the first cut read the body pref alone and returned
     null on Assessment-only accounts, which is most accounts. */
  const waterTargetMl = useMemo(
    () =>
      planWaterTargetMlOf({
        assessmentState,
        bodyProfile,
        today,
        /* M-268: read at compute time; the prefs-changed handler
           above re-runs this memo (through the body-profile state)
           when the switch flips and the figure moves. */
        waterHeatAllowance: getPref(WATER_HEAT_KEY, parseWaterHeatAllowance, false),
      }),
    [assessmentState, bodyProfile, today],
  );
  const effectiveGoals = useMemo(
    () => goalsWithWaterTarget(goals, waterTargetMl),
    [goals, waterTargetMl],
  );

  const analysis = useMemo(
    () => analyzeTrackers(days, effectiveGoals, today, { active }),
    [days, effectiveGoals, today, active],
  );

  return {
    sync,
    syncNow,
    days: useMemo(() => [...days].sort((a, b) => b.date.localeCompare(a.date)), [days]),
    goals,
    waterTargetMl,
    analysis,
    today,
    hydrated,
    saveDay,
    removeDay,
    clearAll,
    setGoal,
    resetGoals,
    active,
    setActive,
    toggleActive,
    customSubjects,
    rememberSubject: rememberSubjectCb,
    forgetSubject: forgetSubjectCb,
    undoable,
    undo,
    dismissUndo,
  };
}
