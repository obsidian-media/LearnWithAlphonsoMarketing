import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Icon } from "@/components/site/Icon";
import { POSTS } from "@/lib/posts";

const DESCRIPTION = "Guides on language learning, spaced repetition, and the CEFR scale.";

export const metadata: Metadata = pageMetadata({
  path: "/blog",
  title: "Blog",
  description: DESCRIPTION,
});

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
