// @vitest-environment jsdom
/**
 * The pre-publish checklist guard (M-322, owner's order 2026-12-05 —
 * "check these as well", from a reel: 11 things to check in your
 * website before publishing). The audit's full verdict table lives
 * in docs/MISTAKES.md at M-322; this guard pins the parts that are
 * code:
 *
 *   · the legal pages are linked from the sign-in gate (Privacy,
 *     Terms, Refunds, Contact) — discoverable before an account
 *     exists, not buried after sign-up;
 *   · Privacy states what the code actually does about cookies:
 *     Bloom sets none (there is no document.cookie write anywhere
 *     in src) and uses device local storage instead;
 *   · Privacy names the third parties the code really sends data
 *     to: Supabase and Cloudflare (hosting), Razorpay (payments —
 *     the only live processor; Stripe is an unbuilt adapter seam in
 *     the billing function, not a live service), the AI providers
 *     wired in the coach function (Anthropic, OpenAI, Google, Groq,
 *     FreeModel), ElevenLabs (voice) and Giphy (Stories search);
 *   · Privacy's "What Bloom holds" includes the Coach and Vitalis
 *     conversations (stored server-side as coach messages);
 *   · no source file writes a cookie — the Privacy claim stays
 *     true by construction.
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");

const PRIVACY = read("routes/privacy.tsx");
const GATE = read("components/auth/AccessGate.tsx");

function* walk(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (/\.(ts|tsx)$/.test(name)) yield p;
  }
}

describe("M-322 pre-publish — legal coverage pins", () => {
  it("the legal pages are linked from the sign-in gate", () => {
    for (const to of ['to="/privacy"', 'to="/terms"', 'to="/refund"', 'to="/contact"']) {
      expect(GATE).toContain(to);
    }
  });

  it("Privacy states the cookie truth: none set, local storage instead", () => {
    expect(PRIVACY).toContain("Cookies and device storage");
    expect(PRIVACY).toContain("Bloom sets no cookies of its own");
    expect(PRIVACY).toContain("local storage");
  });

  it("Privacy names the processors the code actually uses", () => {
    for (const name of [
      "Supabase",
      "Cloudflare",
      "Razorpay",
      "Anthropic",
      "OpenAI",
      "Google",
      "Groq",
      "FreeModel",
      "ElevenLabs",
      "Giphy",
    ]) {
      expect(PRIVACY).toContain(name);
    }
  });

  it("Privacy lists the AI conversations among what Bloom holds", () => {
    expect(PRIVACY).toContain("conversations with Coach and Vitalis");
  });

  it("no app source writes a cookie — the claim holds by construction", () => {
    const offenders: string[] = [];
    for (const file of walk(SRC)) {
      if (/guard\.test\.|test\.tsx?$/.test(file)) continue;
      if (readFileSync(file, "utf8").includes("document.cookie")) {
        offenders.push(file);
      }
    }
    expect(offenders).toEqual([]);
  });
});
