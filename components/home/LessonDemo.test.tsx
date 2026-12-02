import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { LessonDemo } from "./LessonDemo";

describe("LessonDemo", () => {
  it("shows correct feedback and the app's explanation when the right answer is picked", async () => {
    const user = userEvent.setup();
    render(<LessonDemo />);

    await user.click(screen.getByRole("button", { name: "Who" }));

    expect(await screen.findByText(/that's right/i)).toBeInTheDocument();
    expect(screen.getByText(/names a person, so the question uses "Who"/)).toBeInTheDocument();
  });

  it("shows corrective feedback naming the right answer when a wrong option is picked", async () => {
    const user = userEvent.setup();
    render(<LessonDemo />);

    await user.click(screen.getByRole("button", { name: "How" }));

    expect(await screen.findByText(/correct answer is "Who"/i)).toBeInTheDocument();
  });

  it("moves to the next question and re-enables answering", async () => {
    const user = userEvent.setup();
    render(<LessonDemo />);

    await user.click(screen.getByRole("button", { name: "Who" }));
    await user.click(screen.getByRole("button", { name: /next question/i }));

    expect(screen.getByRole("button", { name: "closed" })).toBeEnabled();
  });

  it("switches course and starts that course's first question", async () => {
    const user = userEvent.setup();
    render(<LessonDemo />);

    await user.click(screen.getByRole("button", { name: "Spanish" }));

    expect(screen.getByRole("button", { name: "Spanish" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Yo ___ (comer) una manzana.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "como" })).toBeEnabled();
  });
});
