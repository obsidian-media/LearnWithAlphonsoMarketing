import type { ReactNode } from "react";

type ArticleLayoutProps = {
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

export function ArticleLayout({ title, description, datePublished, children }: ArticleLayoutProps) {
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
      <article className="wrap article">
        <header className="ph-head">
          <span className="over">
            <time dateTime={datePublished}>{formatDate(datePublished)}</time>
          </span>
          <h1 className="d2">{title}</h1>
          <p className="lede">{description}</p>
        </header>
        <div className="article-body">{children}</div>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
    </main>
  );
}
