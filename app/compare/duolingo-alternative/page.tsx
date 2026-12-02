import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { StartLearning } from "@/components/site/Buttons";
import { CompareTable, type CompareRow } from "@/components/shared/CompareTable";
import { SCENARIOS_TOTAL, courseList } from "@/lib/facts";

export const metadata: Metadata = pageMetadata({
  path: "/compare/duolingo-alternative",
  title: "A Duolingo Alternative With Real Conversation Practice",
  description:
    "How Learn with Alphonso compares to Duolingo: bite-size lessons, AI conversation practice, and spaced repetition review.",
});

const ROWS: CompareRow[] = [
  ["Bite-size daily lessons", "Yes", "Check Duolingo's site"],
  [
    "AI voice/text conversation practice",
    `Yes: ${SCENARIOS_TOTAL} roleplay scenarios`,
    "Check Duolingo's site",
  ],
  ["Spaced repetition review queue", "Yes: an SM-2-style algorithm", "Check Duolingo's site"],
  ["Gamification (streaks, leagues, teams)", "Yes", "Check Duolingo's site"],
  ["Languages", courseList(), "Check Duolingo's site"],
];

export default function DuolingoAlternativePage() {
  return (
    <main>
      <div className="wrap ph-head compare">
        <h1 className="d2">Learn with Alphonso vs. Duolingo</h1>
        <p className="lede">
          Duolingo covers far more languages. If English, French, or Spanish is what you&apos;re
          after, here&apos;s how the two compare on the mechanics that actually help a language
          stick.
        </p>
        <CompareTable competitorName="Duolingo" rows={ROWS} />
        <p className="mt-4 text-sm text-ink-soft">
          Competitor details are not verified here and change often. Check Duolingo&apos;s site for
          its current features and pricing.
        </p>
        <div className="mt-10">
          <StartLearning slot="compare-duolingo" />
        </div>
        <p className="mt-10 text-sm text-ink-soft">
          Also comparing options? See how Learn with Alphonso stacks up against{" "}
          <Link href="/compare/babbel-alternative" className="text-coral-deep underline">
            Babbel
          </Link>{" "}
          and{" "}
          <Link href="/compare/busuu-alternative" className="text-coral-deep underline">
            Busuu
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
