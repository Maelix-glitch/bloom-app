import { createFileRoute, useSearch } from "@tanstack/react-router";

import cycleIntelligenceCss from "../styles/cycle.css?url";
import { DoctorSummaryPage } from "@/components/ci/DoctorSummaryPage";
import { isDoctorPart, type DoctorPart } from "@/lib/cycle/doctorSummary";

/** The printable twelve-month cycle summary for a doctor's appointment —
 *  a real route, like the Nutrition report, so Print/PDF gets a clean page.
 *
 *  With no search params it is the plain print view it has always been.
 *  The Cycle settings sheet links here with the parts she ticked, her
 *  title and name, and style=colour for the designed Vitalis
 *  International report (M-316). The params are read through the router's
 *  loose search hook: this route stays out of the M-227 censuses, which
 *  keep the strict search contract in its known route files only. */
export const Route = createFileRoute("/cycle-report")({
  head: () => ({
    meta: [{ title: "Bloom - Cycle summary for your doctor" }],
    links: [{ rel: "stylesheet", href: cycleIntelligenceCss }],
  }),
  component: DoctorReportRoute,
});

function DoctorReportRoute() {
  const search = useSearch({ strict: false }) as Record<string, unknown>;
  const partsRaw = typeof search["parts"] === "string" ? search["parts"] : "";
  const parts = partsRaw.split(",").filter(isDoctorPart) as DoctorPart[];
  return (
    <DoctorSummaryPage
      style={search["style"] === "colour" ? "colour" : "plain"}
      {...(parts.length > 0 ? { parts } : {})}
      title={search["title"] === "Ms" ? "Ms" : "Mrs"}
      name={typeof search["name"] === "string" ? search["name"].slice(0, 80) : ""}
    />
  );
}
