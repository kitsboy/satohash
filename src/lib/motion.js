// SECTION: Motion Tokens — Apple-grade shared motion system
// TAG: motion, tokens, easing, spring, duration, animation
// DESCRIPTION: One curve set, one spring set, one duration set for the whole
//   site (satohash.io). Components import from here — never a bespoke
//   cubic-bezier() per component. Mirrors references/motion-tokens.md from the
//   `design/apple-grade-ui-motion` family skill and the giveabit pilot. This is
//   a JS project (no TS), so tokens are plain JS + JSDoc.

export const ease = {
  /** Entrances, reveals — bright in, soft settle. Same as --ease-out-expo. */
  out: [0.16, 1, 0.3, 1],
  /** Layout changes — in and out with intention. Same as --ease-in-out-quart. */
  inOut: [0.76, 0, 0.24, 1],
  /** Subtle UI state — barely there. Same as --ease-standard. */
  standard: [0.4, 0, 0.2, 1],
  /** Small pops, toggles — overshoot. Same as --ease-spring-soft. */
  springSoft: [0.34, 1.56, 0.64, 1]
}

/** Cubic-bezier() string helper — for Web Animations / canvas / NumberFlow. */
export const bezier = (e) => `cubic-bezier(${e.join(',')})`

export const spring = {
  /** Layout shifts that should settle gently into place. */
  soft: { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 },
  /** Tactile, quick micro-interactions (cards, buttons in motion). */
  snappy: { type: 'spring', stiffness: 420, damping: 30, mass: 0.8 },
  /** Larger layout shifts / sections that should glide. */
  settle: { type: 'spring', stiffness: 180, damping: 24, mass: 1 }
}

export const dur = {
  /** Hover / press — never above 200ms. */
  instant: 0.12,
  fast: 0.18,
  base: 0.24,
  slow: 0.42,
  /** Hero entrances only — up to 700ms. */
  hero: 0.7
}

/** NumberFlow Web-Animations resolve happens client-side; these give the roll
 *  the same feel as our CSS tokens. Durations in ms (WAAPI). */
export const numberFlowTiming = {
  transform: { duration: Math.round(dur.slow * 1000), easing: bezier(ease.out) },
  opacity: { duration: Math.round(dur.fast * 1000), easing: bezier(ease.standard) }
}

/** Framer-motion friendly variants — import instead of re-declaring inline.
 *  These reuse the shared tokens so every stagger on the site pulls the same
 *  curve and base duration. */
export const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.base, ease: ease.out, delay }
  }
})

/** One container variant to pass to a parent <motion.div> that lays out a
 *  staggered set of children (each child uses fadeUp with custom i*step). */
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
}
