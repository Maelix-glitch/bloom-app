/**
 * NutritionTestingNotice — the Nutrition tab during its closing
 * testing period (M-269, owner directive 2026-11-29: "the nutrition
 * tab is under closing testing — only granted testers have access
 * to the tab").
 *
 * The tab itself stays in the nav; this notice is what the page
 * renders for anyone who does not hold a granted tester or founder
 * badge (the M-209 member badges). It is the house EmptyState shape
 * the Assessment lock beside it uses — one headline, one line, and
 * deliberately no action: there is nothing to tap, no date to wait
 * for and nothing to sign up to.
 *
 * This is a rendering gate for a testing period, honestly stated:
 * it decides what the tab shows, and nothing more. It is not a data
 * boundary — no data, RLS or auth behaviour changes with it.
 */

import { EmptyState } from "@/components/ui/empty-state";

export function NutritionTestingNotice() {
  return (
    <div className="nut-wrap nut-page">
      <EmptyState
        title="Nutrition is in final testing"
        description="We're closing out testing on the rebuilt nutrition engine. Access is limited to granted testers for now. It opens to everyone when testing closes."
      />
    </div>
  );
}
