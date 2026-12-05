import { useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Settings, UserRound } from "lucide-react";

import { BloomIcon, type BloomIconName } from "@/components/icons/BloomIcon";
import { LiquidGlassScene, glassAttr } from "@/components/glass/LiquidGlassScene";
import { BLOOM_AURORA_COLORS } from "@/lib/glass/aurora";
import { routeShowsAppNav } from "@/lib/appNav";

import botanical from "@/assets/home/sidebar-botanical.jpg";
import { useRailIdentity } from "@/hooks/useRailIdentity";
import { useThemeArt } from "@/hooks/useThemeArt";
import { useCycleVisible } from "@/hooks/useCycleVisible";
import { useEntitlement } from "@/hooks/useEntitlement";
import { PLANS } from "@/lib/billing/plans";
import { verificationStatus } from "@/lib/profile/verification";
import { memberBadgesOf } from "@/lib/profile/badges";
import { MemberBadges } from "@/components/profile/MemberBadges";
import { ProfileAvatar } from "@/components/profile/ProfileAvatar";
import { VerifiedBadge } from "@/components/profile/VerifiedBadge";
import { BloomLogo } from "@/components/BloomLogo";
import { NotificationBell } from "@/components/notifications/NotificationCenter";
import { PointsChip } from "@/components/system/PointsChip";
import { Skeleton } from "@/components/ui/skeleton";
import { RailPointsCard } from "@/components/home/RailPointsCard";

/**
 * The primary destinations, marked with the bespoke registry glyphs (U4):
 * the old Lucide picks — GitBranch for Trackers, LifeBuoy for Coach — said
 * nothing about the places they named, in Bloom's language or any other.
 */
export const HOME_NAV: {
  label: string;
  to: string;
  icon: BloomIconName;
  match: (p: string) => boolean;
}[] = [
  { label: "Today", to: "/", icon: "today", match: (p) => p === "/" },
  { label: "Trackers", to: "/trackers", icon: "trackers", match: (p) => p.startsWith("/trackers") },
  { label: "Nutrition", to: "/nutrition", icon: "nutrition", match: (p) => p.startsWith("/nutrition") },
  { label: "Cycle", to: "/cycle", icon: "cycle", match: (p) => p.startsWith("/cycle") },
  { label: "Mood", to: "/mood", icon: "mood", match: (p) => p.startsWith("/mood") },
  { label: "Rewards", to: "/rewards", icon: "rewards", match: (p) => p.startsWith("/rewards") },
  { label: "Coach", to: "/coach", icon: "coach", match: (p) => p.startsWith("/coach") },
];

/**
 * The left rail every main page shares (lg and up). Inside an `.app-shell`
 * wrapper it is fixed to the left edge of the viewport — exactly one screen
 * tall, from the very top (there is no separate header bar any more) to the
 * bottom, where the botanical footer sits under a soft fade — so it never
 * scrolls with the page, however long the page is (Coach). The wrapper pads
 * for its width (see the App shell block in src/styles.css). `.app-nav` pins
 * Bloom's base palette so the rail is identical on every route, even ones
 * that retint the shared tokens (Rewards).
 *
 * Composition (Reskin slice 2, after the owner's prototype; shell form
 * since brief v4): the brand at the top; the destinations as plain
 * links on the rail's solid ground — the active one marked by the
 * glass indicator that slides under it (M-301), a 3px gold bar INSIDE
 * the pill's left edge and a gold glyph; the points card (RailPointsCard:
 * balance, percent of the way to the next rank, gold-gradient track —
 * the pre-v4 form, restored by owner directive 2026-11-19); Profile
 * below it; and at the foot, in a fixed-height botanical
 * band, the serif-italic tagline above the identity strip. The brand /
 * nav / card region scrolls on short screens; the footer stays pinned.
 * (Sync state lives in the Today TopBar pill alone — the rail used to
 * repeat it, and the duplicate was removed.)
 *
 * Alignment: the brand row is laid out exactly like a nav link (the same
 * 17px icon slot at the same x, the same gap), so the mark sits on the icon
 * column and the wordmark on the label column.
 */
