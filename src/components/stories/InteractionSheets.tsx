/**
 * InteractionSheets — the warm end of the story loop.
 * Quick reactions with a heartbeat pop, private replies, free Bloom gifts
 * with a petal burst, and the owner's quiet insights (viewers, replies,
 * gifts, responses). Every sheet survives backend failure with local state.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { Eye, Flag, Gift as GiftIcon, Heart, MessageCircle, Send, Trash2 } from "lucide-react";

import { StorySheet } from "./StorySheet";
import { ReportSheet } from "@/components/profile/SafetyActions";
import { GIFT_META, REACTION_META } from "@/lib/stories/catalogs";
import {
  STORY_GIFTS,
  STORY_REACTIONS,
  type StoryGiftKind,
  type StoryReactionKind,
} from "@/lib/stories/types";
import {
  getReactionState,
  listGifts,
  listReplies,
  listViewers,
  sendGift,
  sendReply,
  setReaction,
  type ReactionState,
  type StoryViewerEntry,
} from "@/lib/stories/interactions";
import { storyAge } from "@/lib/stories/time";
import type { StoryReplyRecord } from "@/lib/stories/types";
import type { Story } from "@/lib/profile/types";
import { isStoryActive } from "@/lib/profile/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

/* ------------------------------ reaction bar ---------------------------- */

