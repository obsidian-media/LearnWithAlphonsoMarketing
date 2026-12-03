"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EASE_ENTER } from "@/lib/motion";

export type CallLine = { who: "him" | "me"; lang?: string; text: ReactNode };

/** Seconds between one line landing and the next. Hector "types" before each of his lines. */
const GAP = 1.1;
const TYPING = 0.7;

/**
 * "still": the whole call is shown (server render, no script, "reduce motion", or already on screen at load).
 * "waiting": hidden after hydration, below the fold, until it scrolls into view.
 * "playing": the lines land one by one.
 */
type Phase = "still" | "waiting" | "playing";

/**
 * The example call plays out like a chat when it scrolls into view: each bubble lands in turn, and Hector's
 * show a typing indicator first. The server renders the call fully visible and the first browser render
 * matches it; only after hydration, and only if the call is still below the fold and motion is allowed, are the
 * lines hidden to be played. So without script, or if hydration fails, the call simply reads as text.
 */
export function HectorCall({ lines }: { lines: CallLine[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("still");

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || phase !== "still") return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    setPhase("waiting");
    // Only the first decision matters: once waiting or playing, the call never goes back to still.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  useEffect(() => {
    if (seen && phase === "waiting") setPhase("playing");
  }, [seen, phase]);

  const snap = { duration: 0 };

  return (
    <div className="call" aria-label="Example call" ref={ref}>
      <span className="over">Example call</span>
      {lines.map((line, i) => {
        const at = i * GAP;
        const him = line.who === "him";
        const shown = phase !== "waiting";
        return (
          <motion.p
            key={i}
            className={`msg ${line.who}`}
            lang={line.lang}
            initial={false}
            animate={shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={
              phase === "playing" ? { delay: at, duration: 0.42, ease: EASE_ENTER } : snap
            }
            style={{ transformOrigin: him ? "0% 100%" : "100% 100%" }}
          >
            {him && (
              <motion.span
                className="typing"
                aria-hidden="true"
                initial={false}
                animate={{ opacity: phase === "waiting" ? 1 : 0 }}
                transition={phase === "playing" ? { delay: at + TYPING, duration: 0.15 } : snap}
              >
                <i />
                <i />
                <i />
              </motion.span>
            )}
            <motion.span
              initial={false}
              animate={{ opacity: him && phase === "waiting" ? 0 : 1 }}
              transition={
                phase === "playing" && him ? { delay: at + TYPING, duration: 0.25 } : snap
              }
            >
              {line.text}
            </motion.span>
          </motion.p>
        );
      })}
    </div>
  );
}