/**
 * The primary nav, minus "Cycle" when it doesn't apply — either because
 * tracking is switched off, or because this person said the cycle isn't part
 * of their Bloom during setup.
 */
function useNavItems() {
  const { visible } = useCycleVisible();
  return visible ? HOME_NAV : HOME_NAV.filter((i) => i.to !== "/cycle");
}

export function HomeSidebar() {
  const navItems = useNavItems();
  /* M-237: an equipped theme brings its own sidebar artwork; Bloom's
     fern photograph stays the fallback when no theme is equipped. */
  const themeArt = useThemeArt();
  const { pathname } = useLocation();
  const profileActive = pathname === "/profile" || pathname.startsWith("/@");

  /* M-301 (owner correction 2026-12-04, on seeing M-297 live: "make
     the navigation back to normal — the liquid glass only takes
     place when we are selecting or a selected tab, not presented if
     not selected; and when we switch, the liquid glass transfers
     from today to trackers, not flickers, but smooth animation of
     transferring"): the M-297 scene is GONE — the rail is its normal
     solid self and the links wear no material at rest. In the
     scene's place, ONE glass indicator (Bloom's CSS glass, the
     control-layer material, in src/styles.css) sits under the
     ACTIVE destination alone and slides to the newly selected one
     when the route changes. It is a single element that is never
     unmounted while a destination is active, so a switch is a
     transform transition from wherever it currently rests — no
     flicker, no blink — and rapid switches retarget mid-flight.
     Measurement runs in a layout effect after every render (the
     set bails when nothing moved): the first mount and any arrival
     from a destination-less route (Settings) land with the
     transition disarmed, so the indicator starts AT the active link
     and only ever animates a real switch. A route with no active
     destination shows no indicator at all.
     RESTORATION (owner ruling, 2026-12-04 ~22:26 IST): the CSS
     indicator read as a plain dark pill in his screenshot ("its not
     reallyy liquid glass"), and he ordered the sidebar's glass
     treatment from the build he loved restored. The indicator is a
     real library pane again — but seated in its OWN pill-sized
     aurora scene that carries the slide on the scene element, so
     the pane inside never re-lays on a switch (the M-297 scene's
     flaw, answered rather than repeated). The rail itself stays
     solid (his standing correction; the M-309 lens wash over it was
     removed the same night — it painted the rail whitish).
     M-314 (2026-12-05): the scene additionally FREEZES when idle —
     see LiquidGlassScene's freezeWhenIdle. The library's aurora
     loop otherwise draws every frame for as long as the rail is
     mounted, which is every route, forever (the owner's "the side
     bar is veryy laggy", minutes after the 186daaf9 deploy). The
     freeze is the library's own static mode driven from the
     wrapper; the scene wakes for the slide (its style mutation,
     plus the wakeSignal below naming the seat it slides to) and
     re-freezes on its final frame. The glass itself is unchanged:
     real pane, stock rendering, the same slide.
     M-318 (2026-12-05, the owner's on-device check after the
     M-314 deploy: still laggy): the M-314 wake set still included
     pointerenter/pointermove, and on a desktop the pointer rests
     near the rail while he works — the scene was awake, rendering,
     exactly where his cursor was. The indicator now wakes on
     SIGNAL ONLY (the wrapper's signalOnlyWake): mount, and the
     wakeSignal below changing — the seat it slides to IS the
     selection change, so the slide still renders live and the
     re-freeze still lands on its final frame. Pointer, focus,
     resize and mutation no longer wake it. */
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [indicator, setIndicator] = useState<{ top: number; height: number } | null>(null);
  const [indicatorArmed, setIndicatorArmed] = useState(false);
  const indicatorShown = useRef(false);

  /* M-309: the measurement is scoped to the destination links
     (data-nav-dest). TanStack's Link ALSO stamps aria-current="page"
     on the brand link (to="/") whenever Today is active — the brand
     precedes the nav in document order, so the M-301 unscoped query
     measured the BRAND row and the indicator spent its life parked
     over the logo as an empty pill at the rail's top, while the
     selected tab showed only the old flat M-221 tint. Scoped to the
     real destinations, the one indicator can only ever sit under a
     destination link. */
  useLayoutEffect(() => {
    let raf = 0;
    const box = scrollRef.current;
    const active =
      box?.querySelector<HTMLElement>('[data-nav-dest][aria-current="page"]') ?? null;
    if (!box || !active) {
      indicatorShown.current = false;
      setIndicator((prev) => (prev === null ? prev : null));
      setIndicatorArmed(false);
    } else {
      const top = active.offsetTop;
      const height = active.offsetHeight;
      setIndicator((prev) =>
        prev && prev.top === top && prev.height === height ? prev : { top, height },
      );
      if (!indicatorShown.current) {
        indicatorShown.current = true;
        setIndicatorArmed(false);
        raf = requestAnimationFrame(() => setIndicatorArmed(true));
      } else {
        setIndicatorArmed(true);
      }
    }
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  });

  /* M-309: the sidebar's liquid-glass hover — the pointer's position
     rides two custom properties on whichever nav link is under it,
     and the link's hover sheen (styles.css) centres its lens there.
     One delegated listener on the scroll box; positions only, the
     painting is CSS. */
  const onNavPointerMove = (e: React.PointerEvent) => {
    const link = (e.target as HTMLElement).closest<HTMLElement>(".app-nav-link");
    if (!link) return;
    const r = link.getBoundingClientRect();
    link.style.setProperty("--mx", `${e.clientX - r.left}px`);
    link.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <aside className="app-nav app-sidebar z-[2] hidden w-[220px] shrink-0 flex-col overflow-clip border-r border-border lg:fixed lg:inset-y-0 lg:left-0 lg:flex">
      <div
        ref={scrollRef}
        onPointerMove={onNavPointerMove}
        className="relative min-h-0 flex-1 overflow-y-auto"
      >
        {indicator ? (
          /* The indicator is a REAL Liquid Glass pane now (owner
             ruling, 2026-12-04 ~22:26 IST: restore the sidebar's
             glass treatment from the build he loved). The scene is a
             pill-sized aurora scene seated exactly where the CSS
             indicator sat; its one pane fills it, and the SCENE
             carries the slide — transform on the scene element, so
             the library never re-lays a pane when the selection
             switches (the M-301 objection to the M-297 scene, whose
             panes were the links themselves). The pane carries no
             --glass-* tuning (M-309 round 4: the library renders
             stock); its .app-nav-indicator dress in styles.css is
             the pre-upgrade dress only — in WebGL mode the bridge
             stands it down, in CSS mode the vendor's own frost
             outranks it. Measurement is unchanged (M-309: scoped to
             the destination links, never the brand). */
          <LiquidGlassScene
            backdrop="aurora"
            colors={BLOOM_AURORA_COLORS}
            dim="0.15"
            freezeWhenIdle
            signalOnlyWake
            wakeSignal={`${indicator.top}:${indicator.height}`}
            className="app-nav-indicator-scene lg-scene lg-scene--aurora"
            style={{
              transform: `translateY(${indicator.top}px)`,
              height: `${indicator.height}px`,
              ...(indicatorArmed ? {} : { transition: "none" }),
            }}
          >
            <span
              {...glassAttr}
              aria-hidden="true"
              data-testid="app-nav-indicator"
              data-armed={indicatorArmed ? "true" : "false"}
              className="app-nav-indicator rounded-xl"
            />
          </LiquidGlassScene>
        ) : null}
        <Link
          to="/"
          className="mx-[var(--space-4)] flex h-[64px] items-center gap-[var(--space-3)] px-[var(--space-3)] text-foreground"
          aria-label="Bloom - Today"
        >
          {/* -3px margins give the 22px arc a 16px box — a nav icon's — so it
              is centred on the icon column and the wordmark starts where the
              labels do. */}
          <BloomLogo size={22} className="-m-[var(--space-1)] shrink-0" />
          <span className="font-display text-[length:var(--text-title)] leading-none tracking-wide">Bloom</span>
        </Link>
        <nav className="mt-[var(--space-2)] space-y-[var(--space-1)] px-[var(--space-4)]" aria-label="Primary">
          {navItems.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.label}
                to={item.to}
                data-nav-dest
                aria-current={active ? "page" : undefined}
                className={`app-nav-link relative flex w-full items-center gap-[var(--space-3)] rounded-xl px-[var(--space-3)] py-[var(--space-3)] text-[length:var(--text-callout)] font-medium leading-[var(--leading-callout)] ${
                  active ? "app-nav-link-active" : ""
                }`}
              >
                {/* The gold bar inside the pill's left edge marks the
                    active destination (brief v4 §20 — it used to sit on
                    the rail's outer edge, detached from the pill); the
                    pill fill and the gold glyph ride in
                    .app-nav-link-active and .app-nav-glyph (see
                    src/styles.css). */}
                {active ? <span aria-hidden="true" className="app-nav-tick" /> : null}
                {/* The glyph rides in .app-nav-glyph: the wrapper carries
                    the colour and the grow/settle transform, and
                    data-glyph keys the per-glyph choreography (see
                    "Sidebar icon motion" in src/styles.css). M-297: the
                    stroke steps up to 2.2 (owner: the icons read too
                    thin) and the glow disc is gone (owner: no glow). */}
                <span className="app-nav-glyph" data-glyph={item.icon}>
                  <BloomIcon name={item.icon} size={17} strokeWidth={2.2} />
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mx-[var(--space-4)] mt-[var(--space-5)]">
          <RailPointsCard />
        </div>
        <Link
          to="/profile"
          data-nav-dest
          aria-current={profileActive ? "page" : undefined}
          className={`app-nav-link relative mx-[var(--space-4)] mt-[var(--space-3)] flex items-center gap-[var(--space-3)] rounded-xl px-[var(--space-3)] py-[var(--space-3)] text-[length:var(--text-callout)] font-medium leading-[var(--leading-callout)] ${
            profileActive ? "app-nav-link-active" : ""
          }`}
        >
          {profileActive ? <span aria-hidden="true" className="app-nav-tick" /> : null}
          {/* The bespoke profile glyph in the same .app-nav-glyph wrapper
              as the primary links, so it takes the same colour and
              choreography (it carried a stock Lucide person before). */}
          <span className="app-nav-glyph" data-glyph="profile">
            <BloomIcon name="profile" size={17} strokeWidth={2.2} />
          </span>
          Profile
        </Link>
      </div>

      {/* Botanical footer: Bloom's own fern photograph, local to the foot
          of the rail now (it spanned the whole rail before the reskin),
          under a dark gradient scrim. Since brief v4 (M-49) the band is
          a FIXED height (`.app-sidebar-footer`, 200px): the photograph
          is masked to dissolve upward instead of cropping at a hard
          line, the tagline sits over the scrim's strengthened band, and
          the identity strip is pinned at the foot — the old auto-height
          footer carried an 80px dead gap (pt-20) above the tagline. */}
      <div className="app-sidebar-footer relative shrink-0 overflow-hidden">
        <div
          aria-hidden="true"
          className="app-sidebar-botanical pointer-events-none absolute inset-0"
        >
          <img
            src={themeArt?.sidebar ?? botanical}
            alt=""
            loading="lazy"
            width={600}
            height={1200}
            className="h-full w-full object-cover object-bottom"
          />
        </div>
        <div aria-hidden="true" className="app-sidebar-scrim absolute inset-0" />
        <div className="relative flex h-full flex-col justify-end">
          <div className="app-sidebar-quote px-[var(--space-6)] pb-[var(--space-3)]">
            <p className="font-display text-[length:var(--text-section)] italic leading-snug text-muted-foreground">
              A calmer you, a brighter tomorrow.
            </p>
          </div>
          <RailProfile />
        </div>
      </div>
    </aside>
  );
}

