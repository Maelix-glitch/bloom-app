/**
 * /profile — a tracker's profile.
 *
 * The layout borrows what people already know from social apps (cover,
 * avatar over the edge, name + @handle, numbers row, tabs, a pinned post,
 * a grid) and fills every slot with the record: twelve weeks of logged days,
 * what is being tracked, streaks and milestones. Under the new skin, every
 * feature of the first profile is intact — identity editing, stories,
 * highlights, featured moment, privacy, preview, share, sign-in/out.
 * The account sections (Account & data, Membership, Trainer, Household,
 * Sessions) live on /settings now (Plan B, senior diagnosis slice 5).
 *
 * Data: `useProfileSpace` (profiles / stories / highlights / privacy in
 * Supabase) + `useProfileRecord` (the same local-first tracker, mood, habit
 * and cycle stores their own pages use). This route only reads them and
 * calls the actions the hook already exposes — no new SQL.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BloomIcon } from "@/components/icons/BloomIcon";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Archive, Pin, Plus } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import profileCss from "../styles/profile.css?url";
import storiesCss from "../styles/stories.css?url";
import storiesFontsCss from "../styles/fonts-stories.css?url";

import { fmtCount } from "@/lib/format";
import { useProfileSpace } from "@/hooks/useProfileSpace";
import { useProfileRecord } from "@/hooks/useProfileRecord";
import { useHabits } from "@/hooks/useHabits";
import { Atmosphere } from "@/components/mood/Atmosphere";
import { accentVar } from "@/components/mood/primitives";
import { cn } from "@/lib/utils";
import { EMOTION_MAP } from "@/lib/mood/types";
import { seenStore } from "@/lib/stories/seen";
import { objectUrl } from "@/lib/profile/profileService";
import { resolveAvatar } from "@/lib/profile/presetAvatars";
import { verificationStatus } from "@/lib/profile/verification";
import {
  loadVerificationFacts,
  UNPROVEN_FACTS,
  type VerificationFacts,
} from "@/lib/profile/verificationService";
import { memberBadgesOf } from "@/lib/profile/badges";
import {
  loadBadgeFacts,
  UNPROVEN_BADGE_FACTS,
  type BadgeFacts,
} from "@/lib/profile/badgeService";
import { useAvatarAmbient } from "@/lib/profile/ambient";
import { isStoryActive, type Milestone, type Story } from "@/lib/profile/types";
import type { CreateStoryInput } from "@/lib/profile/storyService";
import { buildViewModel, resolveFeatured } from "@/components/profile/ProfileView";
import type { ProfileEditorSave } from "@/components/profile/ProfileEditor";
import { ProfileHero } from "@/components/profile/ProfileHero";
import { AssessmentProfileCard } from "@/components/assessment/AssessmentEntry";
import { NutritionProfileCard } from "@/components/nutrition/NutritionEntryCards";
import {
  ProfileProblemNotice,
  ProfileSwap,
  ProfileUnavailable,
} from "@/components/profile/ProfileLoading";
import { ProfileEditor } from "@/components/profile/ProfileEditor";
import { PrivacySheet } from "@/components/profile/PrivacySheet";
import { LabReportsSection } from "@/components/profile/LabReportsSection";
import { BodySection } from "@/components/profile/BodySection";
import { GettingStartedCard } from "@/components/profile/GettingStartedCard";
import { PublicProfileView } from "@/components/profile/PublicProfileView";
import { RecordGrid, RecordNumbers, TrackedThings } from "@/components/profile/RecordBlock";
import { MomentsGrid } from "@/components/profile/MomentsGrid";
import { JourneyCard } from "@/components/profile/JourneyCard";
import { RankPill } from "@/components/progression/RankPill";
import { FeaturedCard, FeaturePrompt, FeaturedPicker } from "@/components/profile/FeaturedMoment";
import { ProfileShareSheet } from "@/components/profile/ProfileShareSheet";
import { UserSearchSheet } from "@/components/profile/UserSearchSheet";
import { hasSupabaseConfig } from "@/lib/supabase";
import { SignedOutProfile } from "@/components/profile/SignedOutProfile";
import { StoryComposer } from "@/components/stories/StoryComposer";
import { StoryViewer } from "@/components/stories/StoryViewer";
import { StoryArchive } from "@/components/stories/StoryArchive";
import { HighlightRail } from "@/components/highlights/HighlightRail";
import { HighlightComposer } from "@/components/highlights/HighlightComposer";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { BloomConfirm } from "@/components/ui/bloom-sheet";

const profileSearchSchema = z.object({
  story: z.string().optional(),
  view: z.string().optional(),
});

export type ProfileSearch = z.infer<typeof profileSearchSchema>;

export const Route = createFileRoute("/profile")({
  validateSearch: (search: Record<string, unknown>) => profileSearchSchema.parse(search),
  head: () => ({
    links: [
      { rel: "stylesheet", href: profileCss },
      /* Stories render on this route (composer, viewer, archive, settings). */
      { rel: "stylesheet", href: storiesCss },
      /* D4: the Stories-scoped preset fonts (Cormorant Garamond, Oswald). */
      { rel: "stylesheet", href: storiesFontsCss },
    ],
    meta: [
      { title: "Bloom - Profile" },
      {
        name: "description",
        content:
          "Your private corner of Bloom: identity, moments, highlights, and everything you choose to keep.",
      },
    ],
  }),
  component: ProfilePage,
});

