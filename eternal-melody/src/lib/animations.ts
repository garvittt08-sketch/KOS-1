import type { Variants, Transition } from 'framer-motion';

// ─── Shared Transitions ──────────────────────────────────────────────────────

export const springTransition: Transition = {
  type: 'spring',
  stiffness: 100,
  damping: 20,
  mass: 1,
};

export const snappySpring: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
  mass: 0.8,
};

export const slowReveal: Transition = {
  duration: 1.2,
  ease: [0.16, 1, 0.3, 1],
};

export const fastReveal: Transition = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1],
};

export const gentleEase: Transition = {
  duration: 0.8,
  ease: [0.25, 0.46, 0.45, 0.94],
};

// ─── Page / Section Transitions ──────────────────────────────────────────────

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: slowReveal },
  exit:    { opacity: 0, y: -30, transition: fastReveal },
};

export const sceneTransition: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 1.5, ease: 'easeInOut' } },
  exit:    { opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } },
};

// ─── Text Animations ─────────────────────────────────────────────────────────

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...slowReveal, delay: i * 0.15 },
  }),
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: { duration: 1, ease: 'easeOut', delay: i * 0.1 },
  }),
};

export const blurUpVariants: Variants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(20px)' },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { ...slowReveal, delay: i * 0.12 },
  }),
};

export const letterVariants: Variants = {
  hidden: { opacity: 0, y: 80, rotateX: -90 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 15,
      delay: i * 0.04,
    },
  }),
};

export const wordVariants: Variants = {
  hidden: { opacity: 0, y: 100, skewY: 8 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 18,
      delay: i * 0.1,
    },
  }),
};

export const clipRevealVariants: Variants = {
  hidden: { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
  visible: (i: number = 0) => ({
    clipPath: 'inset(0% 0 0 0)',
    opacity: 1,
    transition: { ...slowReveal, delay: i * 0.1 },
  }),
};

export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -80 },
  visible: (i: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { ...slowReveal, delay: i * 0.1 },
  }),
};

export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 80 },
  visible: (i: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { ...slowReveal, delay: i * 0.1 },
  }),
};

export const scaleUpVariants: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
      delay: i * 0.1,
    },
  }),
};

// ─── Stagger Container ────────────────────────────────────────────────────────

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

export const staggerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

// ─── Card / Container Animations ─────────────────────────────────────────────

export const cardHover: Variants = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow: '0 0 0 rgba(124,58,237,0)',
    transition: gentleEase,
  },
  hover: {
    scale: 1.02,
    y: -8,
    boxShadow: '0 30px 80px rgba(124,58,237,0.3)',
    transition: snappySpring,
  },
};

export const glassCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    backdropFilter: 'blur(0px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    backdropFilter: 'blur(20px)',
    transition: slowReveal,
  },
};

// ─── Button Animations ────────────────────────────────────────────────────────

export const buttonVariants: Variants = {
  idle: { scale: 1 },
  hover: { scale: 1.05, transition: snappySpring },
  tap: { scale: 0.96, transition: { duration: 0.1 } },
};

export const magneticVariants: Variants = {
  idle: { x: 0, y: 0 },
  hover: { x: 0, y: 0 },
};

// ─── Image / Photo Animations ─────────────────────────────────────────────────

export const imageRevealVariants: Variants = {
  hidden: {
    clipPath: 'inset(0 100% 0 0)',
    opacity: 0,
    filter: 'blur(20px)',
  },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] },
  },
};

export const photoFloatVariants: Variants = {
  initial: { y: 0, rotateZ: 0 },
  animate: {
    y: [-12, 12, -12],
    rotateZ: [-1, 1, -1],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// ─── Loading Animations ───────────────────────────────────────────────────────

export const loadingBarVariants: Variants = {
  initial: { scaleX: 0, transformOrigin: 'left' },
  animate: {
    scaleX: 1,
    transition: { duration: 2.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export const loadingFadeOut: Variants = {
  visible: { opacity: 1, scale: 1 },
  hidden: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.8, ease: 'easeInOut', delay: 0.3 },
  },
};

// ─── Scroll-Driven Animations (for use with Framer's whileInView) ─────────────

export const scrollRevealUp = {
  initial: { opacity: 0, y: 80 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: slowReveal,
};

export const scrollRevealLeft = {
  initial: { opacity: 0, x: -80 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: slowReveal,
};

export const scrollRevealRight = {
  initial: { opacity: 0, x: 80 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: slowReveal,
};

export const scrollScaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: '-80px' },
  transition: slowReveal,
};

// ─── Particle / Effect Configs ────────────────────────────────────────────────

export const particleConfig = {
  count: 120,
  minSize: 1,
  maxSize: 3,
  speed: 0.3,
  colors: ['#7c3aed', '#ec4899', '#06b6d4', '#ffffff', '#f59e0b'],
};

export const starConfig = {
  count: 200,
  layers: 3,
  speeds: [0.1, 0.2, 0.4],
  sizes: [[0.5, 1], [1, 2], [1.5, 3]],
};

export const fireflyConfig = {
  count: 40,
  minSize: 3,
  maxSize: 6,
  colors: ['#ffd700', '#adff2f', '#7cfc00', '#90ee90'],
};
