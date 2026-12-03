"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { useFinePointer } from "./useFinePointer";

/**
 * A layer that slides from `from` to `to` pixels (vertically) while it crosses the screen. Used for depth, as
 * in the lesson phones. It is a wrapper, so the element inside keeps its own CSS transform (a phone's tilt).
 * It only moves with a real mouse; on touch screens and under "reduce motion" it stays put.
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
  const fine = useFinePointer();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [from, to]);
  return (
    <motion.div ref={ref} className={className} style={fine && !reduce ? { ...style, y } : style}>
      {children}
    </motion.div>
  );
}
