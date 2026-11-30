/**
 * The story read/reshare column tiers (M-278, F-28).
 *
 * createStory has always written through THREE tiers — full (with
 * `slides`), canvas (everything but `slides`), legacy (base columns) —
 * because "the backend is behind" is not one state: a backend missing
 * only the slides migration must not lose a story's elements, filter
 * and canvas. listMyStories and reshareStory never got the middle
 * tier: on such a backend the list fell straight to the legacy read,
 * fromRow yielded no elements / no canvas / no background, and a
 * composed story's Moments tile rendered as the blank accent card —
 * the F-28 shape, immune to both rendering fixes (M-205, M-207). A
 * reshare on the same backend dropped the composition entirely.
 *
 * These tests fake the three backend states at the supabase seam and
 * pin the tier walk: full → canvas → legacy, with the composed story
 * (the owner's real 9 Nov 2026 record shape: wordless canvas + GIF)
 * surviving every state that has the canvas columns.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => {
  const MISSING_SLIDES = { code: "42703", message: "column stories.slides does not exist" };
  const MISSING_CANVAS = { code: "42703", message: "column stories.canvas does not exist" };

  const GIF_URL =
    "https://media2.giphy.com/media/v1.Y2lkPTAyMWM5MjI4NW9lY3Nrb3N1Y2kzdDl2dGk0aW04MWZja3RlYWJmbzc4cjZkdDd6aSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/N7aCOnWxcmMSlOy2eH/200w.gif";

  /* The owner's live 9 Nov 2026 note, as stored: empty title/body, a
     solid canvas, one decorative shape and one GIF element. */
  const elements = [
    {
      id: "a5177cb2-c1bf-4993-a63a-0fd6d2c83f0a",
      kind: "shape",
      shape: "underline-hand",
      x: 0.5,
      y: 0.815,
      z: 3,
      w: 0.2,
      h: 0.012,
      fill: "#E0A3B8",
      stroke: null,
      strokeWidth: 2,
      blur: 0,
      invert: false,
      scale: 1,
      opacity: 65,
      rotation: 0,
    },
    {
      id: "dda9ff90-0253-4532-8856-876e87c494ae",
      kind: "gif",
      gifId: "giphy:N7aCOnWxcmMSlOy2eH",
      src: GIF_URL,
      still: GIF_URL.replace("200w.gif", "200w_s.gif"),
      width: 200,
      height: 170,
      x: 0.6973887118330421,
      y: 0.8406711771622428,
      z: 4,
      scale: 0.9191634062703415,
      rotation: 0,
    },
  ];

  /* The live record's canvas colour is a deep violet-ink the M-233
     purge has since retired from every source file, tests included —
     the fixture follows the M-207 pins' substitution for this same
     record: the legal near-ink #20222A in the colour's place. The
     tier behaviour under test does not depend on the hue. */
  const canvas = {
    v: 1,
    ink: "#F7F1E3",
    mode: "solid",
    angle: 180,
    color: "#20222A",
    paint: { type: "solid", color: "#20222A" },
    photo: null,
    overlay: null,
    texture: "none",
    presetId: null,
    textureOpacity: 0.25,
  };

  const baseRow = {
    id: "2936100a-eb1f-4ae2-8b79-9ec83d0a3847",
    kind: "text",
    title: "",
    body: "",
    media_path: null,
    media_width: null,
    media_height: null,
    accent: "violet",
    atmosphere: null,
    created_at: "2026-11-09T13:52:17.43654+00:00",
    expires_at: "2026-11-10T13:52:17.43654+00:00",
    visibility: "public",
    deleted_at: null,
  };

  const richRow = {
    ...baseRow,
    media_type: "none",
    duration_ms: null,
    elements,
    filter_id: null,
    adjustments: null,
    background_id: "moonlight",
    music: null,
    alt_text: null,
    audience: "all",
    canvas,
    slides: null,
  };

  const state = {
    backend: "current" as "current" | "no-slides" | "legacy",
    selects: [] as string[],
    inserts: [] as Record<string, unknown>[],
  };

  function resultFor(cols: string, single: boolean) {
    if (state.backend === "no-slides" && cols.includes("slides")) {
      return { data: null, error: MISSING_SLIDES };
    }
    if (state.backend === "legacy" && cols.includes("elements")) {
      return { data: null, error: MISSING_CANVAS };
    }
    const row = cols.includes("elements") ? richRow : baseRow;
    return { data: single ? row : [row], error: null };
  }

  const supabase = {
    from: (_table: string) => {
      let cols = "";
      const chain: Record<string, unknown> = {};
      chain["select"] = (c: string) => {
        cols = c;
        state.selects.push(c);
        return chain;
      };
      chain["insert"] = (payload: Record<string, unknown>) => {
        state.inserts.push(payload);
        return chain;
      };
      chain["eq"] = () => chain;
      chain["is"] = () => chain;
      chain["order"] = () => chain;
      chain["limit"] = () => chain;
      chain["single"] = () => Promise.resolve(resultFor(cols, true));
      chain["then"] = (resolve: (v: unknown) => unknown) =>
        Promise.resolve(resultFor(cols, false)).then(resolve);
      return chain;
    },
  };

  return { state, supabase, elements, canvas, GIF_URL };
});

