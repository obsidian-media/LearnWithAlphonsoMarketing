import type { Metadata } from "next";
import { ContentSection } from "@/components/shared/ContentSection";
import { FeatureGrid } from "@/components/shared/FeatureGrid";
import { LessonMockup } from "@/components/shared/LessonMockup";
import { ConversationMockup } from "@/components/shared/ConversationMockup";
import { GamificationMockup } from "@/components/shared/GamificationMockup";
import { CompeteMockup } from "@/components/shared/CompeteMockup";
import { COMPETE_FEATURES } from "@/components/shared/competeFeatures";
import { ListenMockup } from "@/components/shared/ListenMockup";
import { LISTEN_FEATURES } from "@/components/shared/listenFeatures";
import {
  BookIcon,
  MicIcon,
  FlameIcon,
  TrophyIcon,
  UsersIcon,
  PaletteIcon,
  HeartIcon,
} from "@/components/shared/icons";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Everything inside Learn with Alphonso: curriculum, AI conversation, spaced repetition, gamification, and team competition.",
};

const CURRICULUM = [
  {
    title: "5 CEFR levels",
    description: "A1 through C1, so you always know where you stand.",
    icon: <BookIcon className="size-5" />,
  },
  {
    title: "Three courses",
    description: "English, French and Spanish, 1,800+ short lessons in all, each course from A1 to C1.",
    icon: <BookIcon className="size-5" />,
  },
  {
    title: "Five ways to answer",
    description:
      "Multiple choice, fill-in-the-blank, listening, speaking and free-form translation in every course, plus word-order questions in English.",
    icon: <PaletteIcon className="size-5" />,
  },
  {
    title: "Adaptive placement",
    description:
      "A short adaptive test (15 questions at most) starts you at the right level, not lesson one.",
    icon: <TrophyIcon className="size-5" />,
  },
];

const PRACTICE = [
  {
    title: "AI conversation practice",
    description:
      "12 roleplay scenarios in English, French and Spanish, by voice or text, with difficulty that adapts to your CEFR level. Free, with a daily limit. AI features run only after you allow them.",
    icon: <MicIcon className="size-5" />,
  },
  {
    title: "Spaced repetition review",
    description:
      "An SM-2-style queue resurfaces exactly what you got wrong, on a schedule built to make it stick.",
    icon: <BookIcon className="size-5" />,
  },
  {
    title: "In-lesson reinforcement",
    description:
      "Miss a question and a quick extra practice question on the same concept shows up right there — not just later in review.",
    icon: <HeartIcon className="size-5" />,
  },
  {
    title: "Weakness tracking",
    description:
      "See exactly what you're still working on versus what you've mastered, tracked automatically from lessons and conversations.",
    icon: <TrophyIcon className="size-5" />,
  },
  {
    title: "Save any word",
    description:
      "Save a word you don't know and get its meaning plus a practice question. Saved words come back in your review.",
    icon: <BookIcon className="size-5" />,
  },
  {
    title: "Explain it in my language",
    description:
      "Stuck on a mistake or a word? Ask for an explanation in the language you speak best.",
    icon: <MicIcon className="size-5" />,
  },
];

const SOCIAL = [
  {
    title: "Gamification",
    description:
      "XP, streaks, streak freezes and five hearts. A lost heart comes back every 30 minutes, a perfect score on a lesson you haven't aced yet earns one back, and every seventh streak day refills them all.",
    icon: <FlameIcon className="size-5" />,
  },
  {
    title: "Leagues",
    description: "Five league tiers, with global, friends and country leaderboards.",
    icon: <TrophyIcon className="size-5" />,
  },
  {
    title: "Friends",
    description: "Invite friends, see their progress, and cheer each other on.",
    icon: <UsersIcon className="size-5" />,
  },
  {
    title: "Themes",
    description: "Royal, with a night look that follows your device, or Meadow: your pick follows you to every device.",
    icon: <PaletteIcon className="size-5" />,
  },
];

const DIFFERENTIATORS = [
  {
    title: "Bite-size, not marathon",
    description: "Lessons of a few minutes, designed to fit into an actual day, not a study session.",
  },
  {
    title: "Real conversation, not just flashcards",
    description: "Voice or text roleplay with a language partner that adapts to you.",
  },
  {
    title: "It knows what you're stuck on",
    description: "Weakness tracking feeds review automatically — you don't have to notice it yourself.",
  },
  {
    title: "Your account, your control",
    description:
      "Delete your account and export your data yourself, in-app, any time — plus block and report tools on every social feature.",
  },
];

export default function FeaturesPage() {
  return (
    <main>
      <ContentSection
        eyebrow="Curriculum"
        title="A real CEFR-leveled curriculum, not a gimmick"
        level="h1"
        visual={<LessonMockup />}
      >
        {/* Cards are h2 here, not the FeatureGrid default h3 -- this section's
            own title is h1, so its direct children must be h2 to avoid
            skipping a level (axe's heading-order rule). */}
        <FeatureGrid items={CURRICULUM} headingLevel="h2" />
      </ContentSection>
      <ContentSection
        eyebrow="Practice"
        title="AI conversation practice and spaced repetition"
        tone="royal"
        visual={<ConversationMockup />}
      >
        <FeatureGrid items={PRACTICE} tone="royal" />
      </ContentSection>
      <ContentSection
        eyebrow="Stay motivated"
        title="Gamification that respects your time"
        visual={<GamificationMockup />}
      >
        <FeatureGrid items={SOCIAL} />
      </ContentSection>
      <ContentSection
        eyebrow="Compete"
        title="Teams, duels, and a real season ladder"
        tone="royal"
        visual={<CompeteMockup />}
        id="compete"
      >
        <FeatureGrid items={COMPETE_FEATURES} tone="royal" />
      </ContentSection>
      <ContentSection
        eyebrow="Listen"
        title="Language learning for your headphones"
        visual={<ListenMockup />}
        id="listen"
      >
        <FeatureGrid items={LISTEN_FEATURES} />
      </ContentSection>
      <ContentSection eyebrow="Why Alphonso" title="Not another flashcard app">
        <div className="grid gap-8 sm:grid-cols-3">
          {DIFFERENTIATORS.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{item.description}</p>
            </div>
          ))}
        </div>
      </ContentSection>
    </main>
  );
}
