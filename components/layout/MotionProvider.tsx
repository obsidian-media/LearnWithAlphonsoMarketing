"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Honors the visitor's "reduce motion" setting for every Framer Motion animation on the site
 * (the floating mascot, the hero glows, section entrances). CSS transitions are handled in globals.css.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
