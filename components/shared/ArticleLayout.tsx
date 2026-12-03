import type { ReactNode } from "react";
import Link from "next/link";
import { StartLearning } from "@/components/site/Buttons";
import { LESSONS_TOTAL, LEVEL_RANGE, courseList } from "@/lib/facts";
import { readNext } from "@/lib/posts";
import { ReadingProgress } from "@/components/motion/ReadingProgress";

type ArticleLayoutProps = {
  /** The post's URL segment: names the sign-up button (utm_content) and picks the posts to read next. */
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  children: ReactNode;
};

const DATE = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});
function formatDate(iso: string) {
  return DATE.format(new Date(`${iso}T00:00:00Z`));
}

function jsonLdScript(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function ArticleLayout({
  slug,
  title,
  description,
  datePublished,
  children,
}: ArticleLayoutProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    author: { "@type": "Organization", name: "Obsidian Media" },
  };

  return (
    <main>
      <ReadingProgress />
      <article className="wrap article">
        <header className="ph-head">
          <span className="over">
            <time dateTime={datePublished}>{formatDate(datePublished)}</time>
          </span>
          <h1 className="d2">{title}</h1>
          <p className="lede">{description}</p>
        </header>
        <div className="article-body">{children}</div>
        <aside className="cell article-end" aria-labelledby="article-end-title">
          <h2 className="d3" id="article-end-title">
            Learn {courseList("or")}, free.
          </h2>
          <p className="body">
            {LESSONS_TOTAL} short lessons from {LEVEL_RANGE}, a free level test and a daily review.
          </p>
          <div>
            <StartLearning slot={`blog-${slug}`} />
          </div>
        </aside>
        <nav className="read-next" aria-label="Read next">
          <h2 className="over">Read next</h2>
          <ul className="post-list">
            {readNext(slug).map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="cell post-card">
                  <h3 className="d3">{p.title}</h3>
                  <p className="body">{p.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
    </main>
  );
}
