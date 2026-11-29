// @vitest-environment jsdom
/**
 * M-251: the Nutrition tab opens only after the Assessment is
 * completed (owner directive 2026-11-26). The gate lives in the
 * route (src/routes/nutrition.index.tsx); this test drives the REAL
 * route component against the real prefs document:
 *  · no assessment at all        -> the locked invitation;
 *  · an assessment only started  -> the locked invitation;
 *  · a completed assessment      -> the Nutrition page itself,
 *    including a completed assessment stored before the country
 *    question existed (no country key — the common case for every
 *    existing user).
 * The locked state is the house invitation: one headline, one line,
 * one gold action into the Assessment on the Profile page.
 *
 * M-269 (owner directive 2026-11-29): in front of that gate stands
 * the tester gate — while the rebuilt engine is in closing testing,
 * only a granted tester or founder badge (M-209, read here through
 * the rail identity, the route's badge source) opens the tab at
 * all; everyone else gets the testing notice. The M-251 cases below
 * therefore run as a granted tester, and the M-269 block varies the
 * badges: tester -> page, founder -> page, no badge -> the notice
 * and NOT the page, whatever the Assessment says.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (opts: unknown) => opts,
  Link: ({
    to,
    hash,
    children,
    ...rest
  }: {
    to: string;
    hash?: string;
    children: React.ReactNode;
  }) => (
    <a href={hash ? `${to}#${hash}` : to} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("@/hooks/useSession", () => ({
  useSession: () => ({ userId: "user-1", ready: true }),
}));

/* The route reads its badge facts through the rail identity (the
   M-209 facts the rail already loads). Only the hook is replaced —
   the rest of the module (the profile-changed event, the cache
   reset other surfaces use) stays the real one. */
const rail = vi.hoisted(() => ({
  identity: null as RailIdentity | null,
}));

vi.mock("@/hooks/useRailIdentity", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/hooks/useRailIdentity")>();
  return { ...actual, useRailIdentity: () => rail.identity as RailIdentity };
});

import type { RailIdentity } from "@/hooks/useRailIdentity";
import { UNPROVEN_FACTS } from "@/lib/profile/verificationService";
import { setPref } from "@/lib/prefs";
import { resetPrefCache } from "@/lib/prefsStore";
import {
  ASSESSMENT_KEY,
  EMPTY_ANSWERS,
  type AssessmentState,
} from "@/lib/assessment/state";
import { Route } from "@/routes/nutrition.index";

const Gate = (Route as unknown as { component: React.ComponentType }).component;

afterEach(cleanup);

beforeEach(() => {
  window.matchMedia =
    window.matchMedia ??
    ((query: string) =>
      ({
        matches: false,
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        onchange: null,
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList);
  window.localStorage.clear();
  resetPrefCache();
  /* The standing identity is a granted tester, so the M-251 cases
     below exercise the Assessment gate exactly as they always have;
     the M-269 block re-seats the badges per case. */
  setIdentity(["tester"]);
});

/** Seat the rail identity as a signed-in member holding exactly the
 *  given member_badges kinds (and, when asked, a trainer row). */
function setIdentity(memberBadgeKinds: string[], hasTrainerRow = false): void {
  rail.identity = {
    status: "signed-in",
    displayName: null,
    avatarPath: null,
    accent: "amber",
    bio: null,
    username: null,
    emailConfirmed: true,
    verification: UNPROVEN_FACTS,
    badges: { hasTrainerRow, memberBadgeKinds },
  };
}

function seedState(status: AssessmentState["status"], answers = EMPTY_ANSWERS): void {
  const state: AssessmentState = {
    version: 1,
    status,
    step: "summary",
    answers,
    consents: [],
    startedAt: "2026-11-10T03:00:00.000Z",
    completedAt: status === "complete" ? "2026-11-10T03:05:00.000Z" : null,
    updatedAt: "2026-11-10T03:05:00.000Z",
  };
  setPref(ASSESSMENT_KEY, state);
}

describe("the Nutrition gate (M-251)", () => {
  it("no assessment: the locked invitation, with the one gold door into the Assessment", () => {
    render(<Gate />);
    expect(screen.getByText("Nutrition opens after your Assessment")).toBeTruthy();
    const door = screen.getByRole("link", { name: "Start your Assessment" });
    expect(door.getAttribute("href")).toBe("/profile#pf-assessment");
    expect(screen.queryByText(/What you eat/)).toBeNull();
  });

  it("an assessment only started: still locked", () => {
    seedState("in_progress");
    render(<Gate />);
    expect(screen.getByText("Nutrition opens after your Assessment")).toBeTruthy();
    expect(screen.queryByText(/What you eat/)).toBeNull();
  });

  it("a completed assessment opens the page — including one stored before the country question existed", () => {
    /* EMPTY_ANSWERS carries country: null exactly as a pre-M-251
       stored assessment parses: completed is completed, and the
       absence of a country answer must not re-lock the tab. */
    seedState("complete");
    render(<Gate />);
    expect(screen.queryByText("Nutrition opens after your Assessment")).toBeNull();
    expect(screen.getByText(/What you eat/)).toBeTruthy();
  });
});

describe("the Nutrition tester gate (M-269)", () => {
  it("a granted tester with a completed assessment gets the page, not the notice", () => {
    setIdentity(["tester"]);
    seedState("complete");
    render(<Gate />);
    expect(screen.getByText(/What you eat/)).toBeTruthy();
    expect(screen.queryByText("Nutrition is in final testing")).toBeNull();
  });

  it("the founder badge opens the tab the same way", () => {
    setIdentity(["founder"]);
    seedState("complete");
    render(<Gate />);
    expect(screen.getByText(/What you eat/)).toBeTruthy();
    expect(screen.queryByText("Nutrition is in final testing")).toBeNull();
  });

  it("no badge: the testing notice — and neither the page nor the Assessment invitation", () => {
    setIdentity([]);
    seedState("complete");
    render(<Gate />);
    expect(screen.getByText("Nutrition is in final testing")).toBeTruthy();
    expect(
      screen.getByText(/closing out testing on the rebuilt nutrition engine/),
    ).toBeTruthy();
    expect(screen.queryByText(/What you eat/)).toBeNull();
    expect(screen.queryByText("Nutrition opens after your Assessment")).toBeNull();
  });

  it("no badge and no assessment: still the notice — the tester gate stands first", () => {
    setIdentity([]);
    render(<Gate />);
    expect(screen.getByText("Nutrition is in final testing")).toBeTruthy();
    expect(screen.queryByText("Nutrition opens after your Assessment")).toBeNull();
    expect(screen.queryByText(/What you eat/)).toBeNull();
  });

  it("a trainer badge alone does not open the tab — tester and founder are the grants", () => {
    setIdentity([], true);
    seedState("complete");
    render(<Gate />);
    expect(screen.getByText("Nutrition is in final testing")).toBeTruthy();
    expect(screen.queryByText(/What you eat/)).toBeNull();
  });

  it("a granted tester without a completed assessment still meets the Assessment lock", () => {
    setIdentity(["tester"]);
    render(<Gate />);
    expect(screen.getByText("Nutrition opens after your Assessment")).toBeTruthy();
    expect(screen.queryByText("Nutrition is in final testing")).toBeNull();
  });
});
