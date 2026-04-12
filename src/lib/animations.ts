// Shared Framer Motion animation variants
// Import and use these in ALL animated components

// The Golden Rule of Timing Easing Dictionary
export const ease = {
  out:    [0.16, 1, 0.3, 1],       // Fast start, gentle land (most common)
  in:     [0.7, 0, 1, 0.3],        // Slow start, fast exit (elements leaving)
  spring: { type: "spring", stiffness: 320, damping: 32, mass: 0.8 },
  springFast: { type: "spring", stiffness: 500, damping: 42, mass: 0.6 },
  snappy: { type: "spring", stiffness: 700, damping: 50, mass: 0.5 },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: ease.out },
  },
}

// Staggers scale with length: Use getStagger(items.length) logically, or define base
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
}

export const cardHover = {
  rest: { y: 0, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' },
  hover: {
    y: -4,
    boxShadow: '0 16px 40px rgba(0,0,0,0.09)',
    transition: ease.springFast,
  },
}

export const priceUpdate = {
  enter: { opacity: 0, y: 8, scale: 1, filter: 'blur(4px)' },
  center: { opacity: 1, y: 0, scale: 1, filter: 'blur(0)', transition: { duration: 0.2, ease: ease.out } },
  exit: { opacity: 0, y: -8, scale: 0.96, filter: 'blur(4px)', transition: { duration: 0.12, ease: ease.in } },
}

export const drawerSlideRight = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: ease.spring,
  },
  exit: { x: '100%', transition: { duration: 0.2, ease: ease.in } },
}

export const drawerSlideLeft = {
  hidden: { x: '-100%' },
  visible: {
    x: 0,
    transition: ease.spring,
  },
  exit: { x: '-100%', transition: { duration: 0.2, ease: ease.in } },
}

export const overlayFade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2, ease: ease.out } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: ease.in } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.2, ease: ease.out },
  },
}
