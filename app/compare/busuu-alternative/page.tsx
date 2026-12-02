import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { StartLearning } from "@/components/site/Buttons";
import { CompareTable, type CompareRow } from "@/components/shared/CompareTable";
import { LEVEL_RANGE, SCENARIOS_TOTAL, courseList } from "@/lib/facts";

export const metadata: Metadata = pageMetadata({
  path: "/compare/busuu-alternative",
  title: "A Busuu Alternative With Free AI Conversation Practice",
  description:
    "How Learn with Alphonso compares to Busuu: free AI conversation practice, spaced repetition review, and a full CEFR curriculum.",
});

const ROWS: CompareRow[] = [
  [
    "AI voice/text conversation practice",
    `Free: ${SCENARIOS_TOTAL} roleplay scenarios`,
    "Check Busuu's site",
  ],
  ["Spaced repetition review queue", "Yes: an SM-2-style algorithm", "Check Busuu's site"],
  ["Community-corrected exercises", "No — AI-graded instead", "Check Busuu's site"],
  ["CEFR-aligned curriculum", `Yes, ${LEVEL_RANGE}`, "Check Busuu's site"],
  ["Languages", courseList(), "Check Busuu's site"],
];

export default function BusuuAlternativePage() {
  return (
    <main>
      <div className="wrap ph-head compare">
        <h1 className="d2">Learn with Alphonso vs. Busuu</h1>
        <p className="lede">
          Busuu&apos;s community corrections are a genuinely different approach to feedback.
          Here&apos;s how the two compare if what you want is free AI conversation practice.
        </p>
        <CompareTable competitorName="Busuu" rows={ROWS} />
        <p className="mt-4 text-sm text-ink-soft">
          Competitor details are not verified here and change often. Check Busuu&apos;s site for its
          current features and pricing.
        </p>
        <div className="mt-10">
          <StartLearning slot="compare-busuu" />
        </div>
        <p className="mt-10 text-sm text-ink-soft">
          Also comparing options? See how Learn with Alphonso stacks up against{" "}
          <Link href="/compare/duolingo-alternative" className="text-coral-deep underline">
            Duolingo
          </Link>{" "}
          and{" "}
          <Link href="/compare/babbel-alternative" className="text-coral-deep underline">
            Babbel
          </Link>
          , or read the full{" "}
          <Link href="/blog/best-language-learning-apps-2026" className="text-coral-deep underline">
            2026 roundup
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
