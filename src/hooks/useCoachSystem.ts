/**
 * useCoachSystem — the Coach's data layer.
 *
 * One device-first conversation store per profile: conversations are small,
 * private, ordered threads with a title, a mode and a message list. The same
 * grounded responder (`lib/coach/*`) shapes every request; the Supabase edge
 * function is the only thing that answers it. There is no on-device answer: if
 * every configured cloud provider fails, `engine.ts` throws `CoachUnavailable`
 * and the UI shows an honest connection error with a retry — Bloom never
 * pretends a fabricated reply came from the coach.
 *
 * Conversations persist locally (per profile id), because grouping is a
 * device-side view. The signed-in cloud thread keeps working as it always did:
 * every message is mirrored to `coach_messages` when a profile is connected,
 * and a device with no local store imports that thread as a single
 * conversation — so no existing message is ever stranded.
 *
 * The legacy API (messages / setMessages / saveMessage / memories / …) is
 * preserved unchanged for the Today-page CoachPanel and older surfaces; here
 * `messages` simply means "the active conversation's messages".
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { supabase, hasSupabaseConfig, watchAuth } from "@/lib/supabase";
import { ask as askCoach, CoachUnavailable } from "@/lib/coach/engine";
import {
  dedupeAdjacentMessages,
  dedupeDuplicatedTurns,
  orderImportedMessages,
} from "@/lib/coach/ui-helpers";
import { activeProvider } from "@/lib/coach/providers";
import type { CoachBlock, CoachRecord, CoachResponse } from "@/lib/coach/responder";
import type { CoachContext, CoachHabitData, CoachMode } from "@/lib/coach/intelligence";
import { analyzeCycle, describeNextPeriod } from "@/lib/cycle/predict";
import {
  loadLogs as loadPeriodLogs,
  loadDays as loadCycleDays,
  effectiveMode,
  loadCycleSettings,
} from "@/lib/cycle/periodStore";
import { todayKey } from "@/lib/cycle/predict";
import { coachCycleAllowed } from "@/lib/cycle/coachGate";
import { getPref } from "@/lib/prefs";
import { ONBOARDING_PREF, parseOnboarding, tracksCycle } from "@/lib/onboarding/profileKind";
import { readPersonalVoice } from "@/lib/voice/personal";

export type { CoachMode };

export interface CoachAttachmentPayload {
  name: string;
  type: string;
  size: number;
  dataUrl?: string | null;
}

/** what the page hands to the responder after readAttachment() */
export interface CoachFilePayload {
  fileType: string;
  base64Data: string;
}

export interface CoachMessage {
  id: string;
  role: "you" | "user" | "coach";
  time: string;
  text?: string | undefined;
  paragraphs: string[];
  sources: string[];
  blocks: CoachBlock[];
  attachment?: CoachAttachmentPayload | undefined;
  /**
   * What Bloom identified in this message's photo, in one line — taken
   * from the vision reply itself when it landed, never written any other
   * way. This is the photo's memory: the image bytes are only ever sent
   * with the turn that carries them, so without this note a follow-up
   * ("what was the dish?") reached a coach whose history held the words
   * around the photo but nothing of the photo — and it answered as if
   * no image had ever been shared (owner-reported live, 2026-11-15).
   * Persisted with the message, so it survives reloads with the thread.
   */
  photoNote?: string | undefined;
  status?: "sent" | "local" | "error" | undefined;
  /** Which brain produced this — shown quietly when it matters. */
  source?: "edge" | "local" | undefined;
  /** Why the online brain was skipped, when it was (transient, not stored). */
  fellBackBecause?: string | undefined;
}

export type { CoachBlock, CoachResponse } from "@/lib/coach/responder";

export interface CoachMemory {
  id: string;
  category: "pattern" | "preference" | "goal" | "context";
  text: string;
  pinned: boolean;
  learnedAt: string | null;
}

export interface CoachConversation {
  id: string;
  title: string;
  mode: CoachMode;
  createdAt: string;
  updatedAt: string;
  messages: CoachMessage[];
}

export interface CoachRequest {
  text: string;
  mode: CoachMode;
  context: CoachContext;
  history: CoachMessage[];
  attachment?: CoachFilePayload | undefined;
}

export interface CoachReply extends CoachResponse {
  fellBackBecause?: string | undefined;
}

