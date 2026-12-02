// app/claims-guard.test.ts
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";

/**
 * Truth guard. Since 2026-10-18 the site offers the iPhone beta through ONE
 * TestFlight public link (the "Other" group, so the TestFlight counts show
 * which visitors came from this site). The other group links belong to
 * Reddit posts and must never appear here. Since 2026-12-02 (owner): the web
 * app is learnwithalphonso.com, this site is get.learnwithalphonso.com, the
 * lesson count is "1,800+" everywhere, and Alphonso Pro (bought in the web
 * app) may be described but never priced, because the app prices it per
 * country at checkout. Every fact was re-checked against the app repo on
 * 2026-12-02. Scans every shipped source file, not one page, because the same
 * claims live in Hero, FAQ, About, compare pages and llms.txt.
 */
const ROOT = process.cwd();
const SCAN = ["app", "components", "lib", "public/llms.txt"];
const EXT = /\.(tsx?|mdx?|txt)$/;

function files(rel: string): string[] {
  const abs = path.join(ROOT, rel);
  if (statSync(abs).isFile()) return [rel];
  return readdirSync(abs).flatMap((name) => {
    const child = path.join(rel, name);
    if (statSync(path.join(ROOT, child)).isDirectory()) return files(child);
    return EXT.test(name) && !/\.test\.tsx?$/.test(name) ? [child] : [];
  });
}

const SOURCES = SCAN.flatMap(files).map((f) => ({
  file: f,
  text: readFileSync(path.join(ROOT, f), "utf8"),
}));

const BETA_LINK = "https://testflight.apple.com/join/AVAgvB3y";

const BANNED: { label: string; re: RegExp }[] = [
  {
    label: "a TestFlight link other than the approved site group",
    re: /testflight\.apple\.com\/join\/(?!AVAgvB3y\b)/i,
  },
  { label: "a TestFlight link with query tracking", re: /testflight\.apple\.com\/join\/\w+\?/i },
  // Pro is priced per country at checkout: no fixed price, plan price or trial length on this site.
  {
    label: "a Pro price or trial",
    re: /\$\s?\d+\.\d{2}|\b\d+([.,]\d{2})?\s?(USD|CAD|EUR|GBP)\b|per month|\/\s?mo(nth)?\b|free trial/i,
  },
  // Domains moved 2026-12-02: the app is learnwithalphonso.com, this site get.learnwithalphonso.com.
  { label: "an old alphonsoecosystem.app domain", re: /alphonsoecosystem\.app/ },
  {
    label: "a web sign-up link without attribution (use START_LEARNING_URL)",
    re: /learnwithalphonso\.com\/(welcome|auth)(?!\?utm_source=site)/,
  },
  // Competitor facts are unsourced and go stale: no prices, language counts or tier gating.
  {
    label: "an unsourced competitor price or language count",
    re: /~\s?\$\s?\d|\b\d+\+? languages\b|\(\d+\+ languages\)|Premium Plus|Super subscription/,
  },
  { label: "No sign-up needed", re: /no sign-?up (needed|required)/i },
  { label: "Duolingo comparison claim", re: /different from Duolingo/i },
  // Owner decision 2026-12-02: "1,800+" everywhere, never an exact total or a per-course count.
  { label: "an exact lesson count (say 1,800+)", re: /\b1,?(767|830)\b|\b(575|583|609|610|611)\b/ },
  { label: "a stale question count", re: /\b9,?201\b|\b8,?886\b/ },
  { label: "stale English-only title", re: /English that actually sticks/i },
  { label: "Pro tier coming", re: /Pro tier coming/i },
  { label: "Hector coming soon", re: /Hector[^.]{0,120}coming soon|coming soon[^.]{0,120}Hector/i },
  { label: "old product name", re: /Hector Pro/ },
  { label: "stale league tier names", re: /\b(Bronze|Silver|Sapphire|Ruby|Diamond)\b/i },
  { label: "overclaimed question formats", re: /every question type|\b(6|six) (question )?(formats|types)\b|sentence reordering|\breorder/i },
  { label: "stale theme count", re: /\b(three|3|four|4) themes\b/i },
  // Since 2026-11-16 the app has Royal (with a night look) and Meadow only.
  { label: "a removed theme", re: /\b(Canopy|Studio Ink|Manuscript)\b/ },
  // Chat replies and grading go to Anthropic's Claude through OpenRouter; NVIDIA was retired.
  { label: "a retired AI provider", re: /\bNVIDIA\b/i },
  // Since 2026-11-16 hearts come back one every 30 minutes, not all at once.
  { label: "the old all-at-once heart refill", re: /refill completely/i },
  { label: "a speaking-grading example the app does not have", re: /es doctora/i },
  // The placement test stops early once the level is clear: 15 is the most, not a fixed length.
  { label: "a fixed-length placement test", re: /\b15-question\b|\bin 15 questions\b(?! or fewer)/i },
  { label: "a tab the app does not have", re: /\bLearn tab\b|\bReview tab\b/i },
  // The home demo shows real course items only (see LessonDemo.tsx); these were invented.
  { label: "an invented demo question", re: /to the store yesterday|The coffee is ___ the table/ },
  { label: "stale heart regen wording", re: /hearts that regenerate/i },
];

describe("pre-launch claims guard", () => {
  it("scans a non-trivial number of files", () => {
    expect(SOURCES.length).toBeGreaterThan(20);
  });

  it("links the iPhone beta somewhere, and only to the approved group", () => {
    const hits = SOURCES.filter(({ text }) => text.includes(BETA_LINK)).map(({ file }) => file);
    expect(hits.length).toBeGreaterThan(0);
  });

  it.each(BANNED)("no shipped file contains: $label", ({ re }) => {
    const hits = SOURCES.filter(({ text }) => re.test(text)).map(({ file }) => file);
    expect(hits).toEqual([]);
  });
});
