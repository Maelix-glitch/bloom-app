/**
 * Settings — the grouped-row list at the bottom of the profile.
 *
 * The grammar is the one phones use everywhere: a small label floating above a
 * group of connected rows, quiet hairlines between them, and nothing else. An
 * earlier version of this wrapped every group in a bordered card on a
 * two-column grid, which reads as a dashboard of panels rather than a settings
 * list — the rows stopped feeling like one system and started competing.
 *
 * Two rules this file holds to:
 *
 *   · **Every row does something real.** Nothing here is a placeholder, and no
 *     group exists for symmetry. If Bloom grows a notification preference, it
 *     gets a row then; there is no "Notifications" heading waiting empty.
 *   · **A capability switch explains its consequence before it takes.** Turning
 *     cycle tracking off removes the cycle from the whole app — nav, Today,
 *     coach, profile. That is reversible but it is not small, so it asks first.
 */

import { useEffect, useMemo, useState } from "react";
import {
  IconArchive,
  IconBell,
  IconBloom,
  IconChevronRight,
  IconClock,
  IconDownload,
  IconDroplet,
  IconEye,
  IconImage,
  IconLock,
  IconLogIn,
  IconLogOut,
  IconMail,
  IconPalette,
  IconReplies,
  IconShare,
  IconSmartphone,
  IconSound,
  IconSprout,
  IconTrash,
  IconUser,
  IconVerified,
} from "@/components/profile/SettingsIcons";

import { useCycleVisible } from "@/hooks/useCycleVisible";
import { useOnboarding } from "@/hooks/useOnboarding";
import { useSound } from "@/hooks/useSound";
import { SEX_LABEL } from "@/lib/onboarding/profileKind";
import { requestWelcomeReplay } from "@/lib/welcome/replayRequest";
import { VERIFIED_BLUE, type VerificationStatus } from "@/lib/profile/verification";
import type { MemberBadge } from "@/lib/profile/badges";
import { MemberBadges } from "@/components/profile/MemberBadges";
import { VerifiedBadge } from "@/components/profile/VerifiedBadge";
import { BlockedSection } from "@/components/profile/BlockedSection";
import { ConsentSection } from "@/components/profile/ConsentSection";
import { ModerationSection } from "@/components/profile/ModerationSection";
import { TrustSection } from "@/components/profile/TrustSection";
import { BloomSheet, SheetBody } from "@/components/ui/bloom-sheet";
import { DotsDaybreak } from "@/components/dots/DotsControls";
import { ThemesGallery } from "@/components/progression/ThemesGallery";
import { CATALOG, componentsById } from "@/lib/rewards/catalog";
import { sanitizeProfile } from "@/lib/rewards/customization";
import {
  loadRewardsStore,
  setEquipped,
  subscribeRewards,
} from "@/lib/rewards/store";

import type {
  AccountDetails,
  ProfilePrivacy,
  Story,
  HighlightItem,
  ProfileIdentity,
} from "@/lib/profile/types";

/* ------------------------------- primitives ------------------------------ */

function Row({
  icon,
  label,
  hint,
  value,
  onClick,
  danger = false,
  testId,
}: {
  icon: React.ReactNode;
  label: string;
  /** A second line, only where the label alone is ambiguous. */
  hint?: string | undefined;
  value?: string | undefined;
  onClick?: (() => void) | undefined;
  danger?: boolean | undefined;
  testId?: string | undefined;
}) {
  const inner = (
    <>
      <span className="pf-row-icon" aria-hidden>
        {icon}
      </span>
      <span className="pf-row-text">
        <span className="pf-row-label">{label}</span>
        {hint ? <span className="pf-row-hint">{hint}</span> : null}
      </span>
      <span className={danger ? "pf-row-value pf-row-value--danger" : "pf-row-value"}>{value}</span>
      {onClick ? <IconChevronRight className="pf-row-chevron" /> : <span />}
    </>
  );
  if (!onClick) {
    return <div className="pf-row">{inner}</div>;
  }
  return (
    <button type="button" onClick={onClick} className="pf-row" data-testid={testId}>
      {inner}
    </button>
  );
}

/**
 * A row that flips something rather than opening something. Same grammar as
 * `Row`, but the whole row is the hit target and the state is announced.
 */
