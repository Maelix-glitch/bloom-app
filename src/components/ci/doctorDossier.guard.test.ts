import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * M-330 — the doctor report as a two-page institute dossier.
 *
 * The owner made his own reference document the spec ("like these
 * but only 2 pages", 2026-12-05) and added two rulings on top:
 * the artefact register (archive copy, record sealed, a REAL
 * integrity check computed from the record) and NO signature
 * anywhere — a system-generated record needs none. These pins keep
 * the structure, the honesty lines and the no-fabrication states
 * from drifting:
 *
 *   - exactly two dossier sheets in the document, each with the
 *     confidentiality footer and its page number;
 *   - print CSS holds the two A4 sheets (@page + fixed sheet
 *     height + page break discipline);
 *   - the declaration carries the unsoftened honesty phrases;
 *   - the prediction section renders only when the record holds
 *     comparisons — never fabricated;
 *   - no domain Bloom never collects appears (no medication, no
 *     contraception rows);
 *   - the system-issued line is present and no signature block,
 *     image or space exists anywhere in the report.
 */

const SRC = join(process.cwd(), "src");
const page = readFileSync(join(SRC, "components/ci/DoctorSummaryPage.tsx"), "utf8");
const css = readFileSync(join(SRC, "styles/cycle.css"), "utf8");
const lib = readFileSync(join(SRC, "lib/cycle/doctorSummary.ts"), "utf8");

describe("M-330 — the two-page dossier", () => {
  it("the document is exactly two sheets, footered 01 / 02 and 02 / 02", () => {
    expect(page).toContain('data-testid="dossier-page-1"');
    expect(page).toContain('data-testid="dossier-page-2"');
    expect(page).not.toContain('data-testid="dossier-page-3"');
    const footers = page.match(/Confidential \| Patient-reported information \| Non-diagnostic/g);
    expect(footers).toHaveLength(2);
    expect(page).toContain("Executive brief | 01 / 02");
    expect(page).toContain("Context and methodology | 02 / 02");
  });

  it("print CSS paginates exactly two A4 sheets", () => {
    expect(css).toContain("@page");
    expect(css).toContain("size: A4");
    expect(css).toContain("height: 296.5mm");
    expect(css).toContain("page-break-after: always");
    expect(css).toContain("page-break-after: auto");
  });

  it("the masthead carries the institute records series and the formal name", () => {
    expect(page).toContain("Bloom Vitalis | Institute Records Series");
    expect(page).toContain(
      "Bloom Vitalis International Institute for Advanced Research in Nutrition, Exercise",
    );
    expect(page).toContain("Human Performance Sciences");
    expect(page).toContain("Menstrual Health &amp; Cycle History Report");
  });

  it("the declaration keeps the honesty phrases unsoftened", () => {
    expect(page).toContain("not a clinical verification");
    expect(page).toContain("not a diagnosis");
    expect(page).toContain("no doctor or dietitian has verified the contents");
    expect(page).toContain("unaltered");
    expect(page).not.toMatch(/verified by (a|our) (doctor|dietitian)/i);
    expect(page).not.toMatch(/clinically verified/i);
  });

  it("the status strip never claims clinician verification", () => {
    expect(page).toContain("no clinician verification");
    expect(page).toContain("patient-reported record");
  });

  it("Section 04 exists only when the record holds comparisons", () => {
    expect(page).toContain("extras.landings.length > 0");
    expect(page).toContain("showPredictions");
    expect(lib).toContain("landings");
  });

  it("no domain Bloom never collects appears in the report", () => {
    expect(page).not.toMatch(/medication/i);
    expect(page).not.toMatch(/contracept/i);
    expect(page).not.toMatch(/pregnancy test/i);
  });

  it("honest empty states are written, never padded", () => {
    expect(page).toContain("Not available");
    expect(page).toContain("Not recorded");
    expect(page).toContain("No symptom entries were recorded in this period.");
    expect(page).toContain("No notes were recorded in this period.");
  });

  it("the artefact furniture is real: archive copy, sealed record, computed integrity", () => {
    expect(page).toContain("Archive copy");
    expect(page).toContain("Record sealed");
    expect(page).toContain("doctorRecordChecksum");
    expect(page).toContain("Record integrity");
    expect(page).toContain("Integrity check");
    /* The checksum is computed from the record contents in the lib,
       never a decorative constant in the page. */
    expect(lib).toContain("export function doctorRecordChecksum");
    expect(lib).toContain("0x811c9dc5");
  });

  it("NO signature anywhere (owner decision, 2026-12-05)", () => {
    expect(page).toContain(
      "System-generated record, issued electronically from the account record. No signature required.",
    );
    expect(page).not.toMatch(/signed by/i);
    expect(page).not.toMatch(/signature (block|image|asset|space|line)/i);
    expect(page).not.toMatch(/founder/i);
    expect(page).not.toMatch(/sign here/i);
  });

  it("the report ID keeps the BVII-MH generation", () => {
    expect(lib).toContain("BVII-MH-");
    expect(page).toContain("doctorReportId");
  });

  it("the M-319 cartridge print preparation survives the rebuild", () => {
    expect(page).toContain("DotsCartridge");
    expect(page).toContain("Print now");
  });

  it("the graphics are instruments drawn from the record", () => {
    expect(page).toContain("IntervalChart");
    expect(page).toContain("YearStrip");
    expect(page).toContain("drawn to scale");
  });
});
