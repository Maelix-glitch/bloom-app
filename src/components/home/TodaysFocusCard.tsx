import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import type { TodaysFocus } from "@/lib/home/todaysFocus";
import { todaysFocusCopy } from "@/lib/reasons";

/**
 * Today's focus (M-299): the Overview hero's ONE next meaningful
 * action, replacing the frosted chip row (M-117's cluster — mood,
 * metrics, BMI, report, voice). The action is chosen by the pure
 * selector in lib/home/todaysFocus.ts from the person's real
 * state; this card only words and renders it.
 *
 * The card itself is SOLID — a panel on the hero scene's art, not
 * a pane of it (the glass law: panels stay solid; glass lives on
 * the floating/control layer). One card, one title, one line, at
 * most one action. The all-done state carries no button: there is
 * no honest action left, so none is offered.
 *
 * Plan actions navigate to Nutrition, where plan creation and
 * meal logging live with their full context; the mood action
 * opens the page's own mood composer.
 */
export function TodaysFocusCard({
  focus,
  onLogMood,
}: {
  focus: TodaysFocus;
  onLogMood: () => void;
}) {
  const copy =
    focus.kind === "create-plan"
      ? todaysFocusCopy.createPlan
      : focus.kind === "next-meal"
        ? todaysFocusCopy.nextMeal(focus.label, focus.name)
        : focus.kind === "log-mood"
          ? todaysFocusCopy.logMood
          : todaysFocusCopy.allDone;

  return (
    <section
      aria-label={todaysFocusCopy.kicker}
      className="mt-5 rounded-[var(--radius-card)] border border-border bg-surface-2 p-[var(--space-5)]"
    >
      <p className="type-label text-muted-foreground">{todaysFocusCopy.kicker}</p>
      <h2 className="mt-2 font-display text-[length:var(--text-title)] leading-[var(--leading-section)] text-foreground">
        {copy.title}
      </h2>
      <p className="mt-1 text-[length:var(--text-body)] leading-[var(--leading-body)] text-muted-foreground">
        {copy.line}
      </p>
      {focus.kind === "create-plan" || focus.kind === "next-meal" ? (
        <Button asChild className="mt-4">
          <Link to="/nutrition">{copy.action}</Link>
        </Button>
      ) : focus.kind === "log-mood" ? (
        <Button className="mt-4" onClick={onLogMood}>
          {copy.action}
        </Button>
      ) : null}
    </section>
  );
}
