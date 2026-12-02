import type { Metadata } from "next";
import { ContentSection } from "@/components/shared/ContentSection";
import { CTAButton } from "@/components/shared/CTAButton";
import { HeartIcon, MicIcon } from "@/components/shared/icons";
import { START_LEARNING_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Learn with Alphonso is free: the full English, French and Spanish curriculum, spaced repetition review, AI conversation practice and gamification. Alphonso Pro adds Hector, your Personal AI Tutor.",
};

// Every line is checked against the app (LearnWithAlphonso, 2026-12-02). The Pro price is never written
// here: the app shows it in the learner's own currency at checkout (RevenueCat), so a number on this
// page would be wrong for most visitors and the claims guard fails the build if one appears.
const FREE_FEATURES = [
  "The full English, French and Spanish curriculum, A1 to C1",
  "Spaced repetition review",
  "AI conversation practice: 12 roleplay scenarios, with a daily limit",
  "Streaks, hearts, leagues, teams and achievements",
  "The Listen audio library",
];

const PRO_FEATURES = [
  "Hector, your Personal AI Tutor: voice conversation practice",
  "Hector remembers your level and weak spots between sessions",
  "Unlimited hearts",
  "Several rehearsals at once (free accounts get one)",
];

export default function PricingPage() {
  return (
    <main>
      <ContentSection
        eyebrow="Pricing"
        title="Free to learn. Pro when you want a tutor."
        description="Everything you need to learn is free. Alphonso Pro adds Hector, a voice tutor who remembers you."
        level="h1"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-3xl border border-ink/8 bg-white p-8">
            {/* h2, not h3 -- these cards sit directly under this page's h1. */}
            <h2 className="font-display text-2xl font-semibold text-ink">Free</h2>
            <p className="mt-1 text-3xl font-semibold text-ink">$0</p>
            <p className="mt-1 text-sm text-ink-soft">No card needed.</p>
            <ul className="mt-6 space-y-3 text-sm text-ink-soft">
              {FREE_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <HeartIcon className="mt-0.5 size-4 shrink-0 text-coral" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <CTAButton href={START_LEARNING_URL} external trackEvent="start_learning_click">
                Start learning free
              </CTAButton>
            </div>
          </div>
          <div className="flex flex-col rounded-3xl bg-royal p-8 text-white shadow-xl shadow-royal/20">
            <h2 className="font-display text-2xl font-semibold">Alphonso Pro</h2>
            <p className="mt-1 text-lg font-semibold">Everything in Free, plus:</p>
            <ul className="mt-6 space-y-3 text-sm text-white/85">
              {PRO_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <MicIcon className="mt-0.5 size-4 shrink-0 text-amber" />
                  {feature}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/85">
              Upgrade any time in the web app. You see the price in your own currency before you pay.
            </p>
            <div className="mt-auto pt-8">
              <CTAButton
                href={START_LEARNING_URL}
                variant="secondary-inverted"
                external
                trackEvent="pro_interest_click"
              >
                Start free, upgrade in the app
              </CTAButton>
            </div>
          </div>
        </div>
      </ContentSection>
    </main>
  );
}