vi.mock("@/lib/supabase", () => ({ hasSupabaseConfig: true, supabase: h.supabase }));
vi.mock("./errors", () => ({ report: () => {} }));

import { listMyStories, reshareStory } from "./storyService";
import type { Story } from "./types";

const USER_ID = "104f6172-c166-46dd-9759-ced94379a2ea";

beforeEach(() => {
  h.state.backend = "current";
  h.state.selects = [];
  h.state.inserts = [];
});

describe("listMyStories column tiers (M-278, F-28)", () => {
  it("reads the full shape in one call on a current backend", async () => {
    const stories = await listMyStories(USER_ID);
    expect(h.state.selects).toHaveLength(1);
    expect(h.state.selects[0]).toContain("slides");
    expect(stories).toHaveLength(1);
    expect(stories[0]!.elements).toHaveLength(2);
    expect(stories[0]!.backgroundId).toBe("moonlight");
    expect(stories[0]!.canvas?.color).toBe("#20222A");
  });

  it("keeps the composed story whole when the backend lacks only `slides`", async () => {
    h.state.backend = "no-slides";
    const stories = await listMyStories(USER_ID);
    /* The walk stops at the canvas tier — never the legacy read. */
    expect(h.state.selects).toHaveLength(2);
    expect(h.state.selects[1]).toContain("elements");
    expect(h.state.selects[1]).not.toContain("slides");
    /* The tile's inputs survive: elements (the GIF face), the canvas
       and the background — the legacy shape would have emptied all
       three and rendered the blank accent card. */
    expect(stories[0]!.elements).toHaveLength(2);
    expect(stories[0]!.elements.some((el) => el.kind === "gif")).toBe(true);
    expect(stories[0]!.backgroundId).toBe("moonlight");
    expect(stories[0]!.canvas?.color).toBe("#20222A");
  });

  it("falls to the legacy read only when the canvas columns are missing too", async () => {
    h.state.backend = "legacy";
    const stories = await listMyStories(USER_ID);
    expect(h.state.selects).toHaveLength(3);
    expect(h.state.selects[2]).not.toContain("elements");
    expect(stories[0]!.elements).toEqual([]);
    expect(stories[0]!.canvas).toBeNull();
  });
});

describe("reshareStory column tiers (M-278, F-28)", () => {
  const story = {
    id: "2936100a-eb1f-4ae2-8b79-9ec83d0a3847",
    kind: "text",
    title: "",
    body: "",
    mediaPath: null,
    mediaWidth: null,
    mediaHeight: null,
    accent: "violet",
    atmosphere: "quiet",
    createdAt: "2026-11-09T13:52:17.43654+00:00",
    expiresAt: "2026-11-10T13:52:17.43654+00:00",
    visibility: "public",
    deletedAt: null,
    mediaType: "none",
    durationMs: null,
    elements: h.elements,
    filterId: null,
    adjustments: null,
    backgroundId: "moonlight",
    canvas: h.canvas,
    music: null,
    altText: null,
    audience: "all",
  } as unknown as Story;

  it("carries the canvas in the insert payload on a current backend", async () => {
    await reshareStory(USER_ID, story);
    expect(h.state.inserts).toHaveLength(1);
    expect(h.state.inserts[0]!["canvas"]).toEqual(h.canvas);
    expect(h.state.inserts[0]!["elements"]).toEqual(h.elements);
  });

  it("keeps the composition when the backend lacks only `slides`", async () => {
    h.state.backend = "no-slides";
    const shared = await reshareStory(USER_ID, story);
    /* The second attempt is the canvas tier: same rich payload, and
       the reshared story reads back with its composition intact —
       before the fix the fallback was the legacy payload, which
       dropped elements and canvas from the new story entirely. */
    expect(h.state.inserts).toHaveLength(2);
    expect(h.state.inserts[1]!["elements"]).toEqual(h.elements);
    expect(h.state.inserts[1]!["canvas"]).toEqual(h.canvas);
    expect(shared.elements).toHaveLength(2);
    expect(shared.canvas?.color).toBe("#20222A");
    expect(shared.backgroundId).toBe("moonlight");
  });
});
