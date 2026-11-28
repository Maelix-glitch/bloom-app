import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * M-266 — the Membership sheet fix (owner screenshots, 2026-11-28,
 * desktop and phone: "the payments looks bad in desktop as well and
 * in the phone this popup is too much laggy").
 *
 * Three defects, one slice:
 *   1. Design A's scene layer — four 260–340px radial gradients,
 *      each under a 70px blur, fixed inside the panel. The gold
 *      top-left glow was the bright washed patch in the owner's
 *      desktop shot; the set of them was the sheet's scroll lag on
 *      the phone; and their light, seen through the plan rows, was
 *      what made an opaque panel READ as translucent.
 *   2. The panel itself was already the family's opaque slab —
 *      `.bsheet-panel.bill-a-panel` bottoms out on var(--background),
 *      solid ink (sheet.guard censuses it). This guard re-pins that
 *      winning rule here so the paywall's own fix file owns it too:
 *      no transparent blend may enter its background declaration.
 *   3. The invitation's sub paragraph sat under the headline, its
 *      three lines pushing the plan rows below the phone's fold.
 *      The rows now come before it in the sheet's source (and so in
 *      the render): plans first, reassurance after. The closing
 *      lines stay in the foot zone, verbatim — their position is
 *      M-202's pin in sheet.guard, not this slice's to move.
 *
 * The lag half of the fix is pinned too: the plan rows carried the
 * preview's 6px backdrop blur, a per-scroll-frame repaint inside a
 * scrolling region, blurring a scene that no longer exists.
 */

const SRC = join(process.cwd(), "src");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");
const stripComments = (text: string) => text.replace(/\/\*[\s\S]*?\*\//g, " ");

/** The declaration block of one exact selector, comments stripped. */
function block(css: string, selector: string): string {
  const clean = stripComments(css);
  const at = clean.indexOf(selector);
  expect(at, `${selector} not found`).toBeGreaterThanOrEqual(0);
  const open = clean.indexOf("{", at);
  const close = clean.indexOf("}", open);
  return clean.slice(open + 1, close);
}

/** Every non-test source file under src/ — the glow census. (Test
 *  files are excluded: the pins that name the retired class live
 *  there, this one included.) */
function sourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...sourceFiles(path));
    else if (/\.(ts|tsx|css)$/.test(entry.name) && !entry.name.includes(".test.")) out.push(path);
  }
  return out;
}

const billingCss = read("styles/billing.css");
const sheetTsx = read("components/billing/PaywallSheet.tsx");

describe("M-266 — the Membership sheet fix", () => {
  it("the glow layer is gone from every source file in src", () => {
    const offenders = sourceFiles(SRC).filter((file) =>
      readFileSync(file, "utf8").includes("bill-a-glow"),
    );
    expect(offenders, `the retired glow class survives in: ${offenders.join(", ")}`).toEqual([]);
    expect(sheetTsx).not.toContain("bill-a-glows");
  });

  it("the paywall panel's background is a solid token — no transparent blend", () => {
    const panel = block(billingCss, ".bsheet-panel.bill-a-panel {");
    expect(panel).toMatch(/background:\s*var\(--background\)/);
    expect(panel).not.toContain("transparent");
    expect(panel).not.toContain("rgba(");
    expect(panel).not.toContain("color-mix");
  });

  it("the plan rows carry no backdrop filter (the per-frame repaint)", () => {
    const row = block(billingCss, ".bill-a-row {");
    expect(row).not.toContain("backdrop-filter");
  });

  it("the plans come before the reassurance paragraph in the sheet", () => {
    const rowsAt = sheetTsx.indexOf('className="bill-a-rows"');
    const subAt = sheetTsx.indexOf('className="bill-a-sub"');
    expect(rowsAt, "the plan rows must render").toBeGreaterThanOrEqual(0);
    expect(subAt, "the invitation's sub must still be said").toBeGreaterThanOrEqual(0);
    expect(rowsAt).toBeLessThan(subAt);
    /* The sub's words are the preview's, verbatim — only its seat moved. */
    expect(sheetTsx).toContain("upgrading only opens more of the garden");
  });
});
