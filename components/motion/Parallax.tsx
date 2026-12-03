"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";

/**
 * A layer that slides from `from` to `to` pixels (vertically) while it crosses the screen. Used for depth, as
 * in the lesson phones. It is a wrapper, so the element inside keeps its own CSS transform (a phone's tilt).
 * Under "reduce motion" it stays put.
 */
export function Parallax({
  from,
  to,
  className,
  style,
  children,
}: {
  from: number;
  to: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [from, to]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? style : { ...style, y }}>
      {children}
    </motion.div>
  );
}