function SwitchRow({
  icon,
  label,
  value,
  on,
  onToggle,
  testId,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  on: boolean;
  onToggle: (next: boolean) => void;
  testId?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onToggle(!on)}
      className="pf-row"
      data-testid={testId}
    >
      <span className="pf-row-icon" aria-hidden>
        {icon}
      </span>
      <span className="pf-row-text">
        <span className="pf-row-label">{label}</span>
      </span>
      <span className="pf-row-value">{value}</span>
      <span className="pf-switch" data-on={on} aria-hidden>
        <span className="pf-switch-knob" />
      </span>
    </button>
  );
}

/**
 * A group: label, then connected rows. No card, no border around the lot — the
 * hairlines between rows are what hold it together.
 */
function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section aria-label={label} className="pf-group">
      <h2 className="pf-group-label">{label}</h2>
      <div className="pf-group-rows">{children}</div>
    </section>
  );
}

/**
 * The confirmation for switches that remove something from the app.
 *
 * Deliberately not a modal with a title, a paragraph and two heavy buttons: it
 * says the consequence in one line and offers two choices. Inline, where the
 * switch is, so the question and its context are the same place.
 */
function ConfirmRow({
  open,
  message,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <div className="pf-confirm" role="alertdialog" aria-label="Confirm change">
      <p className="pf-confirm-msg">{message}</p>
      <div className="pf-confirm-actions">
        <button type="button" className="pf-confirm-btn" onClick={onCancel}>
          Cancel
        </button>
        <button
          type="button"
          className="pf-confirm-btn pf-confirm-btn--go"
          onClick={onConfirm}
          autoFocus
        >
          Turn it off
        </button>
      </div>
    </div>
  );
}

/* -------------------------------- sections ------------------------------- */

/**
 * Personalization — how Bloom is shaped for this person.
 *
 * This is the only place the profile-shape answer lives after onboarding, and
 * it is a switch rather than a re-run of the setup questions: one decision,
 * clearly stated, reversible, and the cycle surfaces elsewhere respond to it
 * rather than duplicating it.
 */
function PersonalizationSection() {
  const { optedOut } = useCycleVisible();
  const { setKind, state } = useOnboarding();
  const { enabled, setEnabled, sound } = useSound();
  const [confirming, setConfirming] = useState(false);

  /* The answer given during setup, stored as it was given. It is shown, never
     inferred back out of the capability: "female, cycle off" and "prefer not
     to say" would otherwise look identical here. */
  const sexValue = state.sex ? SEX_LABEL[state.sex] : "Not answered";

  return (
    <Group label="Personalisation">
      <SwitchRow
        icon={<IconDroplet />}
        label="Cycle tracking"
        value={optedOut ? "off" : "on"}
        on={!optedOut}
        testId="pf-row-cycle"
        onToggle={(next) => {
          /* Turning it on is immediate. Turning it off takes the cycle out of
             the whole app, so it asks first. */
          if (next) {
            sound("toggleOn");
            setKind("cycle");
            return;
          }
          setConfirming(true);
        }}
      />
      <ConfirmRow
        open={confirming}
        message="Turning off cycle tracking removes Cycle from your Bloom, the nav entry, the Today ring and your coach's cycle context. Nothing you have logged is deleted, and you can turn it back on here."
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false);
          sound("toggleOff");
          setKind("no-cycle");
        }}
      />
      <SwitchRow
        icon={<IconSound />}
        label="Sound"
        value={enabled ? "on" : "off"}
        on={enabled}
        testId="pf-row-sound"
        onToggle={(next) => {
          /* setEnabled plays the confirmation itself when switching on — the
             only way to hear what you just enabled. */
          if (!next) sound("toggleOff");
          setEnabled(next);
        }}
      />
      {/* The Welcome, on demand (M-182): the gate owns the flow and this
          row only asks it to open, over the replay bus — Profile and the
          root-mounted gate share no React state. The run opens with the
          stored answers already in it and resets nothing; leaving it
          early changes nothing either. */}
      <Row
        icon={<IconSprout />}
        label="See the welcome again"
        hint="The setup questions, with your answers filled in. Nothing is reset."
        testId="pf-row-welcome-replay"
        onClick={() => {
          sound("open");
          requestWelcomeReplay();
        }}
      />
      <Row
        icon={<IconUser />}
        label="You told us"
        hint={
          state.sex
            ? "Asked once at setup. Changing it never deletes anything logged."
            : "Not asked yet, the switch above is what Bloom is going by."
        }
        value={sexValue}
      />
    </Group>
  );
}