/**
 * The identity block at the foot of the rail, pinned at the botanical
 * footer's base: the avatar, the name, the member's PLAN, and the
 * settings affordance. Since brief v4 (M-91) the sub-line is the plan —
 * the level lives in the Level card alone, so it is stated once in the
 * rail, never twice — and the avatar carries no presence dot (a device
 * cannot know whether its owner is "online"; the dot claimed a state
 * nothing measured). Signed out it invites you in, as before.
 */
function RailProfile() {
  const id = useRailIdentity();
  const entitlement = useEntitlement();
  const signedIn = id.status === "signed-in";
  /* The verified tick beside the rail name, from the same status as the
     Profile hero — grant-only (2026-11-22): a record in
     account_verifications, granted by the owner, is the whole truth.
     The badge component itself renders nothing unless the status is
     verified, so the tick MEANS something real; the rail wears it in
     Bloom gold (tone="gold") because the blue read as an off-palette
     import inside the rail (brief v4; M-91). The record fact the
     identity carries is unproven until its verification read lands —
     the conservative direction. */
  const verification = verificationStatus({
    hasRecord: id.verification.hasRecord,
  });
  /* The member badges (M-209), from the same identity read. The rail
     is 220px wide and this row already truncates the name beside the
     avatar and the settings link — three pills (~230px of labels)
     cannot fit without crushing the name to nothing, so the rail
     wears the single highest-priority badge (the derivation's order:
     founder, trainer, tester) at the small size. The full set lives
     on the Profile hero and in Settings. */
  const railBadges = memberBadgesOf(id.badges);
  // While the session is still restoring, the name holds a skeleton bar
  // (M-202, F-01) — painting "Sign in" here flashed guest copy at
  // signed-in users on every cold load, and an ellipsis reads as a
  // broken label rather than a loading state.
  const namePending = !signedIn && id.status === "checking";
  const name = signedIn
    ? (id.displayName ?? "Your profile")
    : id.status === "checking"
      ? null
      : "Sign in";
  /* The plan line: the real entitlement's plan name. While it loads, a
     skeleton bar in its slot; when billing is unavailable the row falls
     back to the member's @username rather than inventing a plan. */
  const linePending =
    (signedIn && entitlement.kind === "loading") || (!signedIn && id.status === "checking");
  const line = signedIn
    ? entitlement.kind === "loading"
      ? null
      : entitlement.kind === "ready"
        ? PLANS[entitlement.entitlement.tier].name
        : id.username
          ? `@${id.username}`
          : "Bloom account"
    : id.status === "checking"
      ? null
      : "Sync across your devices";
  return (
    <div className="app-sidebar-profile relative flex items-center gap-[var(--space-3)] px-[var(--space-4)] py-[var(--space-4)]">
      <Link
        to="/profile"
        className="flex min-w-0 flex-1 items-center gap-[var(--space-3)] rounded-full"
        aria-label={signedIn ? "Your profile" : id.status === "checking" ? "Profile" : "Sign in"}
        data-testid="rail-profile"
      >
        <span className="relative shrink-0">
          <ProfileAvatar
            name={id.displayName ?? "Bloom"}
            avatarPath={id.avatarPath}
            accent={id.accent}
            size={40}
          />
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-[var(--space-2)] text-[length:var(--text-callout)] font-medium leading-[var(--leading-callout)] text-foreground">
            {namePending ? (
              <Skeleton className="inline-block h-[0.95em] w-24" aria-hidden />
            ) : (
              <span className="truncate">{name}</span>
            )}
            {signedIn ? <VerifiedBadge status={verification} size={14} tone="gold" /> : null}
            {signedIn ? <MemberBadges badges={railBadges.slice(0, 1)} size="sm" /> : null}
          </span>
          <span className="block truncate text-[length:var(--text-caption)] leading-[var(--leading-caption)] text-muted-foreground">
            {linePending ? (
              <Skeleton className="inline-block h-[0.95em] w-16" aria-hidden />
            ) : (
              line
            )}
          </span>
        </span>
      </Link>
      <Link
        to="/settings"
        aria-label="Settings"
        title="Settings"
        className="shrink-0 rounded-lg p-[var(--space-2)] text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
      >
        <Settings className="size-[18px]" strokeWidth={2} />
      </Link>
    </div>
  );
}

