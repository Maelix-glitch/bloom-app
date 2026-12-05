/**
 * NutritionPage — the Nutrition tab (W4-3 N4), rebuilt to the owner's
 * prototype composition (N-UI): header + gold Add food, the date strip,
 * the rings hero with its provenance ledger, the meal timeline beside
 * the week panel and the micronutrient spectrum, today's plan, and the
 * pattern lab over real mood check-ins.
 *
 * Every number on this page comes from the nutrition lib over the
 * user's real log — totals, the target comparison (safety-gated: a
 * substantive safety block means no targets and no deficit framing
 * anywhere on the page), provenance shares, week aggregates, spectrum
 * floors. The page assembles and arranges; it derives nothing itself.
 * Deleting an entry is undoable for the shared undo window, and
 * yesterday's meals can be copied into today in one tap.
 */

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { Camera, ChevronDown, Plus, Undo2, X } from "lucide-react";

import { FeelIn } from "@/components/system/FeelIn";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useBodyProfile } from "@/hooks/useBodyProfile";
import { useMoodSystem } from "@/hooks/useMoodSystem";
import { peekEntitlement } from "@/lib/billing/entitlement";
import { requestPaywall } from "@/lib/billing/paywall";
import { canUse } from "@/lib/billing/plans";
import { useNutrition, yesterdayOf } from "@/hooks/useNutrition";
import { usePlan } from "@/hooks/usePlan";
import { shiftDay } from "@/lib/localDay";
import { aggregateDays } from "@/lib/mood/analytics";
import { UNDO_WINDOW_MS, type Undoable } from "@/lib/undo";
import {
  moodPatterns,
  spectrumForDay,
  sumNutrients,
  weekAggregates,
  type LogEntry,
  type Meal,
  type PatternDayInput,
} from "@/lib/nutrition";
import { AddFoodSheet } from "./AddFoodSheet";
import { DateNav, NutritionHero } from "./NutritionHero";
import { FoodCaptureSheet } from "./FoodCaptureSheet";
import { DishesSection } from "./DishesSection";
import { FoodIndexSection } from "./FoodIndexSection";
import { measuresSummary, recipeCardsCopy } from "@/lib/reasons";
import { PatternLab, Spectrum, WeekPanel } from "./NutritionPanels";
import { MetabolicTwinSection } from "./MetabolicTwinSection";
import { GrocerySection } from "./GrocerySection";
import { ModesSection } from "./ModesSection";
import { NutritionPlanSection } from "./NutritionPlanSection";
import { ProgrammesSection } from "./ProgrammesSection";
import { NutritionTimeline } from "./NutritionTimeline";
import { PhotoCreditsSheet } from "./PhotoCreditsSheet";

interface SheetState {
  open: boolean;
  meal: Meal | null;
  editing: LogEntry | null;
}

/**
 * The phone views (M-265): at phone width the today view is not one
 * ~30-screen stack — the sub-nav switches between these views and the
 * phone block in nutrition.css shows only the active one. The view is
 * a pure display grouping: "today" is the day itself (hero, log,
 * timeline), "plan" carries the plan and the two record insights that
 * read off it (the metabolic twin, the pattern lab), and grocery,
 * modes, programmes and dishes keep their own sections' views.
 * Desktop never hides anything — every hiding rule lives inside the
 * phone media query.
 */
export type NutView = "today" | "plan" | "grocery" | "modes" | "programmes" | "dishes";

/** Each view's sub-nav anchor — the section id its item points at. */
const ANCHOR_OF_VIEW: Record<NutView, string> = {
  today: "nut-today",
  plan: "nut-plan",
  grocery: "nut-grocery",
  modes: "nut-modes",
  programmes: "nut-programmes",
  dishes: "nut-dishes",
};

