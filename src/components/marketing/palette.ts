/**
 * The marketing site's fixed two-colour system. globals.css (.mk) uses the same values;
 * tests/unit/marketing-contrast.test.ts keeps every text pairing at WCAG AA.
 */
export const INK = "#0A0B0F";
export const BONE = "#EEECE6";
/** The only accent: dots, rules, active states, the converged wave line. */
export const SIGNAL = "#2E37FF";
/** Focus ring on ink, where pure signal falls under 3:1. */
export const SIGNAL_SOFT = "#7A80FF";
/** Secondary text is the section foreground at this opacity (.mk-muted). */
export const MUTED_ALPHA = 0.68;
/** Stronger secondary text for step descriptions that must read at rest (.mk-secondary). */
export const SECONDARY_ALPHA = 0.8;
/** Scroll-lit words at rest: display text (large, 3:1 target) and the /about statements. */
export const LIT_MIN_DISPLAY = 0.25;
export const LIT_MIN_STATEMENT = 0.45;