/**
 * Phones and tablets have no rail. Until M-249 this mounted a fixed brand
 * bar (mark + wordmark + the account buttons); the owner asked for the
 * brand header gone (2026-11-25) — "just the floating profile and the
 * other buttons". What remains is exactly that: the account cluster
 * (points, bell, settings, profile) floating at the top right, each
 * button carrying its own chip material (.bloom-icon-btn in shell.css,
 * the points pill its own), no strip behind them. The container is
 * click-through (pointer-events-none) so the page owns the top again;
 * the shell still reserves the old 60px (--app-top-bar) so no page
 * layout moved. The primary links live in the bottom tab bar
 * (HomeMobileNav).
 */
export function HomeMobileBar() {
  const { pathname } = useLocation();
  const profileActive = pathname === "/profile" || pathname.startsWith("/@");
  return (
    <div className="app-nav app-mobile-bar pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between px-[var(--space-4)] pt-[var(--space-3)] lg:hidden">
      {/* M-258 (owner, 2026-11-27): the points pill lives at the top-LEFT;
          the bell, settings and profile stay at the top-right. */}
      <div className="pointer-events-auto">
        <PointsChip compact />
      </div>
      <div className="pointer-events-auto flex items-center gap-[var(--space-2)]">
        <NotificationBell />
        {/* The rail's settings gear, mirrored in the phone bar (Plan B):
            the account sections live on /settings now, and phones have
            no rail to carry the gear. */}
        <Link
          to="/settings"
          aria-label="Settings"
          title="Settings"
          className="bloom-icon-btn"
        >
          <Settings className="size-[18px]" strokeWidth={1.75} />
        </Link>
        <Link
          to="/profile"
          aria-label="Your profile"
          aria-current={profileActive ? "page" : undefined}
          data-active={profileActive}
          className="bloom-icon-btn"
        >
          <UserRound className="size-[18px]" strokeWidth={1.75} />
        </Link>
      </div>
    </div>
  );
}

