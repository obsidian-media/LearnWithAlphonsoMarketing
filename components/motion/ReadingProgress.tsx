"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** A thin bar along the top of a blog post that fills as you read. Decorative: the scrollbar says the same. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return <motion.div className="read-progress" aria-hidden="true" style={{ scaleX }} />;
}