/**
 * Verification — the settings face of the blue tick.
 *
 * The status (lib/profile/verification) is a stored record, and since
 * the owner's 2026-11-22 directive it is GRANT-ONLY: records are
 * created by the owner for eligible members, from a trusted session.
 * There is no step a member can complete to earn one — so the row no
 * longer shows a checklist, a count of steps, or any claim language.
 * Verified, the row says so with the tick itself. Not verified, it
 * says the one calm true thing and offers nothing to apply through:
 * no application flow exists, and this row does not invent one.
 * Nothing here can set or fake the state; it only reports it.
 */
function VerificationRow({
  verification,
  pending,
}: {
  verification: VerificationStatus;
  pending?: boolean | undefined;
}) {
  /* M-194: while the facts read is in flight, the status was computed
     from unproven facts and printed a false claim that the settled
     "Verified" then replaced. Hold the row's shape with no claim at
     all until the read lands. */
  if (pending) {
    return (
      <div className="pf-row" data-testid="pf-row-verification" aria-busy="true">
        <span className="pf-row-icon" aria-hidden>
          <span style={{ color: "var(--text-dim)" }}><IconVerified /></span>
        </span>
        <span className="pf-row-text">
          <span className="pf-row-label">Verification</span>
          <span className="pf-row-hint">&nbsp;</span>
        </span>
        <span className="pf-row-value">&nbsp;</span>
        <span />
      </div>
    );
  }

  if (verification.verified) {
    return (
      <div className="pf-row" data-testid="pf-row-verification">
        <span className="pf-row-icon" aria-hidden>
          <VerifiedBadge status={verification} size={15} />
        </span>
        <span className="pf-row-text">
          <span className="pf-row-label">Verification</span>
          <span className="pf-row-hint">Your account carries the verified badge.</span>
        </span>
        <span className="pf-row-value">Verified</span>
        <span />
      </div>
    );
  }

  return (
    <div className="pf-row" data-testid="pf-row-verification">
      <span className="pf-row-icon" aria-hidden>
        <span style={{ color: VERIFIED_BLUE }}><IconVerified /></span>
      </span>
      <span className="pf-row-text">
        <span className="pf-row-label">Verification</span>
        <span className="pf-row-hint">Verification is granted to eligible members.</span>
      </span>
      <span className="pf-row-value">Not verified</span>
      <span />
    </div>
  );
}

/**
 * Your badges — the settings face of the member badges (M-209).
 *
 * Rendered ONLY for a member who holds at least one badge: for
 * everyone else the row does not exist — the verification row above
 * already carries the grant idea, and an empty "no badges" row would
 * be a group existing for symmetry, which this file forbids. The row
 * is read-only and says the one honest thing about where badges come
 * from; there is nothing here to claim, request or edit.
 */
function BadgesRow({ badges }: { badges: readonly MemberBadge[] }) {
  return (
    <div className="pf-row" data-testid="pf-row-badges">
      <span className="pf-row-icon" aria-hidden>
        <IconBloom />
      </span>
      <span className="pf-row-text">
        <span className="pf-row-label">Your badges</span>
        <span className="pf-row-hint">Badges are granted by Bloom.</span>
      </span>
      <span className="pf-row-value">
        <MemberBadges badges={badges} size="sm" />
      </span>
      <span />
    </div>
  );
}

const ACCENT_LABEL: Record<ProfileIdentity["accent"], string> = {
  gold: "Gold",
  sky: "Sky",
  amber: "Amber",
  sage: "Sage",
  rose: "Rose",
};

/**
 * Themes: the Appearance group's door to the twelve founded themes
 * (M-241).
 *
 * Until now the themes lived only in the Atelier (Rewards, then a
 * second door), and Settings, where a person naturally looks to change
 * how the app looks, offered only the accent colour. This row closes
 * that gap with the same store and the same gallery: the name is the
 * equipped theme read live from the rewards store (the Atelier's own
 * source), and the sheet renders ThemesGallery itself, so there is one
 * gallery in the app, not a Settings copy of it. Equipping goes through
 * setEquipped, exactly as the Atelier's does, and BloomSkin republishes
 * the skin app-wide; the row's name follows because the row subscribes
 * to the same store. Nothing equipped reads as the honest default,
 * "Bloom default", the Atelier's own words for the same state.
 */
