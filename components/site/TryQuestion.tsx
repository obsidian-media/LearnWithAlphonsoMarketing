"use client";

import { AnimatePresence, motion, useAnimate, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { APP_FACTS } from "@/lib/app-facts.generated";
import { EASE_ENTER, WOBBLE_S } from "@/lib/motion";
import { Icon } from "./Icon";

/** The little burst behind a right answer: a ring of dots in the site's own colours. */
const BURST = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  const d = 70 + (i % 3) * 22;
  return { x: Math.cos(a) * d, y: Math.sin(a) * d * 0.7, c: i % 3 };
});

/** A real question from the app's course (design/app-picks.json), answered the way the app does it. */
export function TryQuestion() {
  const q = APP_FACTS.demoQuestion;
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduce = useReducedMotion();
  const running = useRef<{ cancel: () => void } | null>(null);

  const reset = () => {
    // Stop a wobble or pop still running, then hand the options' transform back to CSS (their press effect).
    running.current?.cancel();
    running.current = null;
    scope.current?.querySelectorAll<HTMLElement>(".opt").forEach((el) => (el.style.transform = ""));
    setPicked(null);
    setChecked(false);
  };
  const right = checked && picked === q.answer;

  const check = () => {
    setChecked(true);
    if (reduce || picked === null) return;
    const el = `[data-opt="${picked}"]`;
    // The same feedback as the app: a wrong answer wobbles, a right one pops.
    if (picked === q.answer) {
      running.current = animate(el, { scale: [1, 1.04, 1] }, { duration: 0.35, ease: EASE_ENTER });
    } else {
      running.current = animate(el, { x: [0, -9, 9, -6, 6, -2, 0] }, { duration: WOBBLE_S * 1.4 });
    }
  };

  return (
    <div className="q-card rv" ref={scope}>
      <div className="q-ask">
        <span className="play" aria-hidden="true">
          <Icon name="speaker" />
        </span>
        <div>
          <span className="over">Alphonso asks</span>
          <div className="t" id="try-q-prompt">
            {q.prompt}
          </div>
        </div>
      </div>
      <div role="group" aria-labelledby="try-q-prompt">
        {q.choices.map((choice, i) => {
          const state = checked ? (i === q.answer ? " right" : i === picked ? " wrong" : "") : "";
          // After Check, the result is said in words too, not only by colour.
          const said = checked
            ? i === q.answer
              ? i === picked
                ? "your answer, correct"
                : "correct answer"
              : i === picked
                ? "your answer, not correct"
                : ""
            : "";
          return (
            <button
              key={choice}
              type="button"
              data-opt={i}
              className={`opt${state}`}
              aria-pressed={picked === i}
              // aria-disabled, not disabled: the options stay reachable so their result can be read back.
              aria-disabled={checked || undefined}
              onClick={() => !checked && setPicked(i)}
            >
              <span className="k">{i + 1}</span>
              {choice}
              {said && <span className="sr-only">, {said}</span>}
            </button>
          );
        })}
      </div>
      <div role="status" aria-live="polite" className="verdict-slot">
        <AnimatePresence initial={false}>
          {checked && (
            <motion.div
              key={right ? "ok" : "no"}
              className={`verdict ${right ? "ok" : "no"}`}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.32, ease: EASE_ENTER }}
            >
              <b>{right ? "Nice one." : "Not quite."}</b>
              {q.explanation}
            </motion.div>
          )}
        </AnimatePresence>
        {right && !reduce && (
          <span className="burst" aria-hidden="true">
            {BURST.map((p, i) => (
              <motion.i
                key={i}
                className={`c${p.c}`}
                initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                animate={{ x: p.x, y: p.y, scale: 1, opacity: 0 }}
                transition={{ duration: 0.75, ease: EASE_ENTER, delay: (i % 4) * 0.02 }}
              />
            ))}
          </span>
        )}
      </div>
      <button
        type="button"
        className="btn btn-primary check"
        disabled={picked === null}
        onClick={() => (checked ? reset() : check())}
      >
        {checked ? "Try again" : "Check"}
      </button>
    </div>
  );
}