/** A compact, human title for a conversation, from its first message. */
export function titleFor(text: string): string {
  const clean = text
    .split("\n")[0]
    ?.replace(/\s+/g, " ")
    .replace(/[?#*_~]+/g, "")
    .trim();
  if (!clean) return "New conversation";
  const max = 52;
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

const CONVOS_KEY = (uid: string | null) => `bloom.coach.conversations.v1.${uid ?? "anon"}`;
const LEGACY_THREAD_KEY = (uid: string | null) => `bloom.coach.thread.${uid ?? "anon"}`;
const MEMORIES_KEY = (uid: string | null) => `bloom.coach.memories.${uid ?? "anon"}`;

const MAX_CONVERSATIONS = 24;
const MAX_MESSAGES_PER_CONVERSATION = 120;

export interface StoredConversations {
  v: 1;
  activeId: string | null;
  conversations: CoachConversation[];
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — state stays in memory */
  }
}

function readStored(uid: string | null): StoredConversations {
  const raw = readJson<StoredConversations | null>(CONVOS_KEY(uid), null);
  if (
    raw &&
    typeof raw === "object" &&
    Array.isArray(raw.conversations) &&
    raw.conversations.every((c) => c && Array.isArray(c.messages))
  ) {
    /* Collapse duplicates on the way in, exactly as the cloud import and
       legacy migration already do: adjacent copies (dedupeAdjacentMessages)
       and whole re-saved turns (dedupeDuplicatedTurns). A thread that
       already lives in this local store never passes through the other two
       paths — so duplicates a regenerate left in the stored copy (the
       identical "hello" prompts and identical replies seen live, first as
       adjacent rows, then as a repeated hello/reply turn) survived every
       load until both passes ran here. Repairing here, at the one read of
       the local store, means every existing thread is cleaned the next
       time it is opened, without touching the cloud rows it came from. */
    return {
      v: 1,
      activeId: raw.activeId ?? null,
      conversations: raw.conversations.map((c) => ({
        ...c,
        /* Repair before dedupe: restoring a message's words can make it
           identical to its neighbour, and the passes below should see the
           repaired text. */
        messages: dedupeDuplicatedTurns(
          dedupeAdjacentMessages(c.messages.map(repairFromLegacyContent)),
        ),
      })),
    };
  }
  return { v: 1, activeId: null, conversations: [] };
}

/**
 * The conversations as the data export (lib/data/exportAll) wants them:
 * who spoke, when, and the words — the record, without the runtime
 * fields (status, fallback reasons, attachments' payloads). Read through
 * readStored, so the export carries the same repaired, deduped thread
 * the Coach page shows. Read-only: nothing here writes or fetches.
 */
export function readCoachExport(uid: string | null): {
  title: string;
  mode: string;
  createdAt: string;
  updatedAt: string;
  messages: { role: "user" | "coach"; at: string; text: string }[];
}[] {
  return readStored(uid).conversations.map((conversation) => ({
    title: conversation.title,
    mode: conversation.mode,
    createdAt: conversation.createdAt,
    updatedAt: conversation.updatedAt,
    messages: conversation.messages.map((message) => ({
      role: message.role === "coach" ? ("coach" as const) : ("user" as const),
      at: message.time,
      text: message.text ?? message.paragraphs.join("\n\n"),
    })),
  }));
}

function trimConversations(store: StoredConversations): StoredConversations {
  const byRecency = [...store.conversations].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
  const keep: CoachConversation[] = [];
  for (const conversation of byRecency) {
    if (keep.length >= MAX_CONVERSATIONS && conversation.id !== store.activeId) continue;
    keep.push({
      ...conversation,
      messages: conversation.messages.slice(-MAX_MESSAGES_PER_CONVERSATION),
    });
  }
  return { v: 1, activeId: store.activeId, conversations: keep };
}

/** The first sentence or so of a user message becomes the row's title. */
function maybeRename(messages: CoachMessage[]): string | null {
  const first = messages.find((m) => m.role === "user" || m.role === "you");
  if (!first) return null;
  const text = (first.text ?? first.paragraphs.join(" ")).trim();
  if (!text) return null;
  return titleFor(text);
}

/**
 * Message content as text.
 *
 * The `coach_messages.content` column is written as a string here, but rows can
 * also come back as jsonb — a string, an array of parts, or an object with a
 * `text` field. `String({})` used to render "[object Object]" in the thread, so
 * every shape is unwrapped here instead.
 *
 * One more shape matters: an older client (August 2026) stored the whole
 * response object — `{ paragraphs: [...], blocks: [...] }` — instead of the
 * plain string. `paragraphs` is probed below (last, so shapes that also carry
 * a text field keep their established precedence); without it those rows
 * unwrapped to "" and imported as messages with a header, a source label and
 * buttons but no words — the reply was in the account the whole time, dropped
 * at this exact step.
 */
export function contentToText(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) {
    return value
      .map(contentToText)
      .map((part) => part.trim())
      .filter(Boolean)
      .join("\n\n");
  }
  if (value && typeof value === "object") {
    const row = value as Record<string, unknown>;
    for (const key of ["text", "content", "value", "message", "output", "parts", "paragraphs"]) {
      const nested = contentToText(row[key]);
      if (nested.trim()) return nested;
    }
  }
  return "";
}

/** A stored block is only trusted when it is shaped exactly like one the
    renderer knows — anything else is dropped rather than rendered raw. */
function isCoachBlock(value: unknown): value is CoachBlock {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const block = value as Record<string, unknown>;
  if (block["type"] === "metric") {
    return (
      typeof block["label"] === "string" &&
      typeof block["value"] === "string" &&
      Array.isArray(block["series"]) &&
      block["series"].every((n) => typeof n === "number")
    );
  }
  if (block["type"] === "plan") {
    return (
      typeof block["title"] === "string" &&
      Array.isArray(block["steps"]) &&
      block["steps"].every(
        (s) =>
          s !== null &&
          typeof s === "object" &&
          typeof (s as Record<string, unknown>)["label"] === "string",
      )
    );
  }
  if (block["type"] === "proposal") {
    return typeof block["title"] === "string";
  }
  return false;
}

/**
 * The structured blocks inside a stored `{ paragraphs, blocks }` content
 * object (see contentToText). String content carries no blocks.
 */
export function contentToBlocks(value: unknown): CoachBlock[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [];
  const raw = (value as Record<string, unknown>)["blocks"];
  if (!Array.isArray(raw)) return [];
  return raw.filter(isCoachBlock);
}

/** Whether a message carries anything the thread can actually show. */
export function messageHasContent(message: CoachMessage): boolean {
  return (
    message.blocks.length > 0 ||
    message.paragraphs.some((p) => p.trim().length > 0) ||
    Boolean(message.text?.trim())
  );
}

/**
 * Repair, at read time, a stored message whose words sit in a legacy
 * `content` field the current model no longer writes — the same
 * `{ paragraphs, blocks }` object shape an older client saved. A message
 * that already has content, or whose legacy field holds nothing usable,
 * comes back untouched (same object).
 */
export function repairFromLegacyContent(message: CoachMessage): CoachMessage {
  if (messageHasContent(message)) return message;
  const legacy = (message as unknown as Record<string, unknown>)["content"];
  if (legacy === undefined) return message;
  const content = contentToText(legacy);
  const blocks = contentToBlocks(legacy);
  if (!content && blocks.length === 0) return message;
  return {
    ...message,
    text: content || undefined,
    paragraphs: content
      .split("\n\n")
      .map((part) => part.trim())
      .filter(Boolean),
    blocks,
  };
}

/**
 * Patch content-less messages in a store from freshly read cloud rows,
 * matched by id. Only a replacement that actually has content lands, and
 * only over a message that has none — a healthy thread comes back as the
 * same object, so callers can skip the state update entirely.
 */
export function repairMessagesFromRows(
  store: StoredConversations,
  rows: CoachMessage[],
): StoredConversations {
  const byId = new Map<string, CoachMessage>();
  for (const row of rows) {
    if (messageHasContent(row)) byId.set(row.id, row);
  }
  if (byId.size === 0) return store;
  let changed = false;
  const conversations = store.conversations.map((conversation) => {
    let conversationChanged = false;
    const messages = conversation.messages.map((message) => {
      const repaired = byId.get(message.id);
      if (!repaired || messageHasContent(message)) return message;
      conversationChanged = true;
      return repaired;
    });
    if (!conversationChanged) return conversation;
    changed = true;
    return { ...conversation, messages };
  });
  return changed ? { ...store, conversations } : store;
}

/**
 * Put every stored conversation back in spoken order.
 *
 * The import-time ordering (orderImportedMessages) only ever runs on a
 * device with nothing stored — every thread already on a device keeps the
 * order its original import baked in, and an import made before the
 * tiebreak existed baked some replies in ahead of their questions for
 * good. Running the same ordering over the stored conversations at load
 * heals those threads in place; the persist effect then writes the healed
 * order back, so it sticks. A store that is already in order comes back
 * as the same object, so callers can skip the state update entirely.
 */
export function orderStoredConversations(store: StoredConversations): StoredConversations {
  let changed = false;
  const conversations = store.conversations.map((conversation) => {
    const ordered = orderImportedMessages(conversation.messages);
    const sameOrder = ordered.every((message, i) => message === conversation.messages[i]);
    if (sameOrder) return conversation;
    changed = true;
    return { ...conversation, messages: ordered };
  });
  return changed ? { ...store, conversations } : store;
}

/** A coach attachment becomes vision input only when the model can read it. */
function attachmentToMedia(
  attachment: CoachFilePayload | undefined,
): { mediaType: string; dataBase64: string } | undefined {
  if (!attachment) return undefined;
  const type = attachment.fileType.toLowerCase();
  if (!/^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(type)) return undefined;
  if (!attachment.base64Data) return undefined;
  return { mediaType: type, dataBase64: attachment.base64Data };
}

/**
 * The photo note for a message, distilled from the vision reply itself:
 * its first paragraph — which for a photo answer is the identification
 * ("That looks like a paneer thali…") — collapsed to one line and capped,
 * so the note can ride in later history without crowding it. Taken from
 * the actual reply, never composed anywhere else: if the reply said
 * nothing, there is no note. Returns undefined when the reply is empty.
 */
export function photoNoteFromReply(paragraphs: string[]): string | undefined {
  const first = paragraphs.map((p) => p.replace(/\s+/g, " ").trim()).find((p) => p.length > 0);
  if (!first) return undefined;
  return first.length > 300 ? `${first.slice(0, 299).trimEnd()}…` : first;
}

/**
 * What the thread record can honestly say about a message's photo: the
 * recorded identification, or "" when a vision file was shared but no
 * identification was recorded (its reply failed, or the thread predates
 * photo notes). null when the message carried no photo at all.
 */
function photoFact(message: CoachMessage): string | null {
  if (message.role === "coach") return null;
  const note = message.photoNote?.trim();
  if (note) return note;
  const type = message.attachment?.type.toLowerCase() ?? "";
  if (/^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(type)) return "";
  return null;
}

/**
 * The thread as the edge function hears it: the last eight usable turns,
 * words only — plus the one thing words alone used to lose. A message
 * that carried a photo says so, in a bracketed note carrying the
 * recorded identification when there is one, so a follow-up about the
 * photo is answered from the thread's own record instead of "I'm not
 * sure — I don't see an image". And when the photo turn itself has
 * scrolled out of the eight-turn window, the latest photo fact is
 * restated on the newest turn rather than dropped: a photo shared in a
 * thread stays part of that thread's working memory.
 */
export function toHistoryTurns(
  messages: CoachMessage[],
): Array<{ role: "user" | "assistant"; content: string }> {
  const mapped = messages
    .filter((m) => m.paragraphs.length > 0 || m.text)
    .map((m) => {
      const fact = photoFact(m);
      let content = m.text ?? m.paragraphs.join("\n\n");
      if (fact !== null) {
        content += fact
          ? `\n\n[Photo shared with this message. Bloom identified: ${fact}]`
          : `\n\n[A photo was shared with this message.]`;
      }
      return {
        turn: {
          role: m.role === "coach" ? ("assistant" as const) : ("user" as const),
          content,
        },
        fact,
      };
    });
  const recent = mapped.slice(-8);
  if (recent.length > 0 && recent.every((entry) => entry.fact === null)) {
    const earlier = [...mapped].reverse().find((entry) => entry.fact !== null);
    if (earlier) {
      const last = recent[recent.length - 1]!;
      recent[recent.length - 1] = {
        fact: last.fact,
        turn: {
          ...last.turn,
          content:
            last.turn.content +
            (earlier.fact
              ? `\n\n[Earlier in this thread the person shared a photo. Bloom identified: ${earlier.fact}]`
              : `\n\n[Earlier in this thread the person shared a photo.]`),
        },
      };
    }
  }
  return recent.map((entry) => entry.turn);
}

/** The Money System's two refusal lines — states, not failures, so
 *  they get their own honest copy instead of the connection line. */
export const CREDITS_EXHAUSTED_MESSAGE =
  "You've used this month's AI credits, the Coach pauses here. Premium refills the allowance every month, and everything else in Bloom keeps working.";
export const PHOTO_PREMIUM_MESSAGE =
  "Reading a photo of your plate is a Premium feature, tell me about the meal in words and we'll work it out together.";

export function coachErrorMessage(error: unknown, fallback?: string): string {
  /*
   * Strictly online: every failure to reach the coach is one honest state —
   * the error bubble's title reads "Bloom couldn't connect right now." and
   * this line reassures without technical detail: no provider names, no
   * setup instructions, no "offline" framing, nothing fabricated.
   */
  const down =
    "It didn't go through, your words are safe. Try again and we'll pick it right back up.";
  if (error instanceof CoachUnavailable) {
    if (error.reason === "insufficient_credits") return CREDITS_EXHAUSTED_MESSAGE;
    if (error.reason === "premium_required") return PHOTO_PREMIUM_MESSAGE;
    return down;
  }
  const raw =
    error && typeof error === "object" && "message" in error
      ? String((error as { message: unknown }).message ?? "")
      : error instanceof Error
        ? error.message
        : "";
  if (/fetch|network|failed to fetch/i.test(raw)) return down;
  if (/relation|does not exist|schema cache|404/i.test(raw))
    return "Your conversation isn't syncing to your account right now, it stays safe on this device.";
  return fallback ?? down;
}

/* --------------------------------- the hook --------------------------------- */

type Row = Record<string, unknown>;

export function rowsToMessage(r: Row, index: number): CoachMessage {
  const content = contentToText(r["content"]);
  return {
    id: String(r["id"] ?? `row-${index}`),
    role: r["role"] === "user" ? "user" : "coach",
    time: String(r["created_at"] ?? new Date().toISOString()),
    text: content || undefined,
    paragraphs: content
      .split("\n\n")
      .map((part) => part.trim())
      .filter(Boolean),
    sources: Array.isArray(r["sources"]) ? (r["sources"] as string[]) : [],
    /* Blocks stored inside an object-shaped content come back too —
       they used to be discarded here unconditionally. */
    blocks: contentToBlocks(r["content"]),
  };
}

export function useCoachSystem() {
  const [profileId, setProfileId] = useState<string | null>(null);
  /* False until the first auth answer arrives. Until then `profileId` is
     null for everyone — signed in or not — so the store must not load yet:
     loading against the anonymous profile first made the thread paint the
     wrong store (or the welcome) on arrival, then swap to the real one
     seconds later when auth landed. */
  const [authKnown, setAuthKnown] = useState(false);
  const [loading, setLoading] = useState(true);
  const [store, setStore] = useState<StoredConversations>({
    v: 1,
    activeId: null,
    conversations: [],
  });
  const [memories, setMemories] = useState<CoachMemory[]>([]);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [habitData] = useState<CoachHabitData>(() => readHabitData());
  const loadedFor = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    let mounted = true;
    const apply = (uid: string | null) => {
      if (!mounted) return;
      setProfileId(uid);
      setAuthKnown(true);
    };
    if (!hasSupabaseConfig) {
      apply(null);
      return () => {
        mounted = false;
      };
    }
    const stop = watchAuth((uid) => apply(uid));
    return () => {
      mounted = false;
      stop();
    };
  }, []);

  useEffect(() => {
    /* Hold the calm loading state until auth has answered once — the load
       below then runs exactly once, against the person's real profile. */
    if (!authKnown) return;
    if (loadedFor.current === profileId) return;
    loadedFor.current = profileId;
    let mounted = true;
    setLoading(true);

    /* Local conversations are the source of truth on this device. */
    const local = orderStoredConversations(readStored(profileId));
    setMemories(readJson<CoachMemory[]>(MEMORIES_KEY(profileId), []));
    if (local.conversations.length > 0) {
      setStore(local);
      setLoading(false);
      /* One healing exception to "local wins": messages an older import
         left with no words at all (their stored content object was not
         unwrapped — see contentToText) can never recover from local data,
         because the persist effect wrote the damaged copies straight
         back. The words still live in the account's coach_messages rows
         under the same ids, so fetch just those rows and patch the
         messages in. Imported messages keep their cloud UUIDs, which is
         what makes them findable; anything else is left exactly as it
         was, and any failure leaves the local thread untouched. */
      if (profileId) {
        const missing = local.conversations
          .flatMap((c) => c.messages)
          .filter((m) => !messageHasContent(m))
          .map((m) => m.id)
          .filter((id) =>
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id),
          );
        if (missing.length > 0) {
          void (async () => {
            try {
              const { data: rows } = await supabase
                .from("coach_messages")
                .select("id, role, content, sources, created_at")
                .eq("profile_id", profileId)
                .in("id", missing);
              if (!mounted || !Array.isArray(rows) || rows.length === 0) return;
              const repaired = repairMessagesFromRows(
                local,
                (rows as Row[]).map(rowsToMessage),
              );
              if (repaired !== local) setStore(repaired);
            } catch {
              /* the local thread stands exactly as it was */
            }
          })();
        }
      }
      return () => {
        mounted = false;
      };
    }

    /* Nothing local yet: migrate the legacy single thread, then the cloud
       thread — in that order of preference, both without altering rows. */
    const legacy = readJson<CoachMessage[]>(LEGACY_THREAD_KEY(profileId), []);
    const fromLegacy = (): StoredConversations => {
      if (legacy.length === 0) return { v: 1, activeId: null, conversations: [] };
      try {
        window.localStorage.removeItem(LEGACY_THREAD_KEY(profileId));
      } catch {
        /* keep going with the copy we already read */
      }
      const firstTime = legacy.find((m) => m.time && m.time !== "now")?.time;
      const opened = firstTime ? new Date(firstTime).toISOString() : new Date().toISOString();
      const conversation: CoachConversation = {
        id: `legacy-${profileId ?? "anon"}`,
        title: maybeRename(legacy) ?? "Earlier with Bloom",
        mode: "ask",
        createdAt: opened,
        updatedAt: new Date().toISOString(),
        messages: dedupeDuplicatedTurns(
          dedupeAdjacentMessages(orderImportedMessages(legacy)),
        ),
      };
      return { v: 1, activeId: conversation.id, conversations: [conversation] };
    };

    if (!profileId) {
      setStore(fromLegacy());
      setLoading(false);
      return () => {
        mounted = false;
      };
    }

    void (async () => {
      try {
        const [{ data: rows }, { data: memRows }] = await Promise.all([
          supabase
            .from("coach_messages")
            .select("id, role, content, sources, created_at")
            .eq("profile_id", profileId)
            .order("created_at", { ascending: true })
            .limit(40),
          supabase
            .from("coach_memory")
            .select("id, category, fact, pinned, updated_at")
            .eq("profile_id", profileId)
            .order("updated_at", { ascending: false })
            .limit(30),
        ]);
        if (!mounted) return;
        if (Array.isArray(memRows) && memRows.length > 0) {
          setMemories(
            (memRows as Row[]).map((m) => ({
              id: String(m["id"]),
              category: (["pattern", "preference", "goal", "context"].includes(
                String(m["category"]),
              )
                ? m["category"]
                : "context") as CoachMemory["category"],
              text: String(m["fact"] ?? ""),
              pinned: Boolean(m["pinned"]),
              learnedAt: m["updated_at"]
                ? new Date(String(m["updated_at"])).toLocaleDateString()
                : null,
            })),
          );
        }
        if (Array.isArray(rows) && rows.length > 0) {
          /* Regenerated/retried turns leave duplicate rows in the cloud
             thread — adjacent copies (see dedupeAdjacentMessages) and
             whole re-saved turns (see dedupeDuplicatedTurns). Collapse
             both on the way in so history never shows the same turn twice.
             Order first (orderImportedMessages): rows sharing a timestamp
             can arrive with a reply ahead of its question, and the dedupe
             passes should see the thread in spoken order. */
          const messages = dedupeDuplicatedTurns(
            dedupeAdjacentMessages(orderImportedMessages((rows as Row[]).map(rowsToMessage))),
          );
          const firstTime = messages[0]?.time ?? new Date().toISOString();
          const conversation: CoachConversation = {
            id: `cloud-${profileId}`,
            title: maybeRename(messages) ?? "Earlier with Bloom",
            mode: "ask",
            createdAt: firstTime,
            updatedAt: new Date().toISOString(),
            messages,
          };
          setStore({ v: 1, activeId: conversation.id, conversations: [conversation] });
        } else {
          setStore(fromLegacy());
        }
      } catch (error) {
        if (!mounted) return;
        console.warn("[bloom:coach] storage unavailable, using device:", error);
        setStorageError(coachErrorMessage(error));
        setStore(fromLegacy());
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [profileId, authKnown]);

  /* Persist whenever the store changes — a small object, written on change. */
  useEffect(() => {
    writeJson(CONVOS_KEY(profileId), trimConversations(store));
  }, [profileId, store]);
  useEffect(() => writeJson(MEMORIES_KEY(profileId), memories), [memories, profileId]);

  const activeConversation = useMemo(
    () => store.conversations.find((c) => c.id === store.activeId) ?? null,
    [store],
  );

  /* Sorted by recency for lists; never mutates the stored arrays. */
  const conversations = useMemo(
    () => [...store.conversations].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)),
    [store.conversations],
  );

  const messages = useMemo(() => activeConversation?.messages ?? [], [activeConversation]);

  const setMessages = useCallback(
    (next: CoachMessage[] | ((current: CoachMessage[]) => CoachMessage[])) => {
      setStore((current) => {
        const base = current.conversations.find((c) => c.id === current.activeId);
        const applied = typeof next === "function" ? next(base?.messages ?? []) : next;
        if (!base && applied.length === 0) return current;
        if (!base) {
          const now = new Date().toISOString();
          const title = maybeRename(applied) ?? "New conversation";
          const conversation: CoachConversation = {
            id: `conv-${Date.now()}`,
            title,
            mode: "ask",
            createdAt: now,
            updatedAt: now,
            messages: applied,
          };
          return {
            v: 1,
            activeId: conversation.id,
            conversations: [...current.conversations, conversation],
          };
        }
        const title =
          !base.title || base.title === "New conversation"
            ? (maybeRename(applied) ?? base.title)
            : base.title;
        const conversation: CoachConversation = {
          ...base,
          title,
          updatedAt: new Date().toISOString(),
          messages: applied,
        };
        return {
          v: 1,
          activeId: current.activeId,
          conversations: current.conversations.map((c) =>
            c.id === conversation.id ? conversation : c,
          ),
        };
      });
    },
    [],
  );

  const openConversation = useCallback((id: string | null) => {
    setStore((current) => {
      if (id !== null && !current.conversations.some((c) => c.id === id)) return current;
      return { v: 1, activeId: id, conversations: current.conversations };
    });
  }, []);

  const removeConversation = useCallback((id: string) => {
    setStore((current) => {
      const conversations = current.conversations.filter((c) => c.id !== id);
      const activeId = current.activeId === id ? null : current.activeId;
      return { v: 1, activeId, conversations };
    });
  }, []);

  const renameConversation = useCallback((id: string, title: string) => {
    setStore((current) => ({
      v: 1,
      activeId: current.activeId,
      conversations: current.conversations.map((c) =>
        c.id === id ? { ...c, title: title.trim() || "New conversation" } : c,
      ),
    }));
  }, []);

  const setConversationMode = useCallback((id: string, mode: CoachMode) => {
    setStore((current) => ({
      v: 1,
      activeId: current.activeId,
      conversations: current.conversations.map((c) => (c.id === id ? { ...c, mode } : c)),
    }));
  }, []);

  const saveMessage = useCallback(
    async (message: CoachMessage): Promise<boolean> => {
      if (!profileId) return false;
      try {
        const { error } = await supabase.from("coach_messages").insert({
          profile_id: profileId,
          role: message.role === "coach" ? "coach" : "user",
          content:
            (message.role === "you" ? message.text : undefined) ?? message.paragraphs.join("\n\n"),
          sources: message.sources,
        });
        return !error;
      } catch (error) {
        console.warn("[bloom:coach] saveMessage:", error);
        setStorageError((prev) => prev ?? coachErrorMessage(error));
        return false;
      }
    },
    [profileId],
  );

  const updateMemory = useCallback(
    async (id: string, patch: Partial<Pick<CoachMemory, "pinned">>) => {
      setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
      if (!profileId) return;
      try {
        await supabase
          .from("coach_memory")
          .update({ pinned: Boolean(patch.pinned) })
          .eq("id", id)
          .eq("profile_id", profileId);
      } catch {
        /* local-only */
      }
    },
    [profileId],
  );

  const forgetMemory = useCallback(
    async (id: string) => {
      setMemories((prev) => prev.filter((m) => m.id !== id));
      if (!profileId) return;
      try {
        await supabase.from("coach_memory").delete().eq("id", id).eq("profile_id", profileId);
      } catch {
        /* local-only */
      }
    },
    [profileId],
  );

  /**
   * Learn a fact about the person, from conversation. Local first, mirrored
   * to the account when one is connected; identical facts collapse into one.
   */
  const rememberMemory = useCallback(
    async (text: string, category: CoachMemory["category"] = "context") => {
      const clean = text.trim().slice(0, 400);
      if (!clean) return;
      const already = memories.some((m) => m.text.toLowerCase() === clean.toLowerCase());
      const max = 48;
      const next: CoachMemory[] = [
        {
          id: `mem-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
          category,
          text: clean,
          pinned: false,
          learnedAt: new Date().toISOString(),
        },
        ...(already ? memories : memories),
      ].slice(0, max);
      if (!already) {
        setMemories(next);
        if (profileId) {
          try {
            await supabase.from("coach_memory").insert({
              profile_id: profileId,
              category,
              fact: clean,
              pinned: false,
              source: "coach",
            });
          } catch {
            /* local-only — the device copy above is the record of truth */
          }
        }
      }
    },
    [memories, profileId],
  );

  /** Drop every memory whose text mentions `needle`. */
  const forgetMemoryText = useCallback(
    async (needle: string) => {
      const target = needle.trim().toLowerCase();
      if (!target) return;
      const gone = memories.filter((m) => m.text.toLowerCase().includes(target));
      if (gone.length === 0) return;
      setMemories((prev) => prev.filter((m) => !gone.some((g) => g.id === m.id)));
      if (!profileId) return;
      for (const memory of gone) {
        try {
          await supabase
            .from("coach_memory")
            .delete()
            .eq("id", memory.id)
            .eq("profile_id", profileId);
        } catch {
          /* local-only */
        }
      }
    },
    [memories, profileId],
  );

  /**
   * One request in flight at a time. Sending a second question abandons the
   * first — the answer to a question you've moved on from is just noise, and
   * an edge function on a cold start can easily still be thinking.
   */
  const inFlight = useRef<AbortController | null>(null);

  const requestResponse = useCallback(
    async (request: CoachRequest): Promise<CoachReply> => {
      /*
       * Supersede any request still running. The controller is cleared when its
       * own request finishes, so this only ever aborts a genuinely in-flight
       * call (see the history in git for why that ordering matters).
       */
      inFlight.current?.abort();
      const controller = new AbortController();
      inFlight.current = controller;

      /*
       * The coach speaks from everything it has learned, pinned memories
       * first — capped so a long history never crowds out the question.
       */
      const remembered = [...memories]
        .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
        .slice(0, 12)
        .map((m) => m.text);
      const record = readCoachRecord(remembered);
      const context = request.context;
      record.habitsActive = context.habits.available ? context.habits.activeCount : 0;

      let result;
      try {
        result = await askCoach({
          text: request.text,
          mode: request.mode,
          record,
          context,
          /* The thread's turns, with photo facts carried (see
             toHistoryTurns) — a photo shared earlier in the thread
             stays in its working memory. */
          history: toHistoryTurns(request.history),
          /* The picker's choice is honoured; "Best available" (auto) walks
             the best-first chain on the function. */
          provider: activeProvider().id,
          /* Photos and PDFs ride along for the vision model. */
          ...(() => {
            const media = attachmentToMedia(request.attachment);
            return media ? { image: media } : {};
          })(),
          signal: controller.signal,
        });
      } finally {
        /* Let go of our own controller so a later send can't abort a request
           that already finished. */
        if (inFlight.current === controller) inFlight.current = null;
      }

      if (result.paragraphs.length === 0) {
        return {
          paragraphs: ["Sorry. I lost my train of thought there. Ask me again?"],
          sources: [],
          blocks: [],
          source: result.source,
        };
      }

      return {
        paragraphs: result.paragraphs,
        sources: result.sources,
        blocks: result.blocks,
        /* Which brain answered, so the UI can be honest about a fallback. */
        source: result.source,
        fellBackBecause: result.fellBackBecause,
      };
    },
    [memories],
  );

  /* Abandon anything still in flight when the page goes away. */
  useEffect(() => () => inFlight.current?.abort(), []);

  return useMemo(
    () => ({
      profileId,
      loading,
      messages,
      setMessages,
      conversations,
      activeConversation,
      openConversation,
      removeConversation,
      renameConversation,
      setConversationMode,
      memories,
      habitData,
      storageError,
      saveMessage,
      updateMemory,
      forgetMemory,
      rememberMemory,
      forgetMemoryText,
      requestResponse,
    }),
    [
      profileId,
      loading,
      messages,
      activeConversation,
      conversations,
      memories,
      habitData,
      storageError,
      saveMessage,
      updateMemory,
      forgetMemory,
      rememberMemory,
      forgetMemoryText,
      requestResponse,
      openConversation,
      removeConversation,
      renameConversation,
      setConversationMode,
      setMessages,
    ],
  );
}

/* -------------------------------- the record ------------------------------- */
/* The trackers page is optional — some installs run the coach without it — so
 * this reads the same localStorage keys directly rather than importing
 * `lib/trackers/*`. A missing folder then costs the coach a topic, not the
 * page. The formatting below mirrors core.ts so both pages quote a day the
 * same way.                                                                   */

const TRACKER_DAYS_KEY = "bloom.trackers.days.v1";
const TRACKER_GOALS_KEY = "bloom.trackers.goals.v1";

const hours = (m: number) => `${Math.floor(m / 60)}h${m % 60 === 0 ? "" : ` ${m % 60}m`}`;

const TRACKER_SHAPE: {
  id: "sleep" | "water" | "study" | "movement" | "energy" | "screen";
  name: string;
  goalKey: string;
  fallback: number;
  format: (v: number) => string;
}[] = [
  { id: "sleep", name: "Sleep", goalKey: "sleepMinutes", fallback: 480, format: hours },
  {
    id: "water",
    name: "Water",
    goalKey: "waterMl",
    fallback: 2200,
    format: (v) => (v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}L` : `${v}ml`),
  },
  { id: "study", name: "Study", goalKey: "studyMinutes", fallback: 120, format: hours },
  {
    id: "movement",
    name: "Movement",
    goalKey: "movementMinutes",
    fallback: 30,
    format: (v) => (v < 60 ? `${v}m` : hours(v)),
  },
  { id: "energy", name: "Energy", goalKey: "energy", fallback: 3, format: (v) => `${v}/5` },
  { id: "screen", name: "Screen", goalKey: "screenMinutes", fallback: 180, format: hours },
];

function valueFor(day: Row, id: string): number | null {
  if (id === "study") {
    const sessions = Array.isArray(day["sessions"]) ? (day["sessions"] as Row[]) : [];
    const total = sessions.reduce(
      (sum, s) => sum + (typeof s["minutes"] === "number" ? Math.max(s["minutes"], 0) : 0),
      0,
    );
    return total > 0 ? total : null;
  }
  const v = day[`${id}Minutes`] ?? day[id];
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

const dateKey = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
};

function readTrackerFacts(): CoachRecord["trackers"] {
  const days = readJson<Row[]>(TRACKER_DAYS_KEY, []);
  if (!Array.isArray(days) || days.length === 0) return [];
  const goals = readJson<Row>(TRACKER_GOALS_KEY, {});

  const byDate = new Map<string, Row>();
  for (const day of days) {
    const date = day?.["date"];
    if (typeof date === "string") byDate.set(date, day);
  }

  const window: string[] = [];
  for (let i = 13; i >= 0; i -= 1) window.push(dateKey(-i));

  return TRACKER_SHAPE.map((shape) => {
    const goal =
      typeof goals[shape.goalKey] === "number" && Number.isFinite(goals[shape.goalKey])
        ? (goals[shape.goalKey] as number)
        : shape.fallback;
    const series = window.map((date) => {
      const day = byDate.get(date);
      return day ? valueFor(day, shape.id) : null;
    });
    const known = series.filter((v): v is number => v !== null);
    const logsCount = [...byDate.values()].filter((d) => valueFor(d, shape.id) !== null).length;
    const last7 = known.slice(-7);
    const avg7 = last7.length ? last7.reduce((sum, v) => sum + v, 0) / last7.length : null;

    /* streak: consecutive days back from today that met the target */
    let streak = 0;
    for (let i = series.length - 1; i >= 0; i -= 1) {
      const v = series[i];
      if (typeof v !== "number") break;
      const met = shape.id === "screen" ? v <= goal : v >= goal;
      if (!met) break;
      streak += 1;
    }

    return {
      id: shape.id,
      name: shape.name,
      today: series[series.length - 1] ?? null,
      goal,
      avg7,
      streak,
      daysLogged: logsCount,
      series,
      format: shape.format,
    };
  });
}

/**
 * Everything the coach is allowed to speak from, read fresh on every request so
 * the answer always reflects the record as it stands this second.
 */
export function readCoachRecord(memories: string[] = []): CoachRecord {
  const today = todayKey();

  /* Who they are — name, focus, daypart — from the onboarding answer. Read
     even when every tracker is empty, because "personalised with zero
     entries" is exactly what this exists to guarantee. */
  let personal: CoachRecord["personal"] = undefined;
  try {
    const voice = readPersonalVoice();
    personal = {
      name: voice.name,
      daypart: voice.daypart,
      focusAreas: voice.focus.slice(0, 6),
      daysWithBloom: voice.daysWithBloom,
    };
  } catch {
    personal = undefined;
  }

  let trackers: CoachRecord["trackers"] = [];
  try {
    trackers = readTrackerFacts();
  } catch {
    trackers = [];
  }

  let cycle: CoachRecord["cycle"] = null;
  try {
    const logs = loadPeriodLogs();
    const settings = loadCycleSettings();
    const mode = effectiveMode(settings, today);
    const periodCount = logs.length;
    const dayCount = loadCycleDays().length;
    /* The profile's "Cycle tracking" switch is the person's own answer about
       whether Bloom includes a cycle at all (kind "no-cycle"). The coach must
       match it exactly, so someone who turned the cycle off never has it
       raised in conversation — no data, no topics, no prompts. */
    let optedOutOfCycle = false;
    try {
      const onboarding = getPref(ONBOARDING_PREF, parseOnboarding, null);
      optedOutOfCycle = Boolean(onboarding && onboarding.done && !tracksCycle(onboarding));
    } catch {
      optedOutOfCycle = false;
    }
    /* The coach only speaks about the cycle when the person has actually
       chosen to track it AND has real entries. The stored default is
       "tracking", so an untouched or stale install would otherwise leak
       fabricated cycle facts ("day unknown", leftover test entries) into
       every prompt — and the coach would keep raising it for people who
       don't track. No data → not a topic, ever. */
    const analysis = analyzeCycle(logs, today, {
      personalMaxPlausible: settings.personalMaxPlausible,
      expecting: mode === "tracking",
    });
    cycle = coachCycleAllowed({
      optedOut: optedOutOfCycle,
      mode,
      periods: periodCount,
      dayLogs: dayCount,
    })
      ? {
          paused: mode === "paused",
          daysLogged: periodCount + dayCount,
          cycleDay: analysis.cycleDay,
          phaseLabel: analysis.phaseLabel || null,
          nextStart: analysis.nextStart,
          daysUntilNext: analysis.daysUntilNext,
          averageLength: analysis.isGeneric ? null : analysis.averageLength,
          confidence: analysis.confidence === "none" ? null : String(analysis.confidence),
          confidenceReason: analysis.confidenceReason || null,
          nextPeriod: describeNextPeriod(analysis),
        }
      : null;
  } catch {
    cycle = null;
  }

  return { today, trackers, cycle, memories, habitsActive: 0, personal };
}

function readHabitData(): CoachHabitData {
  const empty: CoachHabitData = { available: false, habits: [], logs: [] };
  if (typeof window === "undefined") return empty;
  const today = todayKey();
  const habits = readJson<Row[] | null>("bloom.habits", null);
  const logs = readJson<Row[] | null>("bloom.habit_logs", null);
  if (!Array.isArray(habits) || habits.length === 0) return empty;
  return {
    available: true,
    habits: habits
      .filter((h) => !h["archived"] && !h["completed"])
      // a paused habit is off the table today — the coach shouldn't nag about it
      .filter((h) => {
        const until = typeof h["pausedUntil"] === "string" ? h["pausedUntil"] : null;
        if (!until) return true;
        const from = typeof h["pausedFrom"] === "string" ? h["pausedFrom"] : until;
        return !(today >= from && today <= until);
      })
      .map((h) => ({
        id: String(h["id"] ?? h["name"]),
        name: String(h["name"] ?? "Habit"),
        frequency: String(h["frequency"] ?? "daily"),
        days: Array.isArray(h["days"]) ? (h["days"] as number[]) : [],
        timesPerWeek: typeof h["timesPerWeek"] === "number" ? h["timesPerWeek"] : null,
        reminderTime: typeof h["reminderTime"] === "string" ? h["reminderTime"] : null,
        priority: typeof h["priority"] === "string" ? h["priority"] : null,
        tags: Array.isArray(h["tags"]) ? (h["tags"] as string[]) : [],
        goal:
          h["goal"] && typeof h["goal"] === "object"
            ? {
                target:
                  (h["goal"] as Row)["target"] != null
                    ? Number((h["goal"] as Row)["target"])
                    : null,
                unit:
                  (h["goal"] as Row)["unit"] != null ? String((h["goal"] as Row)["unit"]) : null,
              }
            : null,
        startDate: typeof h["startDate"] === "string" ? h["startDate"] : null,
      })),
    logs: Array.isArray(logs)
      ? logs
          .filter((l) => l && typeof l === "object" && typeof l["date"] === "string")
          .map((l) => ({ habitId: String(l["habitId"] ?? ""), date: String(l["date"]) }))
      : [],
  };
}
