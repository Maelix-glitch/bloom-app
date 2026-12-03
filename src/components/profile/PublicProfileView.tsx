/**
 * PublicProfileView — the honest public face of a Bloom space. Identity
 * first, shared moments second, kept things third. Used identically by the
 * preview dialog and by a visitor arriving at /@handle.
 */

import { useState } from "react";
import { Flag, Lock } from "lucide-react";

import { accentVar } from "@/components/mood/primitives";
import { cn } from "@/lib/utils";
import type { ProfileViewModel } from "@/components/profile/ProfileView";
import { ProfileAvatar } from "@/components/profile/ProfileAvatar";
import { SafetyMenuSheet } from "@/components/profile/SafetyActions";
import { StoryRing } from "@/components/profile/StoryRing";
import { StoryViewer } from "@/components/stories/StoryViewer";
import { HighlightRail } from "@/components/highlights/HighlightRail";
import { FeaturedCard } from "@/components/profile/FeaturedMoment";
import { seenStore } from "@/lib/stories/seen";

export function PublicProfileView({
  model,
  asPreview = false,
  visitorId = null,
  visitorName = null,
  onBlocked,
}: {
  model: ProfileViewModel;
  asPreview?: boolean;
  visitorId?: string | null;
  visitorName?: string | null;
  /** Called after the visitor blocks this person, so the route can
      reload — the profile RPC then answers with its private shape. */
  onBlocked?: (() => void) | undefined;
}) {
  const [viewer, setViewer] = useState<number | null>(null);
  const [highlightViewIndex, setHighlightViewIndex] = useState<number | null>(null);
  const [safetyOpen, setSafetyOpen] = useState(false);
  const [, setSeenTick] = useState(0);

  const { identity, stories, highlights, featured } = model;
  const hasUnseen = stories.some((s) => !seenStore.has(s.id));
  const recordSeen = (id: string) => {
    seenStore.mark(id);
    setSeenTick((t) => t + 1);
  };
  const highlightView =
    highlightViewIndex !== null ? (highlights[highlightViewIndex] ?? null) : null;
  const hasContent = stories.length > 0 || highlights.length > 0 || Boolean(featured);

  /* Report / Block (M-232): only for a signed-in visitor looking at
     someone else's profile, and only when the payload carried the
     owner's user id to aim at. Never in the owner's own preview. */
  const authorId = identity.userId ?? null;
  const canActOnPerson = Boolean(
    !asPreview && visitorId && authorId && visitorId !== authorId,
  );
  const safetySheet = canActOnPerson ? (
    <SafetyMenuSheet
      open={safetyOpen}
      onClose={() => setSafetyOpen(false)}
      reporterId={visitorId}
      targetKind="profile"
      targetId={authorId ?? ""}
      targetUserId={authorId}
      targetName={identity.displayName}
      onBlocked={() => {
        setViewer(null);
        setHighlightViewIndex(null);
        onBlocked?.();
      }}
    />
  ) : null;
  const safetyButton = canActOnPerson ? (
    <button
      type="button"
      onClick={() => setSafetyOpen(true)}
      data-testid="pub-safety-open"
      className="mono inline-flex items-center gap-[var(--space-2)] rounded-full border border-border px-[var(--space-3)] py-[var(--space-1)] text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-label)] text-muted-foreground transition-colors hover:text-foreground"
    >
      <Flag className="size-4.5" aria-hidden />
      Report or block
    </button>
  ) : null;

  if (!hasContent && !asPreview) {
    return (
      <div className="mx-auto max-w-[480px] rounded-2xl border border-border bg-surface/40 p-[var(--space-6)] text-center">
        <Lock className="mx-auto size-4.5 text-faint" strokeWidth={1.5} aria-hidden />
        <p className="display mt-[var(--space-4)] text-[length:var(--text-title)]">This space is private.</p>
        <p className="mx-auto mt-[var(--space-2)] max-w-[42ch] text-[length:var(--text-support)] leading-relaxed text-muted-foreground">
          {identity.username
            ? `${identity.displayName} keeps their Bloom to themselves right now, and that's okay.`
            : "This profile hasn't been shared yet."}
        </p>
        {safetyButton ? <div className="mt-[var(--space-4)] flex justify-center">{safetyButton}</div> : null}
        {safetySheet}
      </div>
    );
  }

  return (
    <div
      className="flex flex-col gap-[var(--space-8)]"
      style={{
        ["--profile-accent" as string]: accentVar[identity.accent],
        ["--profile-accent-soft" as string]: `color-mix(in oklab, ${accentVar[identity.accent]} 10%, transparent)`,
        ["--profile-accent-border" as string]: `color-mix(in oklab, ${accentVar[identity.accent]} 40%, transparent)`,
      }}
    >
      {asPreview ? (
        <p
          className={cn(
            "mono mx-auto w-fit rounded-full border px-[var(--space-3)] py-[var(--space-1)] text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-meta)]",
            model.canBeShared ? "border-sage/40 text-sage" : "border-amber/40 text-amber",
          )}
        >
          Profile preview · {model.canBeShared ? "visible to visitors" : "nothing shared yet"}
        </p>
      ) : null}

      <header className="flex flex-col items-center text-center">
        <StoryRing
          state={stories.length > 0 ? "unseen" : "none"}
          size={104}
          accent={identity.accent}
        >
          <button
            type="button"
            onClick={() => stories.length > 0 && setViewer(0)}
            disabled={stories.length === 0}
            aria-label={
              stories.length > 0
                ? `View ${identity.displayName.split(" ")[0]}'s stories`
                : undefined
            }
            className={
              stories.length > 0
                ? "cursor-pointer rounded-full transition-transform duration-[var(--motion-med)] hover:scale-[1.015]"
                : "cursor-default"
            }
          >
            <ProfileAvatar
              name={identity.displayName}
              avatarPath={identity.avatarPath}
              accent={identity.accent}
              size={104}
            />
          </button>
        </StoryRing>
        <h1 className="display mt-[var(--space-4)] text-[length:var(--text-page)] leading-tight break-words sm:text-[length:var(--text-display)]">
          {identity.displayName}
        </h1>
        {identity.username ? (
          <p className="mono mt-[var(--space-1)] text-[length:var(--text-caption)] text-faint">
            @{identity.username}
          </p>
        ) : null}
        {identity.bio ? (
          <p className="mt-[var(--space-3)] max-w-[44ch] text-[length:var(--text-callout)] leading-relaxed text-muted-foreground">
            {identity.bio}
          </p>
        ) : null}
        {stories.length > 0 ? (
          <button
            type="button"
            onClick={() => setViewer(0)}
            className="mono mt-[var(--space-4)] inline-flex items-center gap-[var(--space-2)] rounded-full border px-[var(--space-3)] py-[var(--space-1)] text-[length:var(--text-micro)] tracking-[var(--tracking-label)] text-muted-foreground uppercase transition-colors hover:text-foreground"
            style={{
              borderColor:
                "color-mix(in oklab, var(--profile-accent, var(--amber)) 35%, transparent)",
            }}
          >
            <span
              className="size-1.5 rounded-full bg-[var(--profile-accent,var(--amber))]"
              aria-hidden
            />
            {stories.length} {stories.length === 1 ? "story" : "stories"}
          </button>
        ) : null}
        {safetyButton ? <div className="mt-[var(--space-3)]">{safetyButton}</div> : null}
      </header>

      {highlights.length > 0 ? (
        <section aria-label="Highlights">
          <HighlightRail
            highlights={highlights}
            onOpen={(i) => setHighlightViewIndex(i)}
            onCreate={() => undefined}
            onEdit={() => undefined}
            viewOnly
          />
        </section>
      ) : null}

      {featured ? (
        <section aria-label="Featured moment" className="mx-auto w-full max-w-[560px]">
          <FeaturedCard content={featured} accent={identity.accent} />
        </section>
      ) : null}

      <StoryViewer
        target={viewer !== null ? { stories, startIndex: viewer } : null}
        viewerName={identity.displayName}
        viewerAvatarPath={identity.avatarPath}
        accent={identity.accent}
        authorId={authorId}
        reporterId={visitorId}
        onBlockedAuthor={() => {
          setViewer(null);
          onBlocked?.();
        }}
        onClose={() => setViewer(null)}
      />
      <StoryViewer
        target={highlightView ? { stories: highlightView.stories, startIndex: 0 } : null}
        viewerName={`${highlightView?.name ?? ""}, highlight`}
        viewerAvatarPath={identity.avatarPath}
        accent={highlightView?.accent ?? identity.accent}
        authorId={authorId}
        reporterId={visitorId}
        onBlockedAuthor={() => {
          setHighlightViewIndex(null);
          onBlocked?.();
        }}
        onClose={() => setHighlightViewIndex(null)}
      />
      {safetySheet}
    </div>
  );
}
