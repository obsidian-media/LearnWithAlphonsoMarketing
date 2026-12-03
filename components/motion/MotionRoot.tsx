"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Every framer-motion animation on the site follows the visitor's "reduce motion" setting: transforms are
 * skipped and only opacity changes remain. Components that bind motion values to scroll or the pointer check
 * useReducedMotion() themselves, because MotionConfig does not cover those.
 */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
