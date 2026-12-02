import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Icon } from "@/components/site/Icon";
import { LEVEL_RANGE } from "@/lib/facts";

const DESCRIPTION = "Guides on language learning, spaced repetition, and the CEFR scale.";

export const metadata: Metadata = pageMetadata({
  path: "/blog",
  title: "Blog",
  description: DESCRIPTION,
});

const POSTS = [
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

export default function BlogIndexPage() {
  return (
    <main>
      <section className="wrap ph-head">
        <h1 className="d1">Blog</h1>
        <p className="lede">{DESCRIPTION}</p>
      </section>
      <section className="wrap ph-body">
        <ul className="post-list">
          {POSTS.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="cell post-card">
                <h2 className="d3">{post.title}</h2>
                <p className="body">{post.description}</p>
                <span className="read" aria-hidden="true">
                  Read <Icon name="chevron" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
