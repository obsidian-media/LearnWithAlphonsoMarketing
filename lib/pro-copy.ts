import { LAUNCH } from "./launch-state";

/**
 * The only file allowed to name the paid tier (app/claims-guard.test.ts). Never a price, a trial length or a
 * Hector message count here: those come from the store at purchase time, inside the app.
 */
export const PRO = {
  name: "Alphonso Pro",
  /** Shown wherever the tier is named while it cannot be bought. */
  status: LAUNCH.proOnSale ? null : "Coming soon",
  /** Where to get it, shown instead of the status once it can be bought. */
  availability: LAUNCH.proOnSale
    ? "Available in the web app today; in the iPhone and Android apps soon."
    : null,
  /** What a Journey costs (confirmed with the app coordinator 2026-12-02). */
  journeyAccess: "The first step is free with Alphonso; the rest is part of Alphonso Pro.",
  priceNote: "Price and free trial are shown in the app.",
  // Web only until Pro is on sale in the phone apps (iPhone TestFlight purchases are sandbox, 2026-12-02).
  priceDetail: "They come from the web checkout, in your currency, before you pay anything.",
} as const;
