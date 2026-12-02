// Every outbound link and both domains live here so a domain or campaign change is one edit.

/** This marketing site. learnwithalphonso.com itself is the web app; the site lives on a subdomain. */
export const SITE_URL = "https://get.learnwithalphonso.com";

/** The web app (owner decision 2026-12-02: learnwithalphonso.com is the main domain). */
export const APP_URL = "https://learnwithalphonso.com";

/**
 * Web app onboarding (/welcome: a few questions about you, a short try-out, then a plan), the same place the
 * app's own home page sends people. utm_source=site tells the app which visitors came from this website;
 * the app reads the tags on any page.
 */
export const START_LEARNING_URL = `${APP_URL}/welcome?utm_source=site&utm_medium=button&utm_campaign=beta1`;

/**
 * The sign-up link for one placement on this site. utm_content names the button (e.g. "home-hero",
 * "pricing"), so the app can tell which button a sign-up came from. Lowercase letters, digits and hyphens.
 */
export function startLearningUrl(slot: string): string {
  if (!/^[a-z0-9-]+$/.test(slot)) throw new Error(`bad utm_content slot "${slot}"`);
  return `${START_LEARNING_URL}&utm_content=${slot}`;
}

/** Legal pages live in the web app, so there is one copy of each. */
export const PRIVACY_URL = `${APP_URL}/privacy`;
export const TERMS_URL = `${APP_URL}/terms`;
export const COOKIES_URL = `${APP_URL}/cookies`;

/**
 * TestFlight public link of the "Other" group. Reddit posts use their own group
 * links so TestFlight's tester counts show the source; never put those here.
 * app/claims-guard.test.ts fails the build if any other TestFlight link appears.
 */
export const IPHONE_BETA_URL = "https://testflight.apple.com/join/AVAgvB3y";

/** Official Instagram profile (footer "Follow" link). The only place this URL lives. */
export const INSTAGRAM_URL = "https://www.instagram.com/learnwithalphonso/";
