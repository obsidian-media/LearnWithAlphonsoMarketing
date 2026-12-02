import { SectionHeading } from "./SectionHeading";

const FAQS = [
  {
    q: "Is Learn with Alphonso free?",
    a: "Yes. The full curriculum, AI conversation practice (12 roleplay scenarios, with a daily limit), spaced repetition review, the Listen library and gamification are free.",
  },
  {
    q: "What is Alphonso Pro?",
    a: "An optional upgrade in the web app. It adds Hector, your Personal AI Tutor for voice conversation practice, who remembers your level and weak spots between sessions, plus unlimited hearts and several rehearsals at once. You see the price in your own currency before you pay.",
  },
  {
    q: "What languages can I learn?",
    a: "English, French, and Spanish, each with a full curriculum from A1 (beginner) to C1 (advanced).",
  },
  {
    q: "Is there an iPhone app?",
    a: "An iPhone beta is open through TestFlight, free to join. The web app works on any device today with no download. Android is planned for later.",
  },
  {
    q: "Do I need an account?",
    a: "Yes, a free one. Sign up with your email or with Google (on iPhone you can also use Sign in with Apple), then take the level test and start your first lesson.",
  },
  {
    q: "Is the AI chat optional? What does it send?",
    a: "AI features run only after you allow them, and you can turn them off any time. When on, the text of your conversations and written answers goes to Anthropic's Claude, through OpenRouter, for replies and grading, and Deepgram turns your voice recordings into text and reads replies aloud. None of them trains models on it. Lessons, review and the level test keep working with AI off. The app is rated 13+. See the Privacy Policy for the full list.",
  },
  {
    q: "How does the spaced repetition review work?",
    a: "An SM-2-style algorithm resurfaces exactly what you got wrong, timed to show up right before you'd forget it — not on a fixed schedule.",
  },
  {
    q: "Can I delete my account and my data?",
    a: "Yes — account deletion and a full data export are both available directly in the app, no support ticket required.",
  },
];

function jsonLdScript(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function FAQ() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section className="bg-cream px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Questions people actually ask" />
        {/* Native <details> accordion: works without JavaScript, keyboard and screen-reader friendly,
            and the answers stay in the HTML (and in the FAQPage JSON-LD below) for search engines. */}
        <div className="mt-10 space-y-3">
          {FAQS.map(({ q, a }, index) => (
            <details
              key={q}
              open={index === 0}
              className="faq-item group rounded-3xl border border-ink/8 bg-white transition-shadow open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl p-5 font-display text-lg font-semibold text-ink sm:p-6">
                <span>{q}</span>
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-cream text-coral-deep transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-ink-soft sm:px-6 sm:pb-6">{a}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
    </section>
  );
}