/**
 * The phone tab bar — a floating pill (Reskin slice 2, after the owner's
 * prototype): inset from the screen edges, panel at 90% over a backdrop
 * blur, a heavy soft shadow; the geometry lives in src/styles/responsive.css
 * (§3) and the active pill in src/styles.css. Seven destinations share the
 * width equally (flex: 1) so every label always fits — even on a 320px
 * phone — and each item meets the 48px touch floor.
 */
export function HomeMobileNav() {
  const { pathname } = useLocation();
  const navItems = useNavItems();
  return (
    <nav className="app-nav app-mobile-nav fixed inset-x-[var(--space-3)] z-20 lg:hidden" aria-label="Primary">
      {navItems.map((item) => {
        const active = item.match(pathname);
        return (
          <Link
            key={item.label}
            to={item.to}
            aria-current={active ? "page" : undefined}
            aria-label={item.label}
            className={active ? "" : "text-muted-foreground"}
          >
            <span className="app-nav-glyph" data-glyph={item.icon}>
              <BloomIcon name={item.icon} size={22} strokeWidth={active ? 2.1 : 1.75} />
            </span>
            <span aria-hidden="true">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

/**
 * AppNav — the app's one chrome: on desktop the rail (brand + primary
 * links + profile) fixed beside the page's own <main>; on phones the
 * brand bar fixed on top and the tab bar at the bottom. The pieces are
 * all viewport-fixed, and `.app-shell` (src/styles.css) pads page
 * content for whichever chrome is shown, so the chrome itself no
 * longer needs to live inside a page.
 *
 * It is mounted exactly once, by the root layout through `AppNavGate`
 * below — never by a page. It used to be rendered by every page, and
 * because the root remounts each page on navigation (the keyed
 * crossfade wrapper), the rail was destroyed and recreated on every
 * tab switch: its arrival animation replayed, its botanical and avatar
 * images were new DOM nodes, and the whole sidebar visibly refreshed.
 * At the root it is the same DOM on every route; switching tabs only
 * moves the active state across it.
 */
export function AppNav() {
  return (
    <>
      <HomeSidebar />
      <HomeMobileBar />
      <HomeMobileNav />
    </>
  );
}

/**
 * The root layout's chrome switch: renders `AppNav` on the routes that
 * carry it (see `routeShowsAppNav` in src/lib/appNav.ts for the set and
 * why), nothing anywhere else — the public pages, the gate and the 404
 * stand without a rail, exactly as they did when pages owned the chrome.
 */
export function AppNavGate() {
  const { pathname } = useLocation();
  return routeShowsAppNav(pathname) ? <AppNav /> : null;
}