type ProfileTab = "moments" | "highlights" | "journey";

const TABS: { id: ProfileTab; label: string }[] = [
  { id: "moments", label: "Moments" },
  { id: "highlights", label: "Highlights" },
  { id: "journey", label: "Journey" },
];

function ProfilePage() {
  const { story: storyParam, view: viewParam } = Route.useSearch();
  const navigate = useNavigate();
  const space = useProfileSpace();
  const {
    identity,
    authState,
    userId,
    storiesByAge,
    highlightsBlock,
    journey,
    moodBlock,
    rewardsBlock,
  } = space;

  const [editorOpen, setEditorOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [signOutOpen, setSignOutOpen] = useState(false);
  const [featuredOpen, setFeaturedOpen] = useState(false);
  const [shareSheetOpen, setShareSheetOpen] = useState(false);
  const [userSearchOpen, setUserSearchOpen] = useState(false);
  const [highlightsAll, setHighlightsAll] = useState(false);
  const [tab, setTab] = useState<ProfileTab>("moments");
  const [viewer, setViewer] = useState<{ stories: Story[]; startIndex: number } | null>(null);
  const [highlightEditor, setHighlightEditor] = useState<{
    id: string | null;
    preselect: string | null;
  } | null>(null);
  const [seenIds, setSeenIds] = useState<ReadonlySet<string>>(() => new Set());
  const online = useOnlineStatus();

  // after a magic-link sign-in resolves, the dialog steps aside on its own
  useEffect(() => {
    if (authState === "signed-in") setSignInOpen(false);
  }, [authState]);

  /* Verification facts — the stored record in account_verifications,
     the whole truth since grant-only (2026-11-22). Read when the
     account settles and again whenever the identity changes. Unproven
     until a read lands, so the tick can appear late but never
     unproven. */
  const [verificationFacts, setVerificationFacts] =
    useState<VerificationFacts>(UNPROVEN_FACTS);
  useEffect(() => {
    if (authState !== "signed-in") {
      setVerificationFacts(UNPROVEN_FACTS);
      return;
    }
    let alive = true;
    void loadVerificationFacts().then((facts) => {
      if (alive) setVerificationFacts(facts);
    });
    return () => {
      alive = false;
    };
  }, [authState, identity]);

  /* Badge facts — the trainer row and the granted member_badges rows
     (M-209), read on the same settle as the verification record and
     derived in the one place, lib/profile/badges. Unproven until a
     read lands, so a pill can appear late but never unproven. */
  const [badgeFacts, setBadgeFacts] = useState<BadgeFacts>(UNPROVEN_BADGE_FACTS);
  useEffect(() => {
    if (authState !== "signed-in") {
      setBadgeFacts(UNPROVEN_BADGE_FACTS);
      return;
    }
    let alive = true;
    void loadBadgeFacts().then((facts) => {
      if (alive) setBadgeFacts(facts);
    });
    return () => {
      alive = false;
    };
  }, [authState, identity]);
  const memberBadges = useMemo(() => memberBadgesOf(badgeFacts), [badgeFacts]);

  // watch/unwatch state hydrates after mount (SSR-safe)
  useEffect(() => {
    const active = storiesByAge?.active ?? [];
    setSeenIds(new Set(active.filter((s) => seenStore.has(s.id)).map((s) => s.id)));
  }, [storiesByAge]);
  /* stay in sync with viewers elsewhere on the page (Home rail, public view) */
  useEffect(() => {
    const onSeen = () => {
      setSeenIds(
        new Set((storiesByAge?.active ?? []).filter((s) => seenStore.has(s.id)).map((s) => s.id)),
      );
    };
    window.addEventListener("bloom:story-seen", onSeen);
    return () => window.removeEventListener("bloom:story-seen", onSeen);
  }, [storiesByAge]);
  const markSeen = useCallback((story: Story) => {
    seenStore.mark(story.id);
    setSeenIds((prev) => (prev.has(story.id) ? prev : new Set([...prev, story.id])));
  }, []);

  const accent = identity?.identity.accent ?? "amber";

  const offlineToastShown = useRef(false);
  useEffect(() => {
    if (!online && !offlineToastShown.current) {
      offlineToastShown.current = true;
      toast("You're offline.", { description: "Your drafts are kept." });
    } else if (online) {
      offlineToastShown.current = false;
    }
  }, [online]);

  /* hero story state — one source of truth for the ring */
  const activeStories = useMemo(() => storiesByAge?.active ?? [], [storiesByAge]);
  const allStories = useMemo(
    () => (storiesByAge ? [...storiesByAge.active, ...storiesByAge.archived] : []),
    [storiesByAge],
  );
  const unseenCount = activeStories.filter((s) => !seenIds.has(s.id)).length;
  const nextExpiry = activeStories.length
    ? activeStories.reduce(
        (soonest, s) =>
          new Date(s.expiresAt).getTime() < new Date(soonest).getTime() ? s.expiresAt : soonest,
        activeStories[0]!.expiresAt,
      )
    : null;
  const openStoryFromHero = useCallback(() => {
    if (!activeStories.length) return;
    const idx = Math.max(
      0,
      activeStories.findIndex((s) => !seenIds.has(s.id)),
    );
    setViewer({ stories: activeStories, startIndex: idx });
  }, [activeStories, seenIds]);

  /* one-time ring entrance when the first active story appears */
  const [ringAnimate, setRingAnimate] = useState(false);
  const prevActiveCount = useRef(activeStories.length);
  useEffect(() => {
    const prev = prevActiveCount.current;
    prevActiveCount.current = activeStories.length;
    if (activeStories.length > 0 && prev === 0) {
      setRingAnimate(true);
      const t = window.setTimeout(() => setRingAnimate(false), 800);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [activeStories.length]);
  /* Nothing to show yet — no cached copy, no device copy, read still in flight. */
  const profileLoading =
    authState === "checking" ||
    space.identityBlock === null ||
    space.identityBlock.status === "loading";

  const avatarSrc = identity ? resolveAvatar(identity.identity.avatarPath, objectUrl) : null;
  const ambient = useAvatarAmbient(avatarSrc);

  /* Account verification: the stored record is the tick — granted by
     the owner to eligible members (grant-only, 2026-11-22), read from
     the record fact above and nothing else. See
     lib/profile/verification. */
  const verification = useMemo(
    () =>
      identity
        ? verificationStatus({
            hasRecord: verificationFacts.hasRecord,
          })
        : null,
    [identity, verificationFacts],
  );

  /* the record — same stores the tracker pages read */
  const moodEntries = useMemo(
    () => (moodBlock?.status === "ready" ? moodBlock.data : []),
    [moodBlock],
  );
  /* Mood check-ins count as logged days in the record's totals, so the
     record hasn't settled until the mood block has answered — ready, or
     error (the empty stand-in the block already falls back to). */
  const moodSettled = moodBlock != null && moodBlock.status !== "loading";
  const record = useProfileRecord(moodEntries, { moodSettled });
  const habits = useHabits();

  /* deep link from Mood: "share as story" */
  const [composerSource, setComposerSource] = useState<{
    kind: "mood" | "reflection";
    id: string;
  } | null>(null);
  const [composerMilestone, setComposerMilestone] = useState<Milestone | null>(null);
  useEffect(() => {
    if (!storyParam) return;
    const m = /^(mood|reflection):(.+)$/.exec(storyParam);
    if (m) {
      setComposerSource({ kind: m[1] as "mood" | "reflection", id: m[2]! });
      setComposerOpen(true);
    }
    void navigate({ to: "/profile", search: { view: undefined } as never, replace: true });
  }, [storyParam, navigate]);

  /* deep link to one moment: /profile?view=<story-id> */
  useEffect(() => {
    if (!viewParam || !storiesByAge) return;
    const all = [...storiesByAge.active, ...storiesByAge.archived];
    const story = all.find((s) => s.id === viewParam);
    if (story) setViewer({ stories: [story], startIndex: 0 });
    void navigate({ to: "/profile", search: {}, replace: true });
  }, [viewParam, storiesByAge, navigate]);

  /* profile share — now a Bloom-designed sheet, same entry from hero + settings row */
  const handleShare = useCallback(() => {
    setShareSheetOpen(true);
  }, []);

  /* story actions */
  const publishStory = useCallback(
    async (input: CreateStoryInput) => {
      try {
        await space.actions.publishStory(input);
        toast(input.visibility === "public" ? "Story published." : "Saved privately.");
      } catch (error) {
        throw error instanceof Error && error.message
          ? error
          : new Error("Couldn't publish your story.");
      }
    },
    [space.actions],
  );

  const deleteStory = useCallback(
    async (story: Story) => {
      try {
        const { undo } = await space.actions.removeStory(story);
        toast("Story deleted.", {
          action: {
            label: "Undo",
            onClick: () => {
              void undo().catch(() => toast.error("Couldn't bring that back."));
            },
          },
        });
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Couldn't delete that just now.");
      }
    },
    [space.actions],
  );

  const shareAgain = useCallback(
    async (story: Story) => {
      try {
        await space.actions.shareAgain(story);
        toast("Shared again for 24 hours.");
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Couldn't share that again.");
      }
    },
    [space.actions],
  );

  const saveIdentity = useCallback(
    async (patch: ProfileEditorSave) => {
      await space.actions.saveIdentity({
        displayName: patch.displayName,
        username: patch.username,
        bio: patch.bio,
        accent: patch.accent,
        featured: identity?.identity.featured ?? null,
      });
    },
    [space.actions, identity],
  );

  /* journey sources for the featured picker and composer */
  const milestonesList = useMemo(() => {
    if (journey.status !== "ready") return [];
    return journey.milestones.achieved;
  }, [journey]);

  const featuredSources = useMemo(() => {
    const reflections = moodEntries
      .filter((e) => e.note && e.note.trim())
      .slice(-12)
      .reverse()
      .map((e) => ({
        id: e.id,
        title: `Reflection · ${new Date(e.timestamp).toLocaleDateString(undefined, {
          day: "numeric",
          month: "short",
        })}`,
        body: e.note!.trim(),
        date: new Date(e.timestamp).toLocaleDateString(undefined, {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        accent: EMOTION_MAP[e.emotions[0] ?? "neutral"].accent,
      }));
    const rewards = (rewardsBlock?.status === "ready" ? rewardsBlock.data : []).map((r) => ({
      id: r.id,
      title: r.title,
      date: r.claimed_at
        ? new Date(r.claimed_at).toLocaleDateString(undefined, {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "",
    }));
    return {
      stories: allStories,
      reflections,
      rewards,
      milestones: milestonesList,
    };
  }, [moodEntries, rewardsBlock, allStories, milestonesList]);

  const featuredContent = useMemo(
    () => (identity ? resolveFeatured(identity.identity.featured, featuredSources) : null),
    [identity, featuredSources],
  );

  const previewModel = identity
    ? buildViewModel({
        identity: identity.identity,
        allStories,
        highlights: highlightsBlock?.status === "ready" ? highlightsBlock.data : [],
        privacyPublic: identity.privacy.profileVisibility === "public",
        sources: featuredSources,
      })
    : null;

  const editingHighlight =
    highlightEditor?.id != null
      ? highlightsBlock?.status === "ready"
        ? (highlightsBlock.data.find((h) => h.id === highlightEditor.id) ?? null)
        : null
      : null;

  const highlights = highlightsBlock?.status === "ready" ? highlightsBlock.data : [];

  /* tapping a day in the grid goes to the page that can show it */
  const openDay = useCallback(
    (date: string) => {
      const day = record.grid.find((d) => d.date === date);
      const src = day?.sources[0];
      const to =
        src === "mood"
          ? "/mood"
          : src === "cycle"
            ? "/cycle"
            : src === "habits"
              ? "/"
              : "/trackers";
      void navigate({ to });
    },
    [navigate, record.grid],
  );

  const tabCounts: Record<ProfileTab, number> = {
    moments: allStories.length,
    highlights: highlights.length,
    journey: journey.status === "ready" ? journey.milestones.achieved.length : 0,
  };

  /* ------------------------------- render ------------------------------- */
  return (
    <div
      className="pf app-shell relative min-h-screen bg-background text-foreground"
      style={{
        ["--profile-accent" as string]: accentVar[accent],
        ["--profile-accent-soft" as string]: `color-mix(in oklab, ${accentVar[accent]} 10%, transparent)`,
        ["--profile-accent-border" as string]: `color-mix(in oklab, ${accentVar[accent]} 38%, transparent)`,
        ["--profile-accent-glow" as string]: `0 16px 44px -26px color-mix(in oklab, ${accentVar[accent]} 65%, transparent)`,
      }}
    >
      <Atmosphere />

      {/* The rulebook container (1040px, centred) since brief v4 (M-76);
          Today and Nutrition keep the owner's wider measure. */}
      <main className="page relative pb-28 pt-[calc(var(--bloom-header-h)+8px)] sm:pt-5 lg:pb-16">
        {/*
          The wait and the page share one grid cell, so the swap between them
          has no layout shift: the skeleton stands in the page's own layout
          and crossfades to the real page. `profileLoading` is only true
          while there is genuinely nothing to show — a cached or on-device
          identity renders the real page at once, with a note if the cloud
          read behind it failed.
        */}
        <ProfileSwap loading={profileLoading}>
          {!identity ? (
            <ProfileUnavailable
              problem={space.profileProblem}
              syncing={space.identitySyncing}
              onRetry={space.retryIdentity}
            />
          ) : (
            <div className="flex flex-col">
              {space.profileProblem ? (
                <ProfileProblemNotice
                  problem={space.profileProblem}
                  syncing={space.identitySyncing}
                  onRetry={space.retryIdentity}
                />
              ) : null}
              {authState === "signed-out" ? (
                hasSupabaseConfig ? (
                  <p className="mb-2 text-center text-[length:var(--text-caption)] text-faint">
                    preview, nothing is saved until you{" "}
                    <button
                      type="button"
                      onClick={() => setSignInOpen(true)}
                      className="text-muted-foreground underline decoration-border underline-offset-2 transition-colors hover:text-foreground"
                    >
                      sign in
                    </button>
                  </p>
                ) : (
                  <p className="mb-2 text-center text-[length:var(--text-caption)] text-faint">
                    no account connected, your profile is saved on this device
                  </p>
                )
              ) : null}

              {/* cover · avatar · name · actions */}
              <ProfileHero
                identity={identity.identity}
                verification={verification}
                badges={memberBadges}
                rankPill={<RankPill points={habits.points} />}
                ambient={ambient}
                pulse={record.pulse}
                tags={record.tags}
                memberSince={identity.memberSince}
                story={{
                  count: activeStories.length,
                  unseen: unseenCount,
                  nextExpiry,
                  animateIn: ringAnimate,
                }}
                onOpenStory={openStoryFromHero}
                onCreateStory={() => setComposerOpen(true)}
                isSignedIn={authState === "signed-in"}
                onSignIn={() => setSignInOpen(true)}
                completion={
                  journey.status === "ready"
                    ? journey.completeness
                    : { done: 0, total: 5, show: false }
                }
                onEdit={() => setEditorOpen(true)}
                onShare={() => void handleShare()}
                {...(authState === "signed-in"
                  ? { onSearchPeople: () => setUserSearchOpen(true) }
                  : {})}
                onPreview={() => setPreviewOpen(true)}
                onOpenArchive={() => setArchiveOpen(true)}
                onOpenPrivacy={() => setPrivacyOpen(true)}
                onSignOut={() => setSignOutOpen(true)}
              />


              {/* numbers only logging can move — held on their skeletons
                  until every record behind them has settled (record.settled
                  is latched), so the first values shown are the final ones,
                  shown once. The points tile reads the same habits ledger
                  total the TopBar pill shows — one figure, one source. */}
              <RecordNumbers
                totals={record.settled ? record.totals : null}
                points={habits.points}
                loading={!record.settled || journey.status === "loading"}
              />

              {/* Getting started (empty-state slice): the three first
                  steps in ONE card, each read from the real record —
                  it renders nothing once all three are done, so a new
                  account meets one card here instead of an empty
                  paragraph inside every section below. M-194: the
                  .pf-section wrapper lives INSIDE the card component —
                  it used to sit here unconditionally, so a completed
                  account (card = null) still paid the section's 40px
                  margin and met a large empty band before Your health. */}
              <GettingStartedCard />

              {/* Chapter signposts (F-42, M-204): the page is a long
                  stack of blocks; three quiet markers name its
                  chapters — health, record, story — above the groups
                  they gather. Same content, same order. */}
              <ChapterMark label="Your health" className="mt-12" />

              {/* Health (Plan B): the health content grouped as health,
                  under one named region — the assessment and its
                  starting point, nutrition, and lab reports. The
                  assessment keeps its id: the getting-started card's
                  first step anchors to #pf-assessment. */}
              <section aria-label="Health">
                <div className="pf-section pf-section-head">
                  <div>
                    <h2 className="pf-title">Your health</h2>
                  </div>
                </div>

                {/* W4-1: the assessment's permanent home — take, continue,
                    read the summary, retake. The getting-started card's
                    first step anchors here. */}
                <section id="pf-assessment" className="pf-section pf-anchor-jump" aria-label="Assessment">
                  <AssessmentProfileCard />
                </section>

                {/* M-300: Your body — the body inputs re-homed
                    from Trackers (M-298's open item; owner decision
                    2026-12-03 ~22:21 IST): the weigh-in logger and
                    history, the hot-day water switch and the
                    clear-body-data control, beside the starting
                    point they feed. M-317 (owner order 2026-12-05):
                    the body editor that also stood here is REMOVED —
                    the Assessment above is the one place the body
                    numbers are set. */}
                <section className="pf-section" aria-label="Your body">
                  <BodySection />
                </section>

                {/* W4-3: Nutrition's permanent home on Profile, beside the
                    assessment's — today's log against the target, or the
                    invitation to start. */}
                <section className="pf-section" aria-label="Nutrition">
                  <NutritionProfileCard />
                </section>

                {/* Lab reports: the values from the person's own printed
                    reports, each shown only against the range printed on
                    that report — a record, never an interpretation. */}
                <section className="pf-section" aria-label="Lab reports">
                  <LabReportsSection />
                </section>
              </section>

              <ChapterMark label="Your record" className="mt-12" />

              {/* the record: 12 weeks + what's being tracked */}
              <section
               
                className="pf-section pf-rise pf-rise-2"
                aria-labelledby="pf-record-title"
              >
                <div className="grid gap-3 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                  <div className="pf-card pf-card--pad">
                    <div className="pf-section-head">
                      <div>
                        <h2 id="pf-record-title" className="pf-title">
                          Last twelve weeks
                        </h2>
                      </div>
                      <p className="text-[length:var(--text-caption)] text-faint">
                        {record.settled ? (
                          /* The grid's own window — the twelve weeks the
                             title names — never a different window's
                             figure over this grid. */
                          `${fmtCount(record.grid.filter((d) => d.count > 0).length)} of ${fmtCount(record.grid.filter((d) => d.date <= record.today).length)} days`
                        ) : (
                          <span
                            className="pf-skel inline-block h-3 w-24 align-middle"
                            aria-hidden
                          />
                        )}
                      </p>
                    </div>
                    {record.settled ? (
                      <RecordGrid days={record.grid} today={record.today} onSelectDay={openDay} />
                    ) : (
                      <p className="text-[length:var(--text-caption)] text-faint">Loading your record…</p>
                    )}
                  </div>
                  <div className="pf-card pf-card--pad">
                    <div className="pf-section-head">
                      <div>
                        <h2 className="pf-title">
                          {record.settled ? (
                            `${record.things.filter((t) => t.on).length} things`
                          ) : (
                            <span
                              className="pf-skel inline-block h-5 w-20 align-middle"
                              aria-hidden
                            />
                          )}
                        </h2>
                      </div>
                    </div>
                    {record.settled ? (
                      <TrackedThings things={record.things} />
                    ) : (
                      <p className="text-[length:var(--text-caption)] text-faint">Loading…</p>
                    )}
                  </div>
                </div>
              </section>

              <ChapterMark label="Your story" className="mt-12" />

              {/* featured — the pinned post */}
              <section
               
                className="pf-section pf-rise pf-rise-3"
                aria-labelledby="pf-featured-title"
              >
                <div className="pf-section-head">
                  <div>
                    <h2 id="pf-featured-title" className="pf-title">
                      Featured moment
                    </h2>
                  </div>
                  {featuredContent ? (
                    <FeaturePrompt
                      hasFeatured
                      onPick={() => setFeaturedOpen(true)}
                      onClear={() =>
                        void space.actions
                          .setFeatured(null)
                          .then(() => toast("Removed from your profile."))
                      }
                    />
                  ) : null}
                </div>
                {featuredContent ? (
                  <FeaturedCard content={featuredContent} accent={accent} />
                ) : (
                  <button
                    type="button"
                    onClick={() => setFeaturedOpen(true)}
                    className="pf-card group flex w-full items-center gap-3 border-dashed px-4 py-4 text-left transition-colors hover:border-[color:var(--profile-accent-border)]"
                  >
                    <span
                      aria-hidden
                      className="grid size-10 shrink-0 place-items-center rounded-full"
                      style={{
                        background:
                          "color-mix(in oklab, var(--profile-accent,var(--amber)) 12%, transparent)",
                        color: "var(--profile-accent,var(--amber))",
                      }}
                    >
                      <BloomIcon name="first-bloom" size={16} />
                    </span>
                    <span className="min-w-0 flex-1 text-[length:var(--text-support)] leading-snug text-muted-foreground">
                      <span className="font-medium text-foreground">
                        Pin one moment that feels like you.
                      </span>{" "}
                      A story, a reflection, a reward, a milestone, only one.
                    </span>
                    <span className="mono hidden shrink-0 text-[length:var(--text-micro)] tracking-[var(--tracking-meta)] text-faint-strong uppercase transition-colors group-hover:text-foreground sm:block">
                      Choose
                    </span>
                  </button>
                )}
              </section>

              {/* tabs — moments / highlights / journey */}
              <div
               
                className="pf-tabs pf-rise pf-rise-4"
                role="tablist"
                aria-label="Profile sections"
              >
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    id={`pf-tab-${t.id}`}
                    aria-selected={tab === t.id}
                    aria-controls={`pf-panel-${t.id}`}
                    className="pf-tab"
                    onClick={() => setTab(t.id)}
                    data-testid={`pf-tab-${t.id}`}
                  >
                    {t.label}
                    {tabCounts[t.id] > 0 ? (
                      <span className="pf-tab-count">{tabCounts[t.id]}</span>
                    ) : null}
                  </button>
                ))}
              </div>

              {tab === "moments" ? (
                <section
                  id="pf-panel-moments"
                  role="tabpanel"
                  aria-labelledby="pf-tab-moments"
                  className="pf-section"
                >
                  <div className="pf-section-head">
                    <div>
                      <h2 className="pf-title">Bloom moments</h2>
                    </div>
                    <div className="pf-section-right">
                      <button
                        type="button"
                        onClick={() => setArchiveOpen(true)}
                        className="pf-btn pf-btn--ghost h-9 px-3 text-[length:var(--text-caption)]"
                      >
                        <Archive className="size-3.5" aria-hidden /> Archive
                      </button>
                      <button
                        type="button"
                        onClick={() => setComposerOpen(true)}
                        className="pf-btn h-9 px-3 text-[length:var(--text-caption)]"
                      >
                        <Plus className="size-3.5" aria-hidden /> New
                      </button>
                    </div>
                  </div>
                  {space.storiesBlock?.status === "error" ? (
                    <p className="rounded-xl border border-dashed border-border px-4 py-4 text-center text-[length:var(--text-caption)] text-muted-foreground">
                      {space.storiesBlock.message}{" "}
                      <button
                        type="button"
                        onClick={space.actions.refresh}
                        className="underline underline-offset-2 hover:text-foreground"
                      >
                        Try again
                      </button>
                    </p>
                  ) : (
                    <MomentsGrid
                      stories={allStories}
                      onOpenAt={(index) => setViewer({ stories: allStories, startIndex: index })}
                      onDelete={(story) => void deleteStory(story)}
                      onAddToHighlight={(story) =>
                        setHighlightEditor({ id: null, preselect: story.id })
                      }
                      onShareAgain={(story) => void shareAgain(story)}
                      onCreate={() => setComposerOpen(true)}
                    />
                  )}
                </section>
              ) : null}

              {tab === "highlights" ? (
                <section
                  id="pf-panel-highlights"
                  role="tabpanel"
                  aria-labelledby="pf-tab-highlights"
                  className="pf-section"
                >
                  <div className="pf-section-head">
                    <div>
                      <h2 className="pf-title">Highlights</h2>
                    </div>
                    <div className="pf-section-right">
                      {highlights.length > 4 ? (
                        <button
                          type="button"
                          onClick={() => setHighlightsAll((v) => !v)}
                          className="pf-link"
                        >
                          {highlightsAll ? "Less" : "See all"}
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => setHighlightEditor({ id: null, preselect: null })}
                        className="pf-btn h-9 px-3 text-[length:var(--text-caption)]"
                      >
                        <Plus className="size-3.5" aria-hidden /> New highlight
                      </button>
                    </div>
                  </div>
                  {highlightsBlock?.status === "ready" ? (
                    <HighlightRail
                      highlights={highlights}
                      showAll={highlightsAll}
                      onOpen={(i) => {
                        const h = highlights[i];
                        if (h && h.stories.length > 0)
                          setViewer({ stories: h.stories, startIndex: 0 });
                      }}
                      onCreate={() => setHighlightEditor({ id: null, preselect: null })}
                      onEdit={(h) => setHighlightEditor({ id: h.id, preselect: null })}
                    />
                  ) : highlightsBlock?.status === "error" ? (
                    <p className="text-[length:var(--text-caption)] text-faint">
                      {highlightsBlock.message}{" "}
                      <button
                        type="button"
                        onClick={space.actions.refresh}
                        className="underline underline-offset-2 hover:text-foreground"
                      >
                        Try again
                      </button>
                    </p>
                  ) : (
                    <RailSkeleton />
                  )}
                </section>
              ) : null}

              {tab === "journey" ? (
                <section
                  id="pf-panel-journey"
                  role="tabpanel"
                  aria-labelledby="pf-tab-journey"
                  className="pf-section"
                >
                  <div className="pf-section-head">
                    <div>
                      <h2 className="pf-title">Your Bloom record</h2>
                    </div>
                  </div>
                  <div className="pf-card pf-card--pad">
                    <JourneyCard
                      journey={journey}
                      accent={accent}
                      memberSince={identity.memberSince}
                      storyCount={allStories.length}
                      onShareMilestone={(milestoneId) => {
                        const milestone = milestonesList.find((m) => m.id === milestoneId) ?? null;
                        if (!milestone) return;
                        setComposerMilestone(milestone);
                        setComposerOpen(true);
                      }}
                    />
                  </div>
                </section>
              ) : null}

              {/* Plan B (senior diagnosis slice 5): the account half
                  of this page — Account & data, Membership, Trainer,
                  Household, Sessions — moved to its own route,
                  /settings (components/profile/AccountSettings.tsx).
                  Profile is identity, story, record and health now. */}

              <footer className="pf-footer">
                <p className="display text-[length:var(--text-body)] text-muted-foreground">Bloom</p>
                <p className="mono mt-1 text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-meta)] text-faint-strong">
                  Your record. Your story. Your Bloom.
                </p>
                <p className="mt-3 flex gap-4 text-[length:var(--text-meta)] text-muted-foreground">
                  <Link
                    to="/privacy"
                    className="underline underline-offset-2 hover:text-foreground"
                  >
                    Privacy
                  </Link>
                  <Link to="/terms" className="underline underline-offset-2 hover:text-foreground">
                    Terms
                  </Link>
                  <Link to="/refund" className="underline underline-offset-2 hover:text-foreground">
                    Refunds
                  </Link>
                  <Link to="/contact" className="underline underline-offset-2 hover:text-foreground">
                    Contact
                  </Link>
                </p>
              </footer>
            </div>
          )}
        </ProfileSwap>
      </main>

      {/* overlays */}
      {identity ? (
        <>
          <ProfileEditor
            open={editorOpen}
            onClose={() => setEditorOpen(false)}
            identity={identity.identity}
            onSave={saveIdentity}
            onCommitAvatar={space.actions.commitAvatar}
            onRemoveAvatar={space.actions.clearAvatar}
          />
          <PrivacySheet
            open={privacyOpen}
            onClose={() => setPrivacyOpen(false)}
            privacy={identity.privacy}
            hasUsername={Boolean(identity.identity.username)}
            onSave={space.actions.savePrivacySettings}
            onPreview={() => {
              setPrivacyOpen(false);
              setPreviewOpen(true);
            }}
          />
          <UserSearchSheet
            open={userSearchOpen}
            onClose={() => setUserSearchOpen(false)}
            currentUserId={userId}
            onOpenProfile={(username) => {
              setUserSearchOpen(false);
              void navigate({ to: "/$handle", params: { handle: username } });
            }}
          />
          <ProfileShareSheet
            open={shareSheetOpen}
            onClose={() => setShareSheetOpen(false)}
            identity={identity.identity}
            privacy={identity.privacy}
            onPreview={() => setPreviewOpen(true)}
            onEditUsername={() => setEditorOpen(true)}
          />
          {/* Sign-out is gated (M-234): sign-in is a magic link, so an
              accidental tap costs a trip to the inbox. The hero's button
              only opens this; the sign-out call fires on the explicit
              confirm. */}
          <BloomConfirm
            open={signOutOpen}
            onClose={() => setSignOutOpen(false)}
            title="Sign out?"
            description="You'll need a fresh sign-in link to get back in."
            confirmLabel="Sign out"
            cancelLabel="Cancel"
            busyLabel="Signing out…"
            onConfirm={() => space.actions.signOut()}
          />
          {userId ? (
            <StoryComposer
              open={composerOpen}
              userId={userId}
              defaultAccent={accent}
              defaultVisibility={identity.privacy.storyVisibility}
              moodEntries={moodEntries}
              rewards={rewardsBlock?.status === "ready" ? rewardsBlock.data : []}
              milestones={milestonesList}
              initialSource={composerSource}
              initialMilestone={composerMilestone}
              onPublish={publishStory}
              onClose={() => {
                setComposerOpen(false);
                setComposerSource(null);
                setComposerMilestone(null);
              }}
            />
          ) : (
            <StoryComposer
              open={composerOpen}
              userId="preview"
              defaultAccent={accent}
              defaultVisibility="private"
              moodEntries={[]}
              rewards={[]}
              milestones={[]}
              initialSource={null}
              onPublish={publishStory}
              onClose={() => {
                setComposerOpen(false);
                setComposerSource(null);
              }}
            />
          )}
          <StoryArchive
            open={archiveOpen}
            onClose={() => setArchiveOpen(false)}
            archived={storiesByAge?.archived ?? []}
            active={storiesByAge?.active.filter((s) => isStoryActive(s)) ?? []}
            onView={(story) => {
              setArchiveOpen(false);
              setViewer({ stories: [story], startIndex: 0 });
            }}
            onShareAgain={(story) => void shareAgain(story)}
            onDelete={(story) => void deleteStory(story)}
            onAddToHighlight={(story) => {
              setArchiveOpen(false);
              setHighlightEditor({ id: null, preselect: story.id });
            }}
          />
          <HighlightComposer
            open={highlightEditor !== null}
            editing={editingHighlight}
            allStories={allStories}
            preselectedStoryId={highlightEditor?.preselect ?? null}
            defaultAccent={accent}
            onSave={space.actions.saveHighlight}
            onDelete={space.actions.removeHighlight}
            onClose={() => setHighlightEditor(null)}
          />
          <FeaturedPicker
            open={featuredOpen}
            onClose={() => setFeaturedOpen(false)}
            current={identity.identity.featured}
            sources={featuredSources}
            stories={featuredSources.stories}
            onSelect={async (featured) => {
              await space.actions.setFeatured(featured);
              toast(featured ? "Featured on your profile." : "Removed.");
            }}
          />
        </>
      ) : null}

      <StoryViewer
        target={viewer}
        viewerName={identity?.identity.displayName ?? "You"}
        viewerAvatarPath={identity?.identity.avatarPath ?? null}
        accent={accent}
        userId={userId}
        userName={identity?.identity.displayName ?? null}
        ownerId={userId}
        onSeen={markSeen}
        onShareAgain={(story) => void shareAgain(story)}
        onAddToHighlight={(story) => setHighlightEditor({ id: null, preselect: story.id })}
        onDelete={
          viewer
            ? (story) => {
                void deleteStory(story).then(() => {
                  setViewer((v) =>
                    v && v.stories.length <= 1
                      ? null
                      : v
                        ? { ...v, stories: v.stories.filter((s) => s.id !== story.id) }
                        : null,
                  );
                });
              }
            : undefined
        }
        onClose={() => setViewer(null)}
      />

      <Dialog open={previewOpen} onOpenChange={(o) => !o && setPreviewOpen(false)}>
        <DialogContent className="top-1/2 left-1/2 max-h-[88dvh] w-[calc(100%-1.5rem)] max-w-[680px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border-border bg-surface">
          <DialogTitle className="sr-only">Profile preview</DialogTitle>
          {previewModel ? (
            <PublicProfileView
              model={previewModel}
              asPreview
              visitorId={userId}
              visitorName={identity?.identity.displayName ?? null}
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={signInOpen} onOpenChange={(o) => !o && setSignInOpen(false)}>
        <DialogContent className="top-1/2 left-1/2 w-[calc(100%-1.5rem)] max-w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-xl border-border bg-background">
          <DialogTitle className="sr-only">Sign in to Bloom</DialogTitle>
          <SignedOutProfile compact onSendMagicLink={space.actions.sendMagicLink} />
        </DialogContent>
      </Dialog>
    </div>
  );
}

function useOnlineStatus(): boolean {
  const [status, setStatus] = useState(true);
  useEffect(() => {
    setStatus(navigator.onLine);
    const on = () => setStatus(true);
    const off = () => setStatus(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return status;
}

function RailSkeleton() {
  return (
    <div className={cn("flex gap-3 opacity-60")} aria-hidden>
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <div className="pf-skel size-[64px] rounded-full" />
          <div className="pf-skel h-2.5 w-12" />
        </div>
      ))}
    </div>
  );
}