/**
 * The Nutrition sub-nav (brief v7 N2, M-155): the section anchors as
 * plain text under ONE gold underline that slides to the section in
 * view. The pills are retired — no fill, no ring; the active item is
 * foreground text (data-selected + aria-current="page") and the
 * indicator, measured onto it (offsetLeft/width) and moved by
 * transform only. The entries follow the sections' own render
 * conditions exactly (the grocery entry exists only when its section
 * does), so an item never points at a section that is not on the
 * page. Until the scrollspy marks a section, no item is selected
 * and the underline stays hidden — the honest state.
 *
 * M-265: the items are also the phone view switchers. A click chooses
 * the item's view (the page re-marks the root, and the phone CSS
 * shows only that view); on desktop widths the click ALSO keeps the
 * anchor behaviour, smooth-scrolling to the section, while on phone
 * the bar itself scrolls to the top of the viewport so the chosen
 * view starts at its top. `active` is the EFFECTIVE selection the
 * page computed — the explicitly chosen view wins over the scrollspy;
 * before any choice the scrollspy drives it, exactly as before.
 * Without an onSelect (a bare render) the items stay plain anchors.
 */
export function NutritionSubNav({
  active,
  showGrocery,
  onSelect,
}: {
  active: string | null;
  showGrocery: boolean;
  onSelect?: (view: NutView) => void;
}) {
  const navRef = useRef<HTMLElement | null>(null);
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = navRef.current?.querySelector<HTMLElement>('a[data-selected="true"]');
      setIndicator(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, showGrocery]);

  const choose =
    (id: string, view: NutView) =>
    (event: ReactMouseEvent<HTMLAnchorElement>) => {
      if (!onSelect) return;
      event.preventDefault();
      onSelect(view);
      const desktop =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(min-width: 30.0625rem)").matches;
      if (desktop) {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        navRef.current?.scrollIntoView({ block: "start" });
      }
    };

  const itemProps = (id: string, view: NutView) => ({
    className: "nut-subnav__item",
    "data-selected": active === id || undefined,
    "aria-current": active === id ? ("page" as const) : undefined,
    onClick: choose(id, view),
  });

  return (
    <nav ref={navRef} className="nut-subnav" aria-label="Nutrition sections">
      <a {...itemProps("nut-today", "today")} href="#nut-today">
        Today
      </a>
      <a {...itemProps("nut-plan", "plan")} href="#nut-plan">
        Plan
      </a>
      {showGrocery ? (
        <a {...itemProps("nut-grocery", "grocery")} href="#nut-grocery">
          Grocery &amp; pantry
        </a>
      ) : null}
      <a {...itemProps("nut-modes", "modes")} href="#nut-modes">
        Condition modes
      </a>
      <a {...itemProps("nut-programmes", "programmes")} href="#nut-programmes">
        Programmes
      </a>
      <a {...itemProps("nut-dishes", "dishes")} href="#nut-dishes">
        Dishes
      </a>
      <span
        className="nut-subnav__indicator"
        aria-hidden="true"
        data-active={active ?? undefined}
        style={{
          transform: `translateX(${indicator?.x ?? 0}px)`,
          width: indicator?.w ?? 0,
          opacity: indicator ? 1 : 0,
        }}
      />
    </nav>
  );
}

