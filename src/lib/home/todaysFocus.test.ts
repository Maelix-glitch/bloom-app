/**
 * The Today's focus selector (M-299): ONE next meaningful action
 * from the person's real state, in a fixed priority — and never an
 * action the data does not support. These tests pin the four
 * branches and the two honest edges: a refused plan offers no plan
 * action, and a finished plan falls through to mood.
 *
 * M-302 adds the night rule: between 00:00 and 05:00 the day's
 * FIRST unlogged meal is a preview (named, no action); from 05:00
 * its action returns; a non-first next meal keeps its action all
 * night.
 */
import { describe, expect, it } from "vitest";

import { todaysFocus } from "./todaysFocus";

const NEXT_MEAL = { meal: "lunch" as const, label: "Lunch", name: "Rice and dal", first: false };
const FIRST_MEAL = {
  meal: "breakfast" as const,
  label: "Breakfast",
  name: "Vella Kadala Curry",
  first: true,
};
const LATE_MEAL = { meal: "dinner" as const, label: "Dinner", name: "Rice and dal", first: false };

describe("todaysFocus (M-299)", () => {
  it("no plan for today → create the plan, whatever else is true", () => {
    expect(
      todaysFocus({ planAvailability: "none", nextMeal: null, moodLogged: false, hour: 12 }),
    ).toEqual({ kind: "create-plan" });
    expect(
      todaysFocus({ planAvailability: "none", nextMeal: null, moodLogged: true, hour: 12 }),
    ).toEqual({ kind: "create-plan" });
  });

  it("a plan with an unlogged meal → that meal is the focus", () => {
    expect(
      todaysFocus({ planAvailability: "exists", nextMeal: NEXT_MEAL, moodLogged: false, hour: 12 }),
    ).toEqual({ kind: "next-meal", meal: "lunch", label: "Lunch", name: "Rice and dal" });
    /* The meal outranks mood: it is the day's next step in order. */
    expect(
      todaysFocus({ planAvailability: "exists", nextMeal: NEXT_MEAL, moodLogged: true, hour: 12 }),
    ).toEqual({ kind: "next-meal", meal: "lunch", label: "Lunch", name: "Rice and dal" });
  });

  it("plan finished, mood not logged → log mood", () => {
    expect(
      todaysFocus({ planAvailability: "exists", nextMeal: null, moodLogged: false, hour: 12 }),
    ).toEqual({ kind: "log-mood" });
  });

  it("a refused plan never offers a plan action", () => {
    expect(
      todaysFocus({ planAvailability: "refused", nextMeal: null, moodLogged: false, hour: 12 }),
    ).toEqual({ kind: "log-mood" });
    expect(
      todaysFocus({ planAvailability: "refused", nextMeal: null, moodLogged: true, hour: 12 }),
    ).toEqual({ kind: "all-done" });
  });

  it("everything done → the honest all-done line, no action", () => {
    expect(
      todaysFocus({ planAvailability: "exists", nextMeal: null, moodLogged: true, hour: 12 }),
    ).toEqual({ kind: "all-done" });
  });
});

describe("todaysFocus night rule (M-302)", () => {
  it("before 05:00, the day's first unlogged meal is a preview — named, no action", () => {
    for (const hour of [0, 2, 4]) {
      expect(
        todaysFocus({ planAvailability: "exists", nextMeal: FIRST_MEAL, moodLogged: false, hour }),
      ).toEqual({ kind: "next-meal-preview", label: "Breakfast", name: "Vella Kadala Curry" });
    }
  });

  it("from 05:00 the first meal's log action returns", () => {
    for (const hour of [5, 8, 23]) {
      expect(
        todaysFocus({ planAvailability: "exists", nextMeal: FIRST_MEAL, moodLogged: false, hour }),
      ).toEqual({
        kind: "next-meal",
        meal: "breakfast",
        label: "Breakfast",
        name: "Vella Kadala Curry",
      });
    }
  });

  it("a non-first next meal keeps its action through the night (the evening's meal, still open)", () => {
    /* The model allows this case: an outdated plan's unlogged dinner
       at 1 AM is the previous evening's meal, not the new morning's. */
    expect(
      todaysFocus({ planAvailability: "exists", nextMeal: LATE_MEAL, moodLogged: false, hour: 1 }),
    ).toEqual({ kind: "next-meal", meal: "dinner", label: "Dinner", name: "Rice and dal" });
  });

  it("the night rule never promotes mood or plan creation over the preview", () => {
    /* Mood stays unlogged and unlogged-first-meal still wins the
       card — as a preview; mood is not offered in its place. */
    expect(
      todaysFocus({ planAvailability: "exists", nextMeal: FIRST_MEAL, moodLogged: true, hour: 3 }),
    ).toEqual({ kind: "next-meal-preview", label: "Breakfast", name: "Vella Kadala Curry" });
    /* No plan at 2 AM is still a plan to create — the rule governs
       the meal branch only. */
    expect(
      todaysFocus({ planAvailability: "none", nextMeal: null, moodLogged: false, hour: 2 }),
    ).toEqual({ kind: "create-plan" });
  });
});
