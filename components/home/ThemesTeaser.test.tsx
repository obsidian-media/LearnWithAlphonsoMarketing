import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { ThemesTeaser } from "./ThemesTeaser";

describe("ThemesTeaser", () => {
  it("offers the app's two themes and Royal's night look as buttons", () => {
    render(<ThemesTeaser />);
    expect(screen.getByRole("button", { name: "Royal" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Royal night" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Meadow" })).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });

  it("switches the live preview when a different look is selected", async () => {
    const user = userEvent.setup();
    render(<ThemesTeaser />);

    // Royal is selected by default -- its name appears in the button and the preview panel.
    expect(screen.getAllByText("Royal")).toHaveLength(2);

    await user.click(screen.getByRole("button", { name: "Meadow" }));

    expect(screen.getAllByText("Meadow")).toHaveLength(2);
    expect(screen.getByText("Calm greens, always light.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Royal" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: "Meadow" })).toHaveAttribute("aria-pressed", "true");
  });
});
