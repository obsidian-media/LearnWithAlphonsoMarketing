import type { Metadata } from "next";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from "@/lib/seo";
import {
  AroundTheLesson,
  Closing,
  HectorBand,
  HomeHero,
  LessonSection,
  RoomsMarquee,
  TrySection,
} from "@/components/site/home";
import { Faq } from "@/components/site/Faq";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  home: true,
});

export default function Home() {
  return (
    <main>
      <HomeHero />
      <TrySection />
      <LessonSection />
      <RoomsMarquee />
      <AroundTheLesson />
      <HectorBand />
      <Faq />
      <Closing />
    </main>
  );
}
