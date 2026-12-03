/**
 * The Today's focus selector (M-299): ONE next meaningful action
 * from the person's real state, in a fixed priority — and never an
 * action the data does not support. These tests pin the four
 * branches and the two honest edges: a refused plan offers no plan
 * action, and a finished plan falls through to mood.
 */
import { describe, expect, it } from "vitest";

import { todaysFocus } from "./todaysFocus";

const NEXT_MEAL = { meal: "lunch" as const, label: "Lunch", name: "Rice and dal" };

describe("todaysFocus (M-299)", () => {
  it("no plan for today → create the plan, whatever else is true", () => {
    expect(
      todaysFocus({ planAvailability: "none", nextMeal: null, moodLogged: false }),
    ).toEqual({ kind: "create-plan" });
    expect(
      todaysFocus({ planAvailability: "none", nextMeal: null, moodLogged: true }),
    ).toEqual({ kind: "create-plan" });
  });

  it("a plan with an unlogged meal → that meal is the focus", () => {
    expect(
      todaysFocus({ planAvailability: "exists", nextMeal: NEXT_MEAL, moodLogged: false }),
    ).toEqual({ kind: "next-meal", meal: "lunch", label: "Lunch", name: "Rice and dal" });
    /* The meal outranks mood: it is the day's next step in order. */
    expect(
      todaysFocus({ planAvailability: "exists", nextMeal: NEXT_MEAL, moodLogged: true }),
    ).toEqual({ kind: "next-meal", meal: "lunch", label: "Lunch", name: "Rice and dal" });
  });

  it("plan finished, mood not logged → log mood", () => {
    expect(
      todaysFocus({ planAvailability: "exists", nextMeal: null, moodLogged: false }),
    ).toEqual({ kind: "log-mood" });
  });

  it("a refused plan never offers a plan action", () => {
    expect(
      todaysFocus({ planAvailability: "refused", nextMeal: null, moodLogged: false }),
    ).toEqual({ kind: "log-mood" });
    expect(
      todaysFocus({ planAvailability: "refused", nextMeal: null, moodLogged: true }),
    ).toEqual({ kind: "all-done" });
  });

  it("everything done → the honest all-done line, no action", () => {
    expect(
      todaysFocus({ planAvailability: "exists", nextMeal: null, moodLogged: true }),
    ).toEqual({ kind: "all-done" });
  });
});
