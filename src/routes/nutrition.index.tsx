import { createFileRoute } from "@tanstack/react-router";

import { NutritionLocked } from "@/components/nutrition/NutritionLocked";
import { NutritionPage } from "@/components/nutrition/NutritionPage";
import { NutritionTestingNotice } from "@/components/nutrition/NutritionTestingNotice";
import { useAssessment } from "@/hooks/useAssessment";
import { useRailIdentity } from "@/hooks/useRailIdentity";
import { memberBadgesOf } from "@/lib/profile/badges";

export const Route = createFileRoute("/nutrition/")({
  component: NutritionIndexRoute,
});

/**
 * The Nutrition tab carries two gates, in this order, both living
 * HERE at the route — not inside NutritionPage, which other surfaces
 * and tests render directly.
 *
 * First, the tester gate (M-269, owner directive 2026-11-29): while
 * the rebuilt engine is in closing testing, the tab opens only for a
 * granted tester or founder badge (the M-209 member badges, read
 * through the rail identity's badge facts — the one derivation in
 * lib/profile/badges). Everyone else gets the testing notice. While
 * the identity is still being read, neither the page nor the notice
 * renders: the badge must be proven before the page shows, and the
 * notice must be proven before it shows. This gate decides what the
 * tab renders; it is not a data boundary.
 *
 * Then the Assessment gate (M-251, owner directive): the tab opens
 * only after the Assessment is completed. Any completed assessment
 * opens the page, including assessments stored before the country
 * question existed; an assessment merely started (or never begun)
 * gets the locked invitation.
 */
function NutritionIndexRoute() {
  const identity = useRailIdentity();
  const assessment = useAssessment();
  if (identity.status === "checking") return <div className="nut-wrap nut-page" />;
  const granted = memberBadgesOf(identity.badges).some(
    (badge) => badge.kind === "tester" || badge.kind === "founder",
  );
  if (!granted) return <NutritionTestingNotice />;
  if (assessment.state.status !== "complete") return <NutritionLocked />;
  return <NutritionPage />;
}
