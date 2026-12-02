"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { CTAButton } from "../shared/CTAButton";
import { START_LEARNING_URL } from "@/lib/links";

type Question = {
  /** Lesson id in the app's curriculum, so anyone can check the item is real. */
  lessonId: string;
  level: string;
  unit: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
};

type Course = { id: "en" | "fr" | "es"; label: string; questions: Question[] };

// Real multiple-choice items, copied word for word (prompt, choices in their stored order, answer and
// explanation) from the app's curriculum (LearnWithAlphonso, getCourse(), 2026-12-02). The home page
// promises "an actual question from the course", so never invent one here: copy a new item instead.
const COURSES: Course[] = [
  {
    id: "en",
    label: "English",
    questions: [
      {
        lessonId: "a1p6l1",
        level: "A1",
        unit: "Questions",
        prompt: "___ is that woman? My teacher.",
        options: ["Who", "How", "What", "When"],
        answer: "Who",
        explanation: "The answer \"My teacher\" names a person, so the question uses \"Who\".",
      },
      {
        lessonId: "a2p2l4",
        level: "A2",
        unit: "Talking About the Past",
        prompt: "She ___ the door quietly last night.",
        options: ["closed", "close", "closes", "closing"],
        answer: "closed",
        explanation:
          "\"closed\" is the past simple form needed because \"last night\" shows the action is finished; \"close\" or \"closes\" are present forms.",
      },
    ],
  },
  {
    id: "fr",
    label: "French",
    questions: [
      {
        lessonId: "fra2p1l1",
        level: "A2",
        unit: "Common Verbs (je form)",
        prompt: "Je ___ (parler) français.",
        options: ["parle", "parles", "parlent", "parlez"],
        answer: "parle",
        explanation:
          "The subject \"je\" takes the -e ending for regular -er verbs, so parler becomes \"parle\"; \"parles\", \"parlent\" and \"parlez\" belong to tu, ils and vous.",
      },
      {
        lessonId: "fra2p7l1",
        level: "A2",
        unit: "Aller + Infinitive (Near Future)",
        prompt: "Il ___ (aller) étudier ce soir.",
        options: ["va", "vont", "allez", "allons"],
        answer: "va",
        explanation:
          "The singular subject \"Il\" takes \"va\" (il va), followed by the infinitive \"étudier\" to express the near future.",
      },
    ],
  },
  {
    id: "es",
    label: "Spanish",
    questions: [
      {
        lessonId: "esa1p5l1",
        level: "A1",
        unit: "Common Verbs (yo form)",
        prompt: "Yo ___ (comer) una manzana.",
        options: ["come", "comemos", "como", "comes"],
        answer: "como",
        explanation:
          "With \"Yo\", regular -er verbs like comer take the ending -o, giving \"como\"; \"comes\" is tú, \"come\" is he/she and \"comemos\" is we.",
      },
      {
        lessonId: "esa2p17l1",
        level: "A2",
        unit: "Possessive Adjectives",
        prompt: "Esa es ___ (her) mochila.",
        options: ["mi", "mis", "su", "nuestra"],
        answer: "su",
        explanation:
          "'Her' before the singular noun \"mochila\" is \"su\"; \"mi\" means 'my', \"mis\" is plural and \"nuestra\" means 'our'.",
      },
    ],
  },
];

export function LessonDemo() {
  const [courseIndex, setCourseIndex] = useState(0);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const course = COURSES[courseIndex];
  const question = course.questions[index];
  const isLast = index === course.questions.length - 1;
  const isCorrect = selected === question.answer;

  function pickCourse(i: number) {
    setCourseIndex(i);
    setIndex(0);
    setSelected(null);
  }

  function handleSelect(option: string) {
    if (selected) return;
    setSelected(option);
  }

  function handleNext() {
    setSelected(null);
    setIndex((i) => (i + 1) % course.questions.length);
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-[2rem] border border-ink/8 bg-white p-6 shadow-xl sm:p-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image
            src="/mascot/alphonso-icon.png"
            alt=""
            width={28}
            height={28}
            className="rounded-lg"
          />
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-ink-soft">
            Try a real question
          </span>
        </div>
        <div className="flex gap-1.5" aria-hidden="true">
          {course.questions.map((q, i) => (
            <span
              key={q.lessonId}
              className={`size-1.5 rounded-full ${i === index ? "bg-coral" : "bg-ink/10"}`}
            />
          ))}
        </div>
      </div>

      <div
        className="mt-5 grid grid-cols-3 gap-1 rounded-full bg-cream p-1"
        role="group"
        aria-label="Choose a course"
      >
        {COURSES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => pickCourse(i)}
            aria-pressed={i === courseIndex}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
              i === courseIndex ? "bg-white text-ink shadow-sm" : "text-ink-soft hover:text-ink"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* No AnimatePresence/exit here on purpose: mode="wait" would hold the
          new question unmounted until the old one's exit transition
          finishes -- a real dead gap for users and a source of test
          flakiness. The key-based remount alone still replays the
          initial->animate enter transition on every question change. */}
      <motion.div
        key={`${course.id}-${index}`}
        initial={{ x: 12 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="mt-5 text-xs font-semibold text-ink-soft">
          {course.label} · {question.level} · {question.unit}
        </p>
        <p className="mt-2 font-display text-xl font-semibold text-ink">{question.prompt}</p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {question.options.map((option) => {
            const isSelected = selected === option;
            const showCorrect = selected && option === question.answer;
            const showWrong = isSelected && option !== question.answer;
            return (
              <button
                key={option}
                type="button"
                onClick={() => handleSelect(option)}
                disabled={!!selected}
                className={`rounded-2xl border-2 px-4 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal disabled:cursor-default ${
                  showCorrect
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : showWrong
                      ? "border-rose-400 bg-rose-50 text-rose-600"
                      : "border-ink/10 text-ink hover:border-coral/50 hover:bg-cream disabled:opacity-60"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ y: 8 }}
              animate={{ y: 0 }}
              role="status"
              className={`mt-5 rounded-2xl px-4 py-3 text-sm ${
                isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-700"
              }`}
            >
              <p className="font-semibold">
                {isCorrect
                  ? "🦙 That's right, nicely done!"
                  : `🦙 Not quite. The correct answer is "${question.answer}".`}
              </p>
              <p className="mt-1">{question.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="mt-6">
        {selected ? (
          isLast ? (
            <CTAButton
              href={START_LEARNING_URL}
              external
              className="w-full"
              trackEvent="lesson_demo_start_click"
            >
              Start real lessons free
            </CTAButton>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="w-full rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            >
              Next question
            </button>
          )
        ) : (
          <p className="text-center text-xs text-ink-soft">
            Pick an answer. You get the same explanation the app gives.
          </p>
        )}
      </div>
    </div>
  );
}