export function ReactionBar({
  storyId,
  userId,
  userName,
  enabled,
  onPop,
}: {
  storyId: string;
  userId: string | null;
  userName?: string | null | undefined;
  enabled: boolean;
  onPop: (glyph: string) => void;
}) {
  const [state, setState] = useState<ReactionState>({ mine: null, counts: {}, total: 0 });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    void getReactionState(storyId, userId).then((s) => alive && setState(s));
    return () => {
      alive = false;
    };
  }, [storyId, userId]);

  const react = useCallback(
    async (kind: StoryReactionKind) => {
      if (!enabled || busy) return;
      if (!userId) {
        toast("Sign in to react to stories.");
        return;
      }
      setBusy(true);
      try {
        const next = await setReaction(storyId, userId, kind, userName);
        setState(next);
        if (next.mine === kind) onPop(REACTION_META[kind].glyph);
      } finally {
        setBusy(false);
      }
    },
    [enabled, busy, userId, storyId, userName, onPop],
  );

  if (!enabled) return null;

  return (
    <div className="flex items-center gap-[var(--space-1)]" role="group" aria-label="React to this story">
      {STORY_REACTIONS.map((kind) => {
        const meta = REACTION_META[kind];
        const count = state.counts[kind] ?? 0;
        const active = state.mine === kind;
        return (
          <button
            key={kind}
            type="button"
            onClick={() => void react(kind)}
            disabled={busy}
            aria-label={`${meta.label}${count ? `, ${count}` : ""}`}
            aria-pressed={active}
            title={meta.label}
            className="sv-react-btn"
            data-active={active}
          >
            <span className="relative" aria-hidden>
              {meta.glyph}
              {count > 0 ? (
                <span className="absolute -right-[var(--space-2)] -top-[var(--space-2)] grid min-w-[16px] place-items-center rounded-full bg-white/15 px-[var(--space-1)] text-[length:var(--text-micro)] font-bold text-white">
                  {count}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* --------------------------------- reply -------------------------------- */

export function ReplySheet({
  story,
  ownerName,
  userId,
  userName,
  isOwner,
  onClose,
  onSent,
}: {
  story: Story;
  ownerName: string;
  userId: string | null;
  userName?: string | null | undefined;
  isOwner: boolean;
  onClose: () => void;
  onSent: () => void;
}) {
  const [replies, setReplies] = useState<Awaited<ReturnType<typeof listReplies>>>([]);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    void listReplies(story.id, userId)
      .then((r) => alive && setReplies(r))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [story.id, userId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [replies.length]);

  const send = useCallback(async () => {
    const clean = draft.trim();
    if (!clean || sending) return;
    if (!userId) {
      toast("Sign in to reply to stories.");
      return;
    }
    setSending(true);
    try {
      const record = await sendReply(story.id, userId, clean, userName);
      setReplies((prev) => [...prev, record]);
      setDraft("");
      onSent();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't send that reply.");
    } finally {
      setSending(false);
    }
  }, [draft, sending, userId, story.id, userName, onSent]);

  return (
    <StorySheet
      title={isOwner ? "Replies" : `Reply to ${ownerName}`}
      subtitle={isOwner ? "Only you can see these." : "Only they can see your reply."}
      onClose={onClose}
      footer={
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
          className="flex items-center gap-[var(--space-2)]"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value.slice(0, 500))}
            placeholder={isOwner ? "Reply…" : `Reply to ${ownerName}…`}
            maxLength={500}
            aria-label="Write a reply"
            autoFocus
            className="h-11 min-w-0 flex-1 rounded-full border border-border bg-surface/60 px-[var(--space-4)] text-[length:var(--text-callout)] outline-none transition-colors placeholder:text-faint/70 focus:border-border-strong"
          />
          <button
            type="submit"
            disabled={!draft.trim() || sending}
            aria-label="Send reply"
            className="bsheet-primary size-11 shrink-0 !rounded-full !px-0 disabled:opacity-40"
          >
            <Send className="size-4.5" aria-hidden />
          </button>
        </form>
      }
    >
      {loading ? (
        <div className="flex flex-col gap-[var(--space-2)] py-[var(--space-4)]" role="status" aria-label="Loading replies">
          {[0, 1].map((i) => (
            <div key={i} className="h-12 w-3/4 animate-pulse rounded-2xl bg-surface-2/60" />
          ))}
        </div>
      ) : replies.length === 0 ? (
        <div className="flex flex-col items-center gap-[var(--space-2)] py-[var(--space-8)] text-center">
          <MessageCircle className="size-4.5 text-faint" aria-hidden />
          <p className="display text-[length:var(--text-body)] text-muted-foreground">No replies yet.</p>
          <p className="max-w-[30ch] text-[length:var(--text-support)] text-faint">
            {isOwner
              ? "When someone answers your story, it lands here."
              : "Say something kind, it goes straight to them."}
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-[var(--space-2)] py-[var(--space-2)]">
          {replies.map((reply) => {
            const mine = reply.userId === userId;
            return (
              <li key={reply.id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-[var(--space-3)] py-[var(--space-3)]",
                    mine
                      ? "rounded-br-md bg-[color:var(--profile-accent-soft,var(--surface-3))] text-foreground"
                      : "rounded-bl-md bg-surface-2/80 text-foreground",
                  )}
                >
                  {!mine ? (
                    <p className="mono mb-[var(--space-1)] text-[length:var(--text-micro)] uppercase tracking-[0.08em] text-faint">
                      {reply.authorName ?? "Someone"} · {storyAge(reply.createdAt)}
                    </p>
                  ) : null}
                  <p className="whitespace-pre-line text-[length:var(--text-callout)] leading-relaxed">{reply.body}</p>
                </div>
              </li>
            );
          })}
          <div ref={bottomRef} />
        </ul>
      )}
    </StorySheet>
  );
}

/* --------------------------------- gifts -------------------------------- */

export function GiftSheet({
  story,
  ownerName,
  userId,
  userName,
  onClose,
  onSent,
}: {
  story: Story;
  ownerName: string;
  userId: string | null;
  userName?: string | null | undefined;
  onClose: () => void;
  onSent: (gift: StoryGiftKind) => void;
}) {
  const [sending, setSending] = useState<StoryGiftKind | null>(null);

  const send = useCallback(
    async (gift: StoryGiftKind) => {
      if (sending) return;
      if (!userId) {
        toast("Sign in to send a Bloom.");
        return;
      }
      setSending(gift);
      try {
        await sendGift(story.id, userId, gift, userName);
        onSent(gift);
        onClose();
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Couldn't send that gift.");
      } finally {
        setSending(null);
      }
    },
    [sending, userId, story.id, userName, onSent, onClose],
  );

  return (
    <StorySheet
      title={`Send ${ownerName} a Bloom`}
      subtitle="Free, always. A little warmth for their moment."
      onClose={onClose}
    >
      <div className="grid grid-cols-4 gap-[var(--space-2)] pb-[var(--space-3)]">
        {STORY_GIFTS.map((id) => {
          const meta = GIFT_META[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => void send(id)}
              disabled={sending !== null}
              aria-label={`Send ${meta.name}: ${meta.hint}`}
              title={meta.hint}
              className={cn(
                "se-sticker-cell flex-col !aspect-auto gap-[var(--space-1)] px-[var(--space-2)] py-[var(--space-3)] disabled:opacity-50",
                sending === id && "animate-pulse-accent",
              )}
            >
              <span className="text-[length:var(--text-page)] leading-none" aria-hidden>
                {sending === id ? "…" : meta.glyph}
              </span>
              <span className="text-[length:var(--text-meta)] font-semibold">{meta.name}</span>
            </button>
          );
        })}
      </div>
    </StorySheet>
  );
}

/* ------------------------------ owner insights --------------------------- */

export function StoryInsightsSheet({
  story,
  userId,
  onClose,
  onDelete,
  onShareAgain,
  onAddToHighlight,
}: {
  story: Story;
  userId: string | null;
  onClose: () => void;
  onDelete: () => void;
  onShareAgain?: (() => void) | undefined;
  onAddToHighlight?: (() => void) | undefined;
}) {
  const [tab, setTab] = useState<"views" | "replies" | "gifts">("views");
  const [viewers, setViewers] = useState<StoryViewerEntry[]>([]);
  const [reactions, setReactions] = useState<ReactionState>({ mine: null, counts: {}, total: 0 });
  const [replyCount, setReplyCount] = useState(0);
  const [giftCount, setGiftCount] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    let alive = true;
    void listViewers(story.id, userId).then((v) => alive && setViewers(v));
    void getReactionState(story.id, userId).then((r) => alive && setReactions(r));
    void listReplies(story.id, userId).then((r) => alive && setReplyCount(r.length));
    void listGifts(story.id, userId).then((g) => alive && setGiftCount(g.length));
    return () => {
      alive = false;
    };
  }, [story.id, userId]);

  const active = isStoryActive(story);

  return (
    <StorySheet
      title="Story insights"
      subtitle={active ? "Who's seen your moment." : "This story has settled into your archive."}
      onClose={onClose}
      footer={
        confirmDelete ? (
          <div className="flex items-center justify-between gap-[var(--space-3)]">
            <p className="text-[length:var(--text-support)] text-muted-foreground">Delete this story?</p>
            <div className="flex gap-[var(--space-2)]">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="bsheet-ghost"
              >
                Keep
              </button>
              <button
                type="button"
                onClick={onDelete}
                className="inline-flex h-10 items-center gap-[var(--space-2)] rounded-full bg-[color:var(--destructive)] px-[var(--space-4)] text-[length:var(--text-support)] font-semibold text-white"
              >
                <Trash2 className="size-4.5" aria-hidden /> Delete
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-[var(--space-2)]">
            {!active && onShareAgain ? (
              <button
                type="button"
                onClick={onShareAgain}
                className="bsheet-primary h-10 px-[var(--space-4)] text-[length:var(--text-support)]"
              >
                Share again · 24h
              </button>
            ) : null}
            {onAddToHighlight ? (
              <button
                type="button"
                onClick={onAddToHighlight}
                className="bsheet-ghost h-10 px-[var(--space-4)] text-[length:var(--text-support)]"
              >
                Add to highlight
              </button>
            ) : null}
            <span className="flex-1" />
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              aria-label="Delete story"
              className="grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-rose/15 hover:text-rose"
            >
              <Trash2 className="size-4.5" />
            </button>
          </div>
        )
      }
    >
      {/* counts */}
      <div className="grid grid-cols-4 gap-[var(--space-2)] py-[var(--space-1)]">
        {[
          { icon: Eye, label: "Views", value: viewers.length },
          { icon: Heart, label: "Reacts", value: reactions.total },
          { icon: MessageCircle, label: "Replies", value: replyCount },
          { icon: GiftIcon, label: "Gifts", value: giftCount },
        ].map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center gap-[var(--space-1)] rounded-2xl border border-border bg-surface/60 px-[var(--space-2)] py-[var(--space-3)]"
          >
            <s.icon className="size-3.5 text-faint" aria-hidden />
            <span className="display text-[length:var(--text-section)] leading-none">{s.value}</span>
            <span className="mono text-[length:var(--text-micro)] uppercase tracking-[0.08em] text-faint">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-[var(--space-3)] flex gap-[var(--space-1)]" role="tablist" aria-label="Insight details">
        {(["views", "replies", "gifts"] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className="se-tray-tab capitalize"
            data-active={tab === t}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="py-[var(--space-3)]">
        {tab === "views" ? <ViewersList viewers={viewers} /> : null}
        {tab === "replies" ? <RepliesList storyId={story.id} userId={userId} /> : null}
        {tab === "gifts" ? <GiftsList storyId={story.id} userId={userId} /> : null}
      </div>
    </StorySheet>
  );
}

function ViewersList({ viewers }: { viewers: StoryViewerEntry[] }) {
  if (viewers.length === 0) {
    return (
      <div className="flex flex-col items-center gap-[var(--space-2)] py-[var(--space-6)] text-center">
        <span className="grid size-10 place-items-center rounded-full bg-surface-2/70 text-faint" aria-hidden>
          <Eye className="size-4.5" />
        </span>
        <p className="display text-[length:var(--text-body)] text-muted-foreground">No views yet.</p>
        <p className="max-w-[26ch] text-[length:var(--text-support)] text-faint">
          Moments take their time, this quiet page fills as people stop by.
        </p>
      </div>
    );
  }

  const now = Date.now();
  const hourMs = 3_600_000;
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);
  const yesterdayStart = new Date(todayStart);
  yesterdayStart.setDate(yesterdayStart.getDate() - 1);

  type ViewerBuckets = {
    justNow: StoryViewerEntry[];
    today: StoryViewerEntry[];
    yesterday: StoryViewerEntry[];
    earlier: StoryViewerEntry[];
  };
  const grouped: ViewerBuckets = { justNow: [], today: [], yesterday: [], earlier: [] };
  for (const v of viewers) {
    const viewedMs = new Date(v.viewedAt).getTime();
    if (viewedMs >= now - hourMs) grouped.justNow.push(v);
    else if (viewedMs >= todayStart.getTime()) grouped.today.push(v);
    else if (viewedMs >= yesterdayStart.getTime()) grouped.yesterday.push(v);
    else grouped.earlier.push(v);
  }

  const renderSection = (label: string, entries: StoryViewerEntry[]) => {
    if (entries.length === 0) return null;
    return (
      <li
        key={label}
        className="flex items-center justify-between gap-[var(--space-3)] rounded-xl bg-surface/50 px-[var(--space-3)] py-[var(--space-2)]"
      >
        <span className="text-[length:var(--text-meta)] font-semibold uppercase tracking-[0.08em] text-faint">
          {label}
        </span>
        <span className="text-[length:var(--text-caption)] text-muted-foreground">
          {entries.length} {entries.length === 1 ? "view" : "views"}
        </span>
      </li>
    );
  };

  return (
    <div className="flex flex-col gap-[var(--space-4)]">
      <section aria-label="Viewers just now">
        <ul className="flex flex-col gap-[var(--space-1)]">
          {grouped.justNow.map((v) => (
            <ViewerRow key={v.viewerId} v={v} />
          ))}
        </ul>
        {renderSection("Just now", grouped.justNow)}
      </section>
      <section aria-label="Viewers today">
        <ul className="flex flex-col gap-[var(--space-1)]">
          {grouped.today.map((v) => (
            <ViewerRow key={v.viewerId} v={v} />
          ))}
        </ul>
        {renderSection("Today", grouped.today)}
      </section>
      <section aria-label="Viewers yesterday">
        <ul className="flex flex-col gap-[var(--space-1)]">
          {grouped.yesterday.map((v) => (
            <ViewerRow key={v.viewerId} v={v} />
          ))}
        </ul>
        {renderSection("Yesterday", grouped.yesterday)}
      </section>
      <section aria-label="Earlier viewers">
        <ul className="flex flex-col gap-[var(--space-1)]">
          {grouped.earlier.map((v) => (
            <ViewerRow key={v.viewerId} v={v} />
          ))}
        </ul>
        {renderSection("Earlier", grouped.earlier)}
      </section>
    </div>
  );
}

function ViewerRow({ v }: { v: StoryViewerEntry }) {
  return (
    <li className="flex items-center justify-between gap-[var(--space-3)] rounded-xl px-[var(--space-2)] py-[var(--space-2)]">
      <span className="flex min-w-0 items-center gap-[var(--space-3)]">
        <span
          className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-3 text-[length:var(--text-meta)] font-bold text-muted-foreground"
          aria-hidden
        >
          {v.name.trim().slice(0, 1).toUpperCase() || "·"}
        </span>
        <span className="truncate text-[length:var(--text-callout)]">{v.name}</span>
      </span>
      <span className="mono shrink-0 text-[length:var(--text-meta)] text-faint">{storyAge(v.viewedAt)}</span>
    </li>
  );
}

function RepliesList({ storyId, userId }: { storyId: string; userId: string | null }) {
  const [replies, setReplies] = useState<Awaited<ReturnType<typeof listReplies>> | null>(null);
  /* Report a reply (M-232): the owner can report someone else's reply
     on their own story, right where they read it. */
  const [reportTarget, setReportTarget] = useState<StoryReplyRecord | null>(null);
  useEffect(() => {
    let alive = true;
    void listReplies(storyId, userId).then((r) => alive && setReplies(r));
    return () => {
      alive = false;
    };
  }, [storyId, userId]);
  if (replies === null) {
    return (
      <div className="flex flex-col gap-[var(--space-2)]" role="status" aria-label="Loading replies">
        {[0, 1].map((i) => (
          <div key={i} className="h-12 animate-pulse rounded-2xl bg-surface-2/60" />
        ))}
      </div>
    );
  }
  if (replies.length === 0) {
    return <p className="py-[var(--space-5)] text-center text-[length:var(--text-support)] text-faint">No replies yet.</p>;
  }
  return (
    <>
      <ul className="flex flex-col gap-[var(--space-2)]">
        {replies.map((r) => (
          <li key={r.id} className="rounded-2xl border border-border bg-surface/60 px-[var(--space-3)] py-[var(--space-3)]">
            <p className="mono mb-[var(--space-1)] flex items-center justify-between gap-[var(--space-2)] text-[length:var(--text-micro)] uppercase tracking-[0.08em] text-faint">
              <span>
                {r.authorName ?? "Someone"} · {storyAge(r.createdAt)}
              </span>
              {userId && r.userId !== userId ? (
                <button
                  type="button"
                  onClick={() => setReportTarget(r)}
                  className="inline-flex items-center gap-[var(--space-1)] normal-case tracking-normal text-faint transition-colors hover:text-foreground"
                  aria-label={`Report reply by ${r.authorName ?? "someone"}`}
                >
                  <Flag className="size-4.5" aria-hidden /> Report
                </button>
              ) : null}
            </p>
            <p className="whitespace-pre-line text-[length:var(--text-callout)] leading-relaxed">{r.body}</p>
          </li>
        ))}
      </ul>
      {reportTarget ? (
        <ReportSheet
          open={reportTarget !== null}
          onClose={() => setReportTarget(null)}
          reporterId={userId}
          targetKind="reply"
          targetId={reportTarget.id}
          targetUserId={reportTarget.userId}
          targetName={reportTarget.authorName ?? "Someone in Bloom"}
        />
      ) : null}
    </>
  );
}

function GiftsList({ storyId, userId }: { storyId: string; userId: string | null }) {
  const [gifts, setGifts] = useState<Awaited<ReturnType<typeof listGifts>> | null>(null);
  useEffect(() => {
    let alive = true;
    void listGifts(storyId, userId).then((g) => alive && setGifts(g));
    return () => {
      alive = false;
    };
  }, [storyId, userId]);
  if (gifts === null) {
    return (
      <div className="flex gap-[var(--space-2)]" role="status" aria-label="Loading gifts">
        {[0, 1, 2].map((i) => (
          <div key={i} className="size-14 animate-pulse rounded-2xl bg-surface-2/60" />
        ))}
      </div>
    );
  }
  if (gifts.length === 0) {
    return <p className="py-[var(--space-5)] text-center text-[length:var(--text-support)] text-faint">No gifts yet.</p>;
  }
  return (
    <ul className="flex flex-wrap gap-[var(--space-2)]">
      {gifts.map((g) => (
        <li
          key={g.id}
          title={`${GIFT_META[g.gift].name} from ${g.senderName ?? "someone"} · ${storyAge(g.createdAt)}`}
          className="flex items-center gap-[var(--space-2)] rounded-full border border-border bg-surface/60 py-[var(--space-2)] pl-[var(--space-2)] pr-[var(--space-3)]"
        >
          <span className="text-[length:var(--text-title)] leading-none" aria-hidden>
            {GIFT_META[g.gift].glyph}
          </span>
          <span className="text-[length:var(--text-caption)] text-muted-foreground">{g.senderName ?? "Someone"}</span>
        </li>
      ))}
    </ul>
  );
}
