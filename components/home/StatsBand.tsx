import { AnimatedCounter } from "../shared/AnimatedCounter";

// Owner decision 2026-12-02: the lesson count is "1,800+" everywhere, never an exact total, so a
// content change in the app never makes the site wrong. Checked against the app's curriculum on
// 2026-12-02 (still above 1,800). app/claims-guard.test.ts fails the build on an exact count.
const STATS = [
  { value: 1800, suffix: "+", unit: "short lessons" },
  { value: 3, unit: "languages" },
  { value: 5, unit: "CEFR levels, A1–C1" },
];

export function StatsBand() {
  return (
    <section className="bg-cream px-6 py-6">
      {/* A floating rotated card instead of a full-bleed rectangle -- the
          flat navy strip was the single most "generic SaaS template" moment
          on the page. */}
      <div className="mx-auto max-w-4xl -rotate-1 rounded-[2.5rem] bg-royal px-6 py-14 shadow-2xl sm:px-10">
        <div className="grid gap-10 rotate-1 text-center sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.unit} className="flex flex-col items-center">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} unit={stat.unit} tone="white" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
