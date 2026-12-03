"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { EASE_OUT } from "@/lib/motion";

const fmt = new Intl.NumberFormat("en");

/**
 * Counts a figure like "1,800+" up from zero the first time it scrolls into view. The server renders the real
 * value, so without script, for search engines and under "reduce motion" the figure is simply there. Screen
 * readers get the real value once, from the hidden copy; the counting digits are hidden from them.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const m = /^(\D*)([\d,]+)(\D*)$/.exec(value);
  const target = m ? Number(m[2]!.replace(/,/g, "")) : NaN;
  const armed = useRef(false);

  // Before it is seen, show zero, unless it is already on screen (then counting would flash).
  useEffect(() => {
    const el = ref.current;
    if (!el || !m || reduce || Number.isNaN(target)) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    el.textContent = `${m[1]}0${m[3]}`;
    armed.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!seen || !el || !m || !armed.current) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: EASE_OUT,
      onUpdate: (v) => {
        el.textContent = `${m[1]}${fmt.format(Math.round(v))}${m[3]}`;
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" ref={ref}>
        {value}
      </span>
    </span>
  );
}
