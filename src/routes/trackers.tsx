import { createFileRoute } from "@tanstack/react-router";

import trackersCss from "../styles/trackers.css?url";
import { HealthTools } from "@/components/health/HealthTools";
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
        {/* Advanced tools live on the page, not behind a hidden menu: BMI,
            energy, protein, hydration and a goal timeline. */}
        <div className="page pb-[var(--space-12)]">
          <HealthTools />
        </div>
      </main>
    </div>
  );
}
