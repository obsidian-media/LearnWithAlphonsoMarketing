import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import PricingPage, { metadata } from "./page";

describe("Pricing page", () => {
  it("shows Free and starts the web sign-up", () => {
    render(<PricingPage />);
    expect(screen.getByRole("heading", { name: /^free$/i })).toBeInTheDocument();
    expect(screen.getByText("$0")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /start learning free/i })).toHaveAttribute(
      "href",
      "https://learnwithalphonso.com/welcome?utm_source=site&utm_medium=button&utm_campaign=beta1",
    );
  });

  it("describes Alphonso Pro, bought in the web app, without a price or trial", () => {
    const { container } = render(<PricingPage />);
    expect(screen.getByRole("heading", { name: "Alphonso Pro" })).toBeInTheDocument();
    expect(screen.getByText(/Hector, your Personal AI Tutor/)).toBeInTheDocument();
    expect(screen.getByText("Unlimited hearts")).toBeInTheDocument();
    // The app prices Pro per country at checkout, so no number may appear here.
    expect(container.textContent).not.toMatch(/\d+\.\d{2}|trial|per month|coming soon/i);
    expect(screen.queryByRole("button", { name: /subscribe|buy|purchase/i })).not.toBeInTheDocument();
    expect(String(metadata.description)).toMatch(/Alphonso Pro adds Hector/);
  });
});
