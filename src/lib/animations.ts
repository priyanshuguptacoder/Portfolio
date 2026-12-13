import { Variants } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EDITORIAL_EASE,
    },
  },
};

export const maskReveal: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(8% 0% 0% 0%)",
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 0.72,
      ease: EDITORIAL_EASE,
    },
  },
};

export const sectionVariants: Variants = staggerContainer;
export const fastStaggerVariants: Variants = staggerContainer;
export const itemVariants: Variants = fadeUpItem;
export const headingVariants: Variants = fadeUpItem;
export const cardVariants: Variants = fadeUpItem;
