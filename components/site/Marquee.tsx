"use client";

import { useState, type ReactNode } from "react";

/**
 * The scrolling row of rooms. It moves on its own, so it has a visible Pause control (WCAG 2.2.2), and it also
 * stops on hover and on keyboard focus. Under "reduce motion" it never moves (site.css).
 */
export function Marquee({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div className="marquee-toggle">
        <button type="button" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          {paused ? "Play the rooms" : "Pause the rooms"}
        </button>
      </div>
      <div className={paused ? "marquee paused" : "marquee"}>
        <div className="track">{children}</div>
      </div>
    </>
  );
}
