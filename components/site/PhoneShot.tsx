import { getImageProps } from "next/image";
import type { Screen } from "@/lib/site-art";

/**
 * A real app screenshot that follows the visitor's colour scheme: the dark capture under
 * "prefers-color-scheme: dark", the light one otherwise. Screens with no dark capture show the light one.
 * Rendered as <picture>, so the browser downloads only the one it shows.
 */
export function PhoneShot({
  shot,
  sizes,
  decorative = false,
}: {
  shot: Screen;
  sizes: string;
  decorative?: boolean;
}) {
  const common = { alt: decorative ? "" : shot.alt, width: 780, height: 1688, sizes };
  const { props: light } = getImageProps({ ...common, src: shot.light });
  const dark = shot.dark ? getImageProps({ ...common, src: shot.dark }).props.srcSet : null;
  return (
    <picture>
      {dark && <source media="(prefers-color-scheme: dark)" srcSet={dark} sizes={sizes} />}
      <img {...light} alt={common.alt} />
    </picture>
  );
}
