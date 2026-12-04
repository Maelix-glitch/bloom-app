// @vitest-environment jsdom
/**
 * The Today's focus card (M-299), pinned:
 *  · each selector kind renders its own title and line from the
 *    copy module, with exactly the one action that kind carries;
 *  · plan actions are links to Nutrition, where creation and
 *    logging live; the mood action fires the page's composer;
 *  · the all-done state renders NO button — no fake action;
 *  · the card is solid: it carries no glass pane attribute.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { TodaysFocusCard } from "./TodaysFocusCard";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    children,
    ...rest
  }: {
    to: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={to} {...rest}>
      {children}
    </a>
  ),
}));

afterEach(cleanup);

describe("TodaysFocusCard (M-299)", () => {
  it("create-plan: the invitation and a link to Nutrition", () => {
    render(<TodaysFocusCard focus={{ kind: "create-plan" }} onLogMood={() => {}} />);
    expect(screen.getByText("Today's focus")).toBeTruthy();
    expect(screen.getByText("No plan for today yet")).toBeTruthy();
    const action = screen.getByRole("link", { name: "Create today's plan" });
    expect(action.getAttribute("href")).toBe("/nutrition");
  });

  it("next-meal: the meal and dish are named, action leads to Nutrition", () => {
    render(
      <TodaysFocusCard
        focus={{ kind: "next-meal", meal: "lunch", label: "Lunch", name: "Rice and dal" }}
        onLogMood={() => {}}
      />,
    );
    expect(screen.getByText("Lunch is next")).toBeTruthy();
    expect(screen.getByText("Rice and dal")).toBeTruthy();
    const action = screen.getByRole("link", { name: "Log lunch" });
    expect(action.getAttribute("href")).toBe("/nutrition");
  });

  it("next-meal-preview (M-302): the night names the first meal and offers NO action", () => {
    render(
      <TodaysFocusCard
        focus={{ kind: "next-meal-preview", label: "Breakfast", name: "Vella Kadala Curry" }}
        onLogMood={() => {}}
      />,
    );
    expect(screen.getByText("Breakfast is next")).toBeTruthy();
    expect(screen.getByText("Vella Kadala Curry")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("log-mood: the action opens the page's mood composer", () => {
    const onLogMood = vi.fn();
    render(<TodaysFocusCard focus={{ kind: "log-mood" }} onLogMood={onLogMood} />);
    fireEvent.click(screen.getByRole("button", { name: "Log today's mood" }));
    expect(onLogMood).toHaveBeenCalledTimes(1);
  });

  it("all-done: an honest line and NO action at all", () => {
    const { container } = render(
      <TodaysFocusCard focus={{ kind: "all-done" }} onLogMood={() => {}} />,
    );
    expect(screen.getByText("Today is on the record")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
    /* Solid panel, never a glass pane. */
    expect(container.querySelector("[glass]")).toBeNull();
  });
});
