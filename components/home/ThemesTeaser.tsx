"use client";

import { useState } from "react";
import { ContentSection } from "../shared/ContentSection";

// The app's two themes and Royal's night look, with the exact --c-* token values from the app's
// design system (LearnWithAlphonso src/styles/ds-tokens.generated.css, 2026-12-02). The app retired
// every other theme on 2026-11-16; the claims guard keeps their names off this site.
// Text pairs used here (ink on surface, onAction on action) are the app's own pairs.
const LOOKS = [
  {
    name: "Royal",
    note: "Navy and gold, the default.",
    surface: "#FBF6EC",
    card: "#FFFFFF",
    ink: "#141B3D",
    action: "#E6A72A",
    onAction: "#141B3D",
  },
  {
    name: "Royal night",
    note: "Follows your device's dark mode.",
    surface: "#0E1330",
    card: "#161C40",
    ink: "#ECE7F5",
    action: "#F0B43C",
    onAction: "#141B3D",
  },
  {
    name: "Meadow",
    note: "Calm greens, always light.",
    surface: "#F5F0E8",
    card: "#FFFFFF",
    ink: "#112418",
    action: "#2F6243",
    onAction: "#FFFFFF",
  },
];

export function ThemesTeaser() {
  const [selected, setSelected] = useState(0);
  const look = LOOKS[selected];

  return (
    <ContentSection
      eyebrow="Make it yours"
      title="Two themes, one you"
      description="Royal or Meadow, and Royal has a night look that follows your device. Your pick syncs across devices. Try one below."
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="grid grid-cols-3 gap-3 self-start sm:gap-4" role="group" aria-label="Pick a look">
          {LOOKS.map((t, index) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={index === selected}
              className={`overflow-hidden rounded-3xl border bg-white text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                index === selected ? "border-coral ring-2 ring-coral" : "border-ink/8 hover:border-ink/20"
              }`}
            >
              <div
                className="h-16 sm:h-20"
                style={{ background: `linear-gradient(to bottom right, ${t.surface} 45%, ${t.action})` }}
              />
              <p className="p-3 text-sm font-display font-semibold text-ink">{t.name}</p>
            </button>
          ))}
        </div>

        <div
          className="rounded-3xl border border-ink/8 p-5 transition-colors duration-300"
          style={{ backgroundColor: look.surface, color: look.ink }}
          aria-live="polite"
        >
          <p className="text-xs font-bold uppercase tracking-[0.15em]">{look.name}</p>
          <p className="mt-1 text-sm">{look.note}</p>
          <div
            className="mt-4 rounded-2xl p-4 shadow-sm transition-colors duration-300"
            style={{ backgroundColor: look.card }}
          >
            <p className="font-display text-lg font-semibold">She ___ the door quietly last night.</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-semibold">
              {["closed", "closes"].map((option) => (
                <span
                  key={option}
                  className="rounded-xl border px-3 py-2 text-center"
                  style={{ borderColor: `${look.ink}33` }}
                >
                  {option}
                </span>
              ))}
            </div>
            <span
              className="mt-4 block rounded-full px-4 py-2 text-center text-sm font-bold transition-colors duration-300"
              style={{ backgroundColor: look.action, color: look.onAction }}
            >
              Check
            </span>
          </div>
        </div>
      </div>
    </ContentSection>
  );
}
