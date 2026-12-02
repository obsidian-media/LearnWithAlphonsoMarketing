import { LEVEL_RANGE } from "./facts";

/** Every blog post. The blog index and each post's "read next" links read this list. */
export const POSTS = [
  {
    slug: "best-language-learning-apps-2026",
    title: "Best language learning apps in 2026: how to actually choose",
    description:
      "Duolingo, Babbel, Busuu, or an AI conversation app — a practical way to pick based on what actually helps a language stick.",
  },
  {
    slug: "best-way-to-learn-spanish-online",
    title: "The best way to learn Spanish online in 2026",
    description:
      "Why Latin American Spanish, real listening practice, and AI conversation matter more than another vocabulary list.",
  },
  {
    slug: "ai-conversation-practice-vs-multiple-choice",
    title: "AI conversation practice: why talking beats multiple choice",
    description:
      "Recognizing the right answer in a list and producing language yourself are different skills.",
  },
  {
    slug: "how-spaced-repetition-works",
    title: "How spaced repetition actually works",
    description: "The algorithm behind why review timing matters more than review frequency.",
  },
  {
    slug: "cefr-levels-explained",
    title: "CEFR levels explained: which one are you?",
    description: `What ${LEVEL_RANGE.replace(" to ", " through ")} actually mean, and how a placement test figures out yours.`,
  },
];

export type Post = (typeof POSTS)[number];

/** Two other posts to read next: the ones after this post in the list, wrapping round. */
export function readNext(slug: string, n = 2): Post[] {
  const i = POSTS.findIndex((p) => p.slug === slug);
  return Array.from({ length: n }, (_, k) => POSTS[(i + 1 + k) % POSTS.length]!).filter(
    (p) => p.slug !== slug,
  );
}
