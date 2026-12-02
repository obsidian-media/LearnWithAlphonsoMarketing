import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/links";

const BASE_URL = SITE_URL;
const ROUTES = [
  "",
  "/features",
  "/pricing",
  "/download",
  "/about",
  "/placement-test",
  "/blog",
  "/blog/how-spaced-repetition-works",
  "/blog/cefr-levels-explained",
  "/blog/best-language-learning-apps-2026",
  "/blog/best-way-to-learn-spanish-online",
  "/blog/ai-conversation-practice-vs-multiple-choice",
  "/compare/duolingo-alternative",
  "/compare/babbel-alternative",
  "/compare/busuu-alternative",
];

/**
 * Real dates only. Posts carry their published date; other pages leave lastModified out rather than claim
 * "changed today" on every deploy, which taught crawlers to ignore the field.
 */
const LAST_MODIFIED: Record<string, string> = {
  "/blog/how-spaced-repetition-works": "2026-09-27",
  "/blog/cefr-levels-explained": "2026-09-27",
  "/blog/best-language-learning-apps-2026": "2026-09-27",
  "/blog/best-way-to-learn-spanish-online": "2026-09-27",
  "/blog/ai-conversation-practice-vs-multiple-choice": "2026-09-27",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    ...(LAST_MODIFIED[route] ? { lastModified: LAST_MODIFIED[route] } : {}),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
