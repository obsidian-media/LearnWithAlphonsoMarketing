import { APP_FACTS } from "./app-facts.generated";

/**
 * Every image the site uses, in one place.
 * - rooms, alphonso.webp, hector.webp: synced from the app by scripts/sync-app.ts (public/art/).
 * - poses: owner-approved renders from the design kit (the app animates its own; it has no pose files).
 * - screens: real web-app screenshots, light and dark (see SCREENS).
 */
export function roomArt(id: string): string {
  if (!APP_FACTS.rooms.some((r) => r.id === id))
    throw new Error(`room "${id}" is not in the app's room map`);
  return `/art/rooms/${id}.webp`;
}

export const ART = {
  alphonso: "/art/alphonso.webp",
  hector: "/art/hector.webp",
  pose: {
    happy: "/art/poses/al-happy.webp",
    talk: "/art/poses/al-talk.webp",
    wow: "/art/poses/al-wow.webp",
    hmm: "/art/poses/al-hmm.webp",
    hectorHappy: "/art/poses/he-happy.webp",
  },
} as const;

/**
 * Real web-app screenshots (390x844 at 3x, resized to 780 wide), light and dark, from the live app at
 * commit 03280e5b on a clean screenshot account. The practice call is a matched pair retaken at commit c7a79b67,
 * once the app's call sheet followed dark mode. Hector's call screen is from the same commit, on a paid account.
 */
export type Screen = { alt: string; light: string; dark?: string };

export const SCREENS = {
  lesson: {
    alt: "Alphonso asks a multiple-choice question in a Spanish lesson",
    light: "/screens/lesson-light.webp",
    dark: "/screens/lesson-dark.webp",
  },
  levelTest: {
    alt: "The first question of the placement test",
    light: "/screens/level-test-light.webp",
    dark: "/screens/level-test-dark.webp",
  },
  review: {
    alt: "A daily review question, with Alphonso reading in the library",
    light: "/screens/review-light.webp",
    dark: "/screens/review-dark.webp",
  },
  practiceCall: {
    alt: "Before a practice call in a café: Valeria, the barista, opens in Spanish",
    light: "/screens/practice-call-light.webp",
    dark: "/screens/practice-call-dark.webp",
  },
  hector: {
    alt: "A call with Hector, the AI tutor: he opens with a question and listens",
    light: "/screens/hector-light.webp",
    dark: "/screens/hector-dark.webp",
  },
} as const satisfies Record<string, Screen>;

/** Poses cycled through the room marquee, so Alphonso stands in every room the way he does in the app. */
export const MARQUEE_POSES = [ART.pose.happy, ART.pose.talk, ART.pose.wow, ART.pose.hmm] as const;
