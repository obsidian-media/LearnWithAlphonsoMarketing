"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { EASE_ENTER } from "@/lib/motion";

export type CallLine = { who: "him" | "me"; lang?: string; text: ReactNode };

/** Seconds between one line landing and the next. Hector "types" before each of his lines. */
const GAP = 1.1;
const TYPING = 0.7;

/**
 * The example call plays out like a chat when it scrolls into view: each bubble lands in turn, and Hector's
 * show a typing indicator first. Every bubble is in the page from the start (it only fades in), so the text is
 * there for screen readers and search, and nothing below it moves. Under "reduce motion" it is shown at once.
 */
export function HectorCall({ lines }: { lines: CallLine[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const show = seen || !!reduce;

  return (
    <div className="call" aria-label="Example call" ref={ref}>
      <span className="over">Example call</span>
      {lines.map((line, i) => {
        const at = reduce ? 0 : i * GAP;
        const typing = line.who === "him" && !reduce;
        return (
          <motion.p
            key={i}
            className={`msg ${line.who}`}
            lang={line.lang}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={show ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ delay: at, duration: 0.42, ease: EASE_ENTER }}
            style={{ transformOrigin: line.who === "him" ? "0% 100%" : "100% 100%" }}
          >
            {typing && (
              <motion.span
                className="typing"
                aria-hidden="true"
                initial={{ opacity: 1 }}
                animate={show ? { opacity: 0 } : undefined}
                transition={{ delay: at + TYPING, duration: 0.15 }}
              >
                <i />
                <i />
                <i />
              </motion.span>
            )}
            <motion.span
              initial={{ opacity: typing ? 0 : 1 }}
              animate={show ? { opacity: 1 } : undefined}
              transition={{ delay: typing ? at + TYPING : 0, duration: 0.25 }}
            >
              {line.text}
            </motion.span>
          </motion.p>
        );
      })}
    </div>
  );
}
