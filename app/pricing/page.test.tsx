import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import PricingPage from "./page";
import { LAUNCH } from "@/lib/launch-state";
import { PRO } from "@/lib/pro-copy";
import { UNITS_TOTAL } from "@/lib/facts";

vi.mock("@vercel/analytics", () => ({ track: vi.fn() }));

describe("Pricing page", () => {
  it("offers the whole course free, with the unit total from the app", () => {
    render(<PricingPage />);
    expect(screen.getByRole("heading", { level: 2, name: "The whole course" })).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`${UNITS_TOTAL} units`))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /start learning free/i })).toBeInTheDocument();
  });

  it("names Hector as the only paid part, with no price, no trial length and no way to buy", () => {
    const { container } = render(<PricingPage />);
    expect(screen.getByRole("heading", { level: 2, name: "Hector" })).toBeInTheDocument();
    expect(screen.getByText(PRO.priceNote)).toBeInTheDocument();
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/[$€£]\s?\d|\d+[- ]day/);
    expect(screen.queryByRole("button")).toBeNull();
    // Every link is a tagged sign-up link into the web app; none buys, subscribes or names a checkout.
    for (const a of screen.getAllByRole("link")) {
      expect(a.getAttribute("href")).toMatch(
        /^https:\/\/learnwithalphonso\.com\/welcome\?utm_source=site/,
      );
      expect(a.textContent).not.toMatch(/buy|subscribe|upgrade|checkout|trial/i);
    }
    if (!LAUNCH.proOnSale) expect(screen.getByText("Coming soon")).toBeInTheDocument();
  });
});
