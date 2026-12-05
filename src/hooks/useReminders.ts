/**
 * B4 · The browser half of reminders.
 *
 * Permission is asked for only when the person turns reminders on — never on
 * page load. Once granted, the app checks every minute (and whenever it comes
 * back to the foreground) whether anything in `dueReminders` has come due, and
 * shows it through the service worker when there is one (installed iOS PWAs
 * only allow that route) or through the Notification constructor otherwise.
 *
 * The settings live in the synced prefs document, so turning reminders on
 * follows the account; the "already delivered" list is deliberately per device.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useHabits } from "@/hooks/useHabits";
import { usePeriodLog } from "@/hooks/usePeriodLog";
import { useTrackers } from "@/hooks/useTrackers";
import { getPref, PREFS_CHANGED, setPref } from "@/lib/prefs";
import { habitStreak } from "@/lib/reminders/streak";
import { subscribeToPush, unsubscribeFromPush } from "@/lib/reminders/push";
import { isNativePlatform } from "@/lib/native-shell";
import {
  checkNativeNotificationPermission,
  notifyNowNative,
  requestNativeNotificationPermission,
} from "@/lib/native-notifications";
import { recordNotice } from "@/lib/notifications/center";
import {
  DEFAULT_REMINDERS,
  loadDelivered,
  parseReminderSettings,
  pendingReminders,
  REMINDERS_PREF,
  saveDelivered,
  type Reminder,
  type ReminderSettings,
} from "@/lib/reminders/schedule";
import { diffDays } from "@/lib/cycle/predict";

export type PermissionState = "unsupported" | "default" | "granted" | "denied";

const readSettings = (): ReminderSettings =>
  getPref<ReminderSettings>(REMINDERS_PREF, parseReminderSettings, DEFAULT_REMINDERS);

const nowTime = (): string => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

function permissionOf(): PermissionState {
  if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
  return Notification.permission as PermissionState;
}

async function show(reminder: Reminder): Promise<void> {
  /* Inside the bundled app the web routes below cannot fire: the service
     worker does not run under the capacitor scheme, and iOS webviews drop
     web notifications. The native bridge presents it instead (M-239). If
     the plugin is somehow missing, fall through to the web routes. */
  if (isNativePlatform()) {
    const fired = await notifyNowNative({
      key: reminder.key,
      title: reminder.title,
      body: reminder.body,
      url: reminder.url,
    });
    if (fired) return;
  }
  const options: NotificationOptions = {
    body: reminder.body,
    tag: reminder.key,
    icon: "/bloom/icons/icon-192.png",
    data: { url: reminder.url },
  };
  if ("serviceWorker" in navigator) {
    const reg = await navigator.serviceWorker.getRegistration();
    if (reg) {
      /* the worker owns it — the only route that works in an installed iOS PWA */
      if (reg.active) {
        reg.active.postMessage({
          type: "bloom-notify",
          title: reminder.title,
          body: reminder.body,
          tag: reminder.key,
          url: reminder.url,
        });
        return;
      }
      await reg.showNotification(reminder.title, options);
      return;
    }
  }
  new Notification(reminder.title, options);
}

export interface RemindersStore {
  settings: ReminderSettings;
  permission: PermissionState;
  /** Turn the whole thing on — asks for permission first. */
  enable: () => Promise<boolean>;
  disable: () => void;
  set: <K extends keyof ReminderSettings>(key: K, value: ReminderSettings[K]) => void;
  /** What would go out right now — used by the settings preview. */
  preview: Reminder[];
  /** Fire one immediately so the person can see what they look like. */
  test: () => Promise<void>;
}