export function ThemesRow() {
  const [store, setStore] = useState(() => loadRewardsStore());
  const [open, setOpen] = useState(false);

  useEffect(() => subscribeRewards(() => setStore(loadRewardsStore())), []);

  const equipped = useMemo(() => sanitizeProfile(store.equipped), [store.equipped]);
  const themes = useMemo(() => CATALOG.components.filter((c) => c.kind === "theme"), []);
  const current = equipped.themeId ? componentsById.get(equipped.themeId) : undefined;

  return (
    <>
      <Row
        icon={<IconImage />}
        label="Theme"
        hint="The whole look: colours, surfaces and artwork"
        value={current?.title ?? "Bloom default"}
        onClick={() => setOpen(true)}
        testId="pf-row-theme"
      />
      <BloomSheet open={open} onClose={() => setOpen(false)} title="Themes" size="lg">
        <SheetBody className="thg-sheet-body">
          <div className="thg-sheet-scroll">
            <h3 className="thg-sheet-title">Themes</h3>
            <ThemesGallery
              themes={themes}
              equippedThemeId={equipped.themeId}
              onEquip={(theme) => {
                setEquipped({ themeId: theme.id });
                setStore(loadRewardsStore());
              }}
            />
          </div>
        </SheetBody>
      </BloomSheet>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Daybreak (M-319, re-founded by M-327)                               */
/* ------------------------------------------------------------------ */

const DAYBREAK_THEME_ID = "th-daybreak";
const DAYBREAK_RETURN_KEY = "bloom.daybreak.return.v1";

function readDaybreakReturn(): string {
  try {
    return window.localStorage.getItem(DAYBREAK_RETURN_KEY) ?? "";
  } catch {
    return "";
  }
}

function saveDaybreakReturn(themeId: string): void {
  try {
    window.localStorage.setItem(DAYBREAK_RETURN_KEY, themeId);
  } catch {
    /* Storage unavailable: the flip still works; the way back just
       lands on the Bloom default. */
  }
}

/**
 * Daybreak: the Braun Daybreak control as a one-flip theme switch.
 * It flips between the theme being worn and Daybreak, Bloom's light
 * theme (M-327 — a real light theme in the theme system: warm paper,
 * ink text, gold kept), through the same setEquipped the gallery
 * uses. Flipping to Daybreak remembers the theme it replaced
 * (device-local), and flipping back restores it, or the Bloom
 * default when there is nothing remembered. The seat is a compact
 * settings-row control (M-327: the M-319 centrepiece read as too
 * big, and its 400px canvas was most of the flip's repaint).
 */
export function DaybreakRow() {
  const [store, setStore] = useState(() => loadRewardsStore());

  useEffect(() => subscribeRewards(() => setStore(loadRewardsStore())), []);

  const equipped = useMemo(() => sanitizeProfile(store.equipped), [store.equipped]);
  const isDay = equipped.themeId === DAYBREAK_THEME_ID;

  const flip = (day: boolean) => {
    if (day) {
      saveDaybreakReturn(equipped.themeId ?? "");
      setEquipped({ themeId: DAYBREAK_THEME_ID });
    } else {
      const back = readDaybreakReturn();
      /* setEquipped's runtime contract deletes a slot handed null
         (back to the Bloom default); its Partial type does not
         admit null, so the deletion is spelled as the store's own
         record shape. */
      setEquipped({ themeId: back === "" ? (null as unknown as string) : back });
    }
    setStore(loadRewardsStore());
  };

  return (
    <div className="dots-daybreak">
      <div className="dots-daybreak__text">
        <p className="dots-daybreak__label">Daybreak</p>
        <p className="dots-daybreak__line">
          One flip to Daybreak, Bloom&rsquo;s light theme: warm paper, ink text, gold kept.
        </p>
      </div>
      <DotsDaybreak
        day={isDay}
        onFlip={flip}
        ariaLabel="Daybreak, flip between your theme and the light theme"
      />
    </div>
  );
}

export function AccountRow({
  identity,
  account,
  verification,
  verificationPending,
  badges = [],
  privacy,
  stories,
  isSignedIn,
  onOpenPrivacy,
  onShare,
  onPreview,
  onOpenArchive,
  onOpenStorySettings,
  onEdit,
  onSignOut,
  onSignIn,
  onExportAll,
  onOpenReminders,
  onOpenErase,
  onInstall,
  remindersValue,
  installValue,
}: {
  identity: ProfileIdentity;
  account: AccountDetails;
  /** Verification status — the Account group's Verification row. */
  verification: VerificationStatus;
  /** M-194: the facts read behind the status is still in flight — the
      row holds a neutral no-claim state instead of the unproven one. */
  verificationPending?: boolean;
  /** The member's badges (M-209), derived in lib/profile/badges. The
      badges row renders only when this is non-empty. */
  badges?: readonly MemberBadge[];
  privacy: ProfilePrivacy;
  stories: Story[];
  highlights: HighlightItem[];
  isSignedIn: boolean;
  onOpenPrivacy: () => void;
  onShare: () => void;
  onPreview: () => void;
  onOpenArchive: () => void;
  onOpenStorySettings?: (() => void) | undefined;
  onEdit: () => void;
  onSignOut: () => void;
  onSignIn: () => void;
  /** One file with the whole record. */
  onExportAll: () => void;
  /** Permission and per-kind switches. */
  onOpenReminders: () => void;
  /** Typed-confirmation erase. */
  onOpenErase: () => void;
  /** The install prompt, when the browser has one to give. */
  onInstall?: (() => void) | undefined;
  remindersValue: string;
  installValue: string | null;
}) {
  return (
    <div className="pf-settings">
      <Group label="Account">
        <Row
          icon={<IconMail />}
          label="Email"
          value={account.email ?? "not connected"}
        />
        <VerificationRow verification={verification} pending={verificationPending} />
        {badges.length > 0 ? <BadgesRow badges={badges} /> : null}
        <Row
          icon={<IconClock />}
          label="Tracking since"
          value={
            account.memberSince
              ? new Date(account.memberSince).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : "-"
          }
        />
        {isSignedIn ? (
          <Row
            icon={<IconLogOut />}
            label="Sign out"
            value="this device"
            onClick={onSignOut}
            danger
            testId="pf-row-signout"
          />
        ) : (
          <Row
            icon={<IconLogIn />}
            label="Sign in"
            value="magic link"
            onClick={onSignIn}
            testId="pf-row-signin"
          />
        )}
      </Group>

      <PersonalizationSection />

      <Group label="Appearance">
        <ThemesRow />
        <DaybreakRow />
        <Row
          icon={<IconPalette />}
          label="Accent"
          value={ACCENT_LABEL[identity.accent]}
          onClick={onEdit}
          testId="pf-row-accent"
        />
      </Group>

      <Group label="Privacy">
        <Row
          icon={<IconLock />}
          label="Profile visibility"
          value={privacy.profileVisibility === "public" ? "Public" : "Private"}
          onClick={onOpenPrivacy}
          testId="pf-row-privacy"
        />
        <ConsentSection />
        <BlockedSection />
        <ModerationSection />
        <TrustSection />
        <Row
          icon={<IconEye />}
          label="Preview as others see it"
          onClick={onPreview}
          testId="pf-row-preview"
        />
      </Group>

      <Group label="Stories">
        <Row
          icon={<IconArchive />}
          label="Archive"
          value={`${stories.length} kept`}
          onClick={onOpenArchive}
          testId="pf-row-archive"
        />
        {onOpenStorySettings ? (
          <Row
            icon={<IconReplies />}
            label="Replies, reactions & audience"
            onClick={onOpenStorySettings}
            testId="pf-row-story-settings"
          />
        ) : null}
      </Group>

      <Group label="Sharing & data">
        <Row
          icon={<IconShare />}
          label="Share profile"
          value={identity.username ? `/@${identity.username}` : "pick a @username"}
          onClick={onShare}
          testId="pf-row-share"
        />
        <Row
          icon={<IconDownload />}
          label="Download everything"
          value="json"
          testId="pf-row-export-all"
          onClick={onExportAll}
        />
        <Row
          icon={<IconBell />}
          label="Reminders"
          value={remindersValue}
          testId="pf-row-reminders"
          onClick={onOpenReminders}
        />
        {installValue ? (
          <Row
            icon={<IconSmartphone />}
            label="Install on this device"
            value={installValue}
            testId="pf-row-install"
            {...(onInstall ? { onClick: onInstall } : {})}
          />
        ) : null}
        <Row
          icon={<IconTrash />}
          label="Erase everything"
          value="permanent"
          danger
          testId="pf-row-erase"
          onClick={onOpenErase}
        />
      </Group>
    </div>
  );
}
