import { createFileRoute } from "@tanstack/react-router";

import trackersCss from "../styles/trackers.css?url";
import { TrackersPage } from "@/components/tk/TrackersPage";
import { useCycleTheme } from "@/hooks/usePeriodLog";

export const Route = createFileRoute("/trackers")({
  head: () => ({
    meta: [
      { title: "Bloom - Trackers" },
      {
        name: "description",
        content:
          "Sleep, water, study, movement, energy and screen time, one day at a time, drawn as a map: a Bloom flower of today's targets, six territories, and a route through the last fortnight, all computed only from what you log.",
      },
    ],
    links: [{ rel: "stylesheet", href: trackersCss }],
  }),
  component: TrackersRoute,
});

function TrackersRoute() {
  const [theme] = useCycleTheme();
  return (
    <div className="app-shell min-h-screen bg-background text-foreground">
      <main className="min-w-0">
        <div id="trackers">
          <TrackersPage theme={theme} />
        </div>
        {/* M-298 (owner order 2026-12-03): the Body & daily targets
            section (HealthTools — BMI, targets, weigh-ins) no longer
            mounts here. The component and its lib stay in the tree;
            the Assessment-led single profile owns the numbers and
            Nutrition reads them from there, so nothing about the
            targets changes with the section gone. */}
      </main>
    </div>
  );
}
