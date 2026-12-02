import type { Metadata } from "next";
import { LESSONS_TOTAL, LEVEL_RANGE, courseList } from "./facts";

/**
 * Per-page metadata. Next.js does not merge a page's metadata into the layout's openGraph/twitter objects, so
 * without this every shared link previewed the home page's title. Each page passes its own path, which also
 * becomes its canonical URL (resolved against metadataBase in app/layout.tsx), so ?utm and other variants of a
 * URL point search engines at one address after the move to get.learnwithalphonso.com.
 */
export const SITE_NAME = "Learn With Alphonso";

/** Roughly where search results truncate a title. */
export const TITLE_MAX = 60;

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Alphonso the llama, in a navy and gold robe and blue sunglasses, in his study",
};

export const HOME_TITLE = `${SITE_NAME}: Learn ${courseList()}`;
export const HOME_DESCRIPTION = `Learn ${courseList("or")} in a few minutes a day. ${LESSONS_TOTAL} short lessons, a free level test (${LEVEL_RANGE}) and a daily review of the words you are about to forget. Free on the web, iPhone beta open.`;

export function pageMetadata({
  path,
  title,
  description,
  home = false,
}: {
  /** The page's own path, e.g. "/pricing" ("/" for home). */
  path: string;
  title: string;
  description: string;
  /** The home page uses its title as is, without the "| Learn With Alphonso" template. */
  home?: boolean;
}): Metadata {
  // Search results cut titles at about 60 characters. A title that would overflow with the site name appended
  // is used on its own, so the words that describe the page are the ones that show.
  const branded = `${title} | ${SITE_NAME}`;
  const standalone = home || branded.length > TITLE_MAX;
  const shareTitle = standalone ? title : branded;
  return {
    title: standalone ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