export function useReminders(): RemindersStore {
  const habitsStore = useHabits();
  const cycle = usePeriodLog();
  const trackers = useTrackers();

  const [settings, setSettings] = useState<ReminderSettings>(DEFAULT_REMINDERS);
  const [permission, setPermission] = useState<PermissionState>("default");
  const [tick, setTick] = useState(0);
  const delivered = useRef<string[]>([]);

  useEffect(() => {
    const sync = () => setSettings(readSettings());
    sync();
    setPermission(permissionOf());
    /* In the bundled app the web permission state means nothing; read the
       native one so an already-granted shell delivers on launch without
       the person having to re-toggle reminders (M-239). */
    if (isNativePlatform()) {
      void checkNativeNotificationPermission().then((state) => {
        if (state) setPermission(state);
      });
    }
    delivered.current = loadDelivered();
    window.addEventListener(PREFS_CHANGED, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PREFS_CHANGED, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  /* a minute is plenty — reminders are dated to the minute, not the second */
  useEffect(() => {
    if (!settings.enabled) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 60_000);
    const wake = () => setTick((t) => t + 1);
    document.addEventListener("visibilitychange", wake);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [settings.enabled]);

  const today = cycle.today;

  const loggedToday = useMemo(() => {
    const habitCount = habitsStore.logs.filter((l) => l.date === today).length;
    const trackerCount = trackers.days.filter((d) => d.date === today).length;
    const cycleCount = cycle.days.filter((d) => d.date === today).length;
    return habitCount + trackerCount + cycleCount;
  }, [habitsStore.logs, trackers.days, cycle.days, today]);

  const input = useMemo(() => {
    /* logged dates per habit, so the copy engine can speak real streaks */
    const datesByHabit = new Map<string, Set<string>>();
    for (const l of habitsStore.logs) {
      let set = datesByHabit.get(l.habitId);
      if (!set) {
        set = new Set();
        datesByHabit.set(l.habitId, set);
      }
      set.add(l.date);
    }
    const empty = new Set<string>();
    return {
      today,
      now: nowTime(),
      settings,
      habits: habitsStore.todayHabits.map((h) => ({
        habit: h,
        done: h.done,
        streak: habitStreak(datesByHabit.get(h.id) ?? empty, today),
      })),
      cycle: {
        /* predictions hidden by choice quiets cycle reminders exactly like
           a pause does — the schedule only asks "is the cycle predicting?" */
        mode: cycle.mode === "tracking" && cycle.predictionsOff ? "paused" : cycle.mode,
        nextStart: cycle.analysis.nextStart,
        daysLate: cycle.analysis.isLate ? cycle.analysis.lateBy : null,
        /* the fertile reminder is a separate opt-in (M-316): the schedule
           only ever sees a fertile start when she has asked for it by name */
        fertileStart:
          cycle.settings.fertileReminder === true ? cycle.analysis.fertileStart : null,
        cycleDay: cycle.analysis.cycleDay,
        /* A period still open past its usual length: days past that usual
           end, so the schedule can offer the discreet finish-the-entry
           reminder. The latest entry only — an older open entry is the
           in-app check-in's job (superseded-open). */
        openPastDays: (() => {
          const last = cycle.logs[cycle.logs.length - 1];
          if (!last || last.end) return null;
          const dayOfPeriod = diffDays(last.start, today) + 1;
          const past = dayOfPeriod - cycle.analysis.periodLength;
          return past >= 1 ? past : null;
        })(),
      },
      loggedToday,
    };
    /* `tick` is an intentional dependency: it re-reads the wall clock. */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    today,
    settings,
    habitsStore.todayHabits,
    habitsStore.logs,
    cycle.mode,
    cycle.predictionsOff,
    cycle.settings,
    cycle.analysis,
    cycle.logs,
    loggedToday,
    tick,
  ]);

  const preview = useMemo(() => pendingReminders(input, []), [input]);

  /* deliver */
  useEffect(() => {
    if (!settings.enabled || permission !== "granted") return;
    const due = pendingReminders(input, delivered.current);
    if (due.length === 0) return;
    let cancelled = false;
    void (async () => {
      for (const reminder of due) {
        if (cancelled) return;
        try {
          await show(reminder);
          delivered.current = [...delivered.current, reminder.key];
          /* the bell remembers what fired, even after the toast is gone */
          recordNotice({
            key: reminder.key,
            kind: reminder.kind,
            title: reminder.title,
            body: reminder.body,
            url: reminder.url,
          });
        } catch {
          /* the browser refused this one — try again next tick */
        }
      }
      saveDelivered(delivered.current, input.today);
    })();
    return () => {
      cancelled = true;
    };
  }, [input, settings.enabled, permission]);

  const set = useCallback(
    <K extends keyof ReminderSettings>(key: K, value: ReminderSettings[K]) => {
      const next = { ...readSettings(), [key]: value };
      setPref(REMINDERS_PREF, next);
      setSettings(next);
    },
    [],
  );

  const enable = useCallback(async () => {
    /* In the bundled app, permission lives on the native side (M-239). */
    if (isNativePlatform()) {
      const granted = await requestNativeNotificationPermission();
      if (!granted) return false;
      setPermission("granted");
      set("enabled", true);
      return true;
    }
    if (permissionOf() === "unsupported") return false;
    let state = permissionOf();
    if (state === "default") {
      state = (await Notification.requestPermission()) as PermissionState;
      setPermission(state);
    }
    if (state !== "granted") return false;
    set("enabled", true);
    /* Real push for when the app is closed — best effort, never blocks the
       toggle. Without a VAPID key or a session it quietly does nothing and
       the in-app scheduler keeps working as before. */
    void subscribeToPush();
    return true;
  }, [set]);

  const disable = useCallback(() => {
    set("enabled", false);
    void unsubscribeFromPush();
  }, [set]);

  const test = useCallback(async () => {
    if (permissionOf() !== "granted") return;
    const reminder = {
      key: `test:${Date.now()}`,
      kind: "evening" as const,
      title: "This is what a Bloom reminder looks like",
      body: "You can turn any of these off at any time.",
      at: nowTime(),
      url: "/",
    };
    await show(reminder);
    recordNotice({
      key: reminder.key,
      kind: "system",
      title: reminder.title,
      body: reminder.body,
      url: "/",
    });
  }, []);

  return { settings, permission, enable, disable, set, preview, test };
}