export function NutritionPage() {
  const nutrition = useNutrition();
  const body = useBodyProfile();
  const plan = usePlan();
  const { entries: moodEntries } = useMoodSystem();
  const [day, setDay] = useState(nutrition.today);
  const [sheet, setSheet] = useState<SheetState>({ open: false, meal: null, editing: null });
  const [captureOpen, setCaptureOpen] = useState(false);
  /* M-293 (the Recipe Cards): Fine Measures is collapsed by default —
     its one-line summary is the tier-3 surface; the spectrum itself
     mounts on Expand. */
  const [measuresOpen, setMeasuresOpen] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [undoable, setUndoable] = useState<(Undoable & { entry: LogEntry }) | null>(null);
  const [activeAnchor, setActiveAnchor] = useState<string | null>(null);
  /* The phone view (M-265): null until the person picks a sub-nav
     item; the effective view defaults to "today" and the effective
     sub-nav selection is the chosen view's anchor once chosen — the
     scrollspy's mark only drives the bar before any choice. */
  const [chosenView, setChosenView] = useState<NutView | null>(null);
  const view: NutView = chosenView ?? "today";
  const selectedAnchor = chosenView ? ANCHOR_OF_VIEW[chosenView] : activeAnchor;

  const isToday = day === nutrition.today;
  const dayLog = nutrition.dayLog(day);
  const comparison = nutrition.comparison(day);
  const targets = nutrition.targetState.kind === "ready" ? nutrition.targetState.targets : null;

  const week = useMemo(
    () => weekAggregates(nutrition.entries, day, targets?.proteinG ?? null),
    [nutrition.entries, day, targets],
  );
  const spectrum = useMemo(
    () => spectrumForDay(dayLog.entries, nutrition.spectrumSex),
    [dayLog.entries, nutrition.spectrumSex],
  );
  /* M-293: the Fine Measures collapsed line — the day's measured
     nutrients against their lines, the closest and the lowest named
     (the words are reasons.ts'; the ratios are the spectrum's own). */
  const measuresLine = useMemo(() => {
    const measured = spectrum.filter((r) => r.value !== null);
    const aimed = measured.filter((r) => !r.limit && r.reference > 0);
    let closest: string | null = null;
    let lowest: string | null = null;
    if (aimed.length > 0) {
      const byRatio = [...aimed].sort(
        (a, b) => a.value! / a.reference - b.value! / b.reference,
      );
      lowest = byRatio[0]!.label;
      closest = byRatio[byRatio.length - 1]!.label;
    }
    return measuresSummary(measured.length, closest, lowest);
  }, [spectrum]);

  /* PatternLab inputs: the last 28 days of real food logs joined with
     the mood module's own day aggregation (mean check-in, 1–10). Days
     without a check-in or without food simply take part in nothing —
     `moodPatterns` enforces the two-days-each-side minimum. */
  const patterns = useMemo(() => {
    const moodByDay = new Map(aggregateDays(moodEntries).map((agg) => [agg.date, agg.mood]));
    const days: PatternDayInput[] = [];
    for (let back = 27; back >= 0; back -= 1) {
      const d = shiftDay(nutrition.today, -back);
      const dayEntries = nutrition.entries.filter((e) => e.day === d);
      const totals = sumNutrients(dayEntries.map((e) => e.nutrients));
      days.push({
        day: d,
        mood: moodByDay.get(d) ?? null,
        hasFood: dayEntries.length > 0,
        proteinG: totals.proteinG,
        fibreG: dayEntries.length > 0 ? (totals.fibreG ?? null) : null,
        breakfastProteinG: sumNutrients(
          dayEntries.filter((e) => e.meal === "breakfast").map((e) => e.nutrients),
        ).proteinG,
      });
    }
    return moodPatterns(days, {
      proteinTargetG: targets?.proteinG ?? null,
      fibreReferenceG: 30,
    });
  }, [moodEntries, nutrition.entries, nutrition.today, targets]);

  /* The undo snapshot dies with its window, like every Bloom undo. */
  useEffect(() => {
    if (!undoable) return;
    const t = window.setTimeout(() => setUndoable(null), UNDO_WINDOW_MS);
    return () => window.clearTimeout(t);
  }, [undoable]);

  const remove = (entry: LogEntry) => {
    nutrition.removeEntry(entry);
    setUndoable({
      id: Date.now(),
      message: `Removed “${entry.name}”.`,
      until: Date.now() + UNDO_WINDOW_MS,
      entry,
    });
  };

  const undo = () => {
    if (!undoable) return;
    nutrition.restoreEntry(undoable.entry);
    setUndoable(null);
  };

  const yesterday = yesterdayOf(day);
  const yesterdayCount = nutrition.dayLog(yesterday).entries.length;

  /* The merged empty state (empty-state slice, diagnosis §C): an
     account that has never logged a food and has no plan does not get
     a stack of separate empty blocks — the zeroed hero, a "nothing
     logged" card, four empty meal cards, an empty week, an empty
     spectrum, an all-insufficient twin, an empty grocery list and an
     empty pattern lab. It gets ONE empty state with one action. The
     plan section keeps its own states below (a refusal is a standing
     state, "create my plan" is a real offer, a ready plan is
     content), and the dish library, modes and programmes stay —
     they are content, not empty states. A plan that exists for
     another day ("outdated") also ends the merged state: the person
     has a plan history, and the day view is the honest surface. */
  const freshAccount =
    nutrition.entries.length === 0 &&
    (plan.state.kind === "can_generate" || plan.state.kind === "refused");

  /* Sub-nav scrollspy (brief v4 Slice 3): the sticky bar marks the
     section in view. IntersectionObserver in the house pattern — no
     scroll listeners, and where IO is absent (jsdom, very old
     webviews) no chip is marked, which is the honest state. The band
     is the strip just under the stuck bar: a section counts as
     current when it crosses it. */
  useEffect(() => {
    if (!isToday || typeof IntersectionObserver === "undefined") return;
    const ids = ["nut-plan", "nut-grocery", "nut-modes", "nut-programmes", "nut-dishes"];
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveAnchor(entry.target.id);
        }
      },
      { rootMargin: "-88px 0px -55% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [isToday, freshAccount]);

  return (
    <div
      className="nut-wrap nut-page"
      data-nut-view-active={isToday ? view : undefined}
    >
      <header className="nut-rise">
        <h1 className="mt-2 font-display text-[clamp(30px,4.6vw,44px)] leading-[var(--leading-display)] text-foreground">
          What you eat, honestly labelled
        </h1>
        <p className="mt-2.5 max-w-[58ch] text-[length:var(--text-body)] leading-[var(--leading-body)] text-muted-foreground">
          Every value carries its source. USDA reference data, your own packet labels, or a
          clearly marked estimate. Nothing is presented as more certain than it is.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="nut-btn nut-btn-gold"
            onClick={() => setSheet({ open: true, meal: null, editing: null })}
          >
            <Plus className="size-4" aria-hidden /> Add food
          </button>
          <button
            type="button"
            className="nut-btn nut-btn-ghost"
            onClick={() => {
              /* M-214: photo-led logging (this capture flow) is
                 Premium Plus; food-photo analysis in the Coach
                 stays Premium. A KNOWN entitlement below Plus
                 meets the paywall instead of the camera; an unread
                 one never blocks (house rule), and the analysis
                 itself still runs through the function's own gate.
                 UI gate — the function cannot tell a capture photo
                 from a Coach photo today (same contract), recorded
                 in M-214. */
              const entitlement = peekEntitlement();
              if (
                entitlement?.kind === "ready" &&
                !canUse(entitlement.entitlement.tier, "photo_led_logging")
              ) {
                requestPaywall("premium_plus");
                return;
              }
              setCaptureOpen(true);
            }}
          >
            <Camera className="size-4" aria-hidden /> Photo estimate
          </button>
        </div>
      </header>

      <div className="mt-6">
        <DateNav
          day={day}
          today={nutrition.today}
          onSelect={setDay}
          targets={targets}
          kcalOfDay={(d) => {
            const log = nutrition.dayLog(d);
            return log.entries.length > 0 ? log.totals.kcal : null;
          }}
        />
        {!isToday ? (
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              className="nut-backlink"
              onClick={() => setDay(nutrition.today)}
            >
              Today
            </button>
          </div>
        ) : null}
      </div>

      {/* Sub-navigation (Plan B, senior diagnosis slice 5): the today
          view is a long stack of named sections — plan, grocery, modes,
          programmes, dishes. The items are plain anchors to the section
          ids below, named as the sections name themselves; the entries
          follow the sections' own render conditions exactly, so an item
          never points at a section that is not on the page. Dishes stay
          a section here rather than a route of their own: the library
          is day-coupled — a dish logged from it lands on the day being
          viewed, which is this page's state. */}
      {isToday ? (
        <NutritionSubNav
          active={selectedAnchor}
          showGrocery={!freshAccount}
          onSelect={setChosenView}
        />
      ) : null}

      {freshAccount ? (
        <section
          id="nut-today"
          data-nut-view="today"
          className="nut-card nut-rise mt-4"
          aria-label="Nothing logged yet"
        >
          <EmptyState
            title="Nothing logged yet"
            description="When you log a food, this page fills in, your totals, your week and the patterns behind them, every value labelled with its source."
            action={
              /* M-310: secondary, not the gold default — the page
                 header's "Add food" is this state's ONE primary
                 action (the D v2 spec carries one primary per
                 hero); the two buttons open the same sheet. */
              <Button
                type="button"
                variant="secondary"
                onClick={() => setSheet({ open: true, meal: null, editing: null })}
              >
                <Plus className="size-4" aria-hidden /> Log your first food
              </Button>
            }
          />
        </section>
      ) : (
        <div id="nut-today" data-nut-view="today">
          <FeelIn className="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
            {/* M-310: the Day totals hero and the empty-day row ride
                INSIDE this grid as first-column items (the week and
                fine measures span the second column), so the desktop
                top composes two-column like the plan and dishes
                grids below it — the D v2 desktop composition the
                owner's ≥1024px decision set. On phone the same grid
                stacks in DOM order: hero, log, week, measures —
                exactly the order this view has always read in. */}
            <NutritionHero
              day={day}
              today={nutrition.today}
              log={dayLog}
              targetState={nutrition.targetState}
              comparison={comparison}
              bmr={body.targets?.bmr ?? null}
              tdee={body.targets?.tdee ?? null}
            />

            {dayLog.entries.length === 0 ? (
              /* An empty DAY is one compact row, not a full card (M-125,
                 the empty-state rules): the hero above already carries
                 the day, so this row only says nothing is in it yet and
                 offers the log action. The fresh-account state above
                 keeps the full EmptyState — there the empty state IS
                 the page's main content. */
              <div className="empty-row nut-rise lg:col-start-1" role="status">
                <p className="empty-row-text">
                  <strong>Nothing logged yet</strong>, when you log a food, it appears here with
                  its source attached, and your totals above start to move.
                </p>
                <button
                  type="button"
                  className="nut-btn nut-btn-ghost nut-btn-sm empty-row-action"
                  onClick={() => setSheet({ open: true, meal: null, editing: null })}
                >
                  <Plus className="size-3.5" aria-hidden /> Log your first food
                </button>
              </div>
            ) : null}

            {/* M-293 (the owner's graded de-box steer): the day's log
                is a BARE-INK section — a kicker and a hairline over
                the timeline, no card chrome. The timeline itself is
                untouched (its open rows and borderless add buttons
                are contract-pinned elsewhere). */}
            <div className="lg:col-start-1">
              <span className="rc-wkicker">{recipeCardsCopy.logKicker}</span>
              <div className="rc-bare">
                <NutritionTimeline
                  entries={dayLog.entries}
                  onAdd={(meal) => setSheet({ open: true, meal, editing: null })}
                  onEdit={(entry) => setSheet({ open: true, meal: null, editing: entry })}
                  onRemove={remove}
                />
              </div>
            </div>
            <div className="space-y-8 lg:col-start-2 lg:row-span-3 lg:row-start-1">
              <WeekPanel week={week} targets={targets} reportDay={day} today={nutrition.today} />
              {/* M-293: Fine Measures, bare-ink and collapsed by
                  default — the summary line and the toggle are the
                  surface; the spectrum lives inside the fold (its
                  own card and contracts unchanged), which opens on
                  the animated grid-rows track since M-323. */}
              <div>
                <span className="rc-wkicker">{recipeCardsCopy.measuresKicker}</span>
                <div className="rc-bare rc-measures">
                  <p className="rc-measures__line">{measuresLine}</p>
                  <button
                    type="button"
                    className="rc-expand"
                    aria-expanded={measuresOpen}
                    onClick={() => setMeasuresOpen((v) => !v)}
                  >
                    {measuresOpen ? "Collapse" : "Expand"}
                    <ChevronDown
                      className={`size-4 rc-expand__chev${measuresOpen ? " is-open" : ""}`}
                      aria-hidden
                    />
                  </button>
                  {/* M-323 (hack 5): the body stays mounted and its
                      height animates on the grid-rows track in
                      nutrition.css, instead of popping in on mount;
                      aria-hidden + the clip's visibility keep the
                      folded spectrum out of the tab order. */}
                  <div
                    className={`rc-measures__body${measuresOpen ? " is-open" : ""}`}
                    aria-hidden={!measuresOpen}
                  >
                    <div className="rc-measures__clip">
                      <Spectrum rows={spectrum} sex={nutrition.spectrumSex} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FeelIn>
        </div>
      )}

      {isToday && yesterdayCount > 0 ? (
        <div className="mt-4 flex justify-end" data-nut-view="today">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => nutrition.copyDayInto(yesterday, nutrition.today)}
          >
            Copy yesterday's meals
          </Button>
        </div>
      ) : null}

      {/* Today's plan — a plan is built for a day, so it belongs to the
          today view; other days are the record, not the plan. */}
      {isToday ? (
        <div data-nut-view="plan">
          <FeelIn id="nut-plan" className="nut-jump" delay={60}>
            <NutritionPlanSection />
          </FeelIn>
        </div>
      ) : null}

      {/* The grocery list + pantry (System 5) — derived from the same
          stored plan the section above renders, so it belongs to the
          today view beside it. With no plan and no logs it has nothing
          to derive, so the merged empty state covers it too. Brief v7
          N5 (§7.1): the plan's shopping list precedes the Twin — the
          day reads plan → balance → adjustments → shopping → Twin. */}
      {isToday && !freshAccount ? (
        <div data-nut-view="grocery">
          <FeelIn id="nut-grocery" className="nut-jump" delay={120}>
            <GrocerySection />
          </FeelIn>
        </div>
      ) : null}
      {/* The metabolic twin — a standing model of the person, computed
          from the record as of today; it belongs to every day's view
          because it describes the person, not the day being viewed.
          In the merged empty state it steps aside: every one of its
          fields would only read "insufficient". */}
      {!freshAccount ? (
        <div data-nut-view="plan">
          <FeelIn delay={180}>
            <MetabolicTwinSection />
          </FeelIn>
        </div>
      ) : null}
      {/* Condition modes (System 14) — the person's own guardrails on
          the plan above; they belong with the plan, on the today view. */}
      {isToday ? (
        <div data-nut-view="modes">
          <FeelIn id="nut-modes" className="nut-jump" delay={240}>
            <ModesSection />
          </FeelIn>
        </div>
      ) : null}
      {/* Programmes — a multi-week arc over the plan, the log and
          the weigh-ins; like the plan, it belongs to the today
          view, other days are the record. */}
      {isToday ? (
        <div data-nut-view="programmes">
          <FeelIn id="nut-programmes" className="nut-jump" delay={300}>
            <ProgrammesSection />
          </FeelIn>
        </div>
      ) : null}

      {/* The dish library (D4) — browsing and logging a recipe belong
          to every day's view; a dish logged from here lands on the day
          being viewed. */}
      <div data-nut-view="dishes">
        <FeelIn id="nut-dishes" className="nut-jump" delay={300}>
          <DishesSection day={day} />
        </FeelIn>
        {/* M-293: the Larder Index — the database card of the Recipe
            Cards stack, under the shelf it indexes. */}
        <FeelIn className="mt-4" delay={300}>
          <FoodIndexSection />
        </FeelIn>
      </div>

      {/* The pattern lab reads the log, so on a fresh account it is
          one more empty block — the merged state above covers it. */}
      {!freshAccount ? (
        <div data-nut-view="plan">
          <FeelIn delay={300}>
            <PatternLab patterns={patterns} />
          </FeelIn>
        </div>
      ) : null}

      {/* Photo credits — the reference foods' photographs are real
          photographs from Wikimedia Commons; their authors and licences
          are credited in full, one tap away (P3-R). */}
      <footer className="mt-8 border-t border-border-subtle pt-4" data-nut-view="dishes">
        <Button type="button" variant="ghost" size="sm" onClick={() => setCreditsOpen(true)}>
          Photo credits
        </Button>
        <p className="nut-note">
          Food photographs are real photographs from Wikimedia Commons, used under free
          licences, each one credited to its photographer.
        </p>
      </footer>

      <PhotoCreditsSheet open={creditsOpen} onClose={() => setCreditsOpen(false)} />

      <AddFoodSheet
        open={sheet.open}
        onClose={() => setSheet((s) => ({ ...s, open: false }))}
        day={day}
        editing={sheet.editing}
        initialMeal={sheet.meal}
      />

      <FoodCaptureSheet open={captureOpen} onClose={() => setCaptureOpen(false)} day={day} />

      {undoable ? (
        <div
          key={undoable.id}
          className="nut-undo"
          role="status"
          aria-live="polite"
          data-testid="nutrition-undo"
          style={{ ["--nut-undo-ms" as string]: `${UNDO_WINDOW_MS}ms` }}
        >
          <span className="min-w-0 truncate">{undoable.message}</span>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            onClick={undo}
          >
            <Undo2 className="size-3.5" aria-hidden /> Undo
          </button>
          <button
            type="button"
            className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Dismiss"
            onClick={() => setUndoable(null)}
          >
            <X className="size-3.5" aria-hidden />
          </button>
          <span className="nut-undo__bar" aria-hidden />
        </div>
      ) : null}
    </div>
  );
}
