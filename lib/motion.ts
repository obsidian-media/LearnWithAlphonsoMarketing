/**
 * Motion values for framer-motion. The durations and curves mirror the app's own motion tokens in
 * app/ds-tokens.generated.css (--ds-ease-sheet, --ds-duration-wobble, --ds-duration-count-up...), so the site
 * moves like the app. framer-motion needs numbers, not CSS variables, hence the copy here.
 */
export const EASE_SHEET = [0.32, 0.72, 0, 1] as const;
export const EASE_OUT = [0.2, 0.8, 0.2, 1] as const;
export const EASE_ENTER = [0.22, 1, 0.36, 1] as const;

/** --ds-duration-wobble, in seconds. */
export const WOBBLE_S = 0.3;
/** --ds-duration-sheet-web, in seconds. */
export const SHEET_S = 0.38;

/** A soft spring for things that follow the pointer. */
export const FOLLOW_SPRING = { stiffness: 120, damping: 20, mass: 0.6 } as const;
/** A quick spring for small pops (a right answer, a chat bubble landing). */
export const POP_SPRING = { type: "spring", stiffness: 520, damping: 24 } as const;
