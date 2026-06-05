import { Variants } from "framer-motion";

export const premiumEase = [0.22, 1, 0.36, 1] as [number, number, number, number];

export const premiumTransition = {
  duration: 0.85,
  ease: premiumEase,
};

export const premiumSpring = {
  type: "spring" as const,
  stiffness: 80,
  damping: 22,
  mass: 0.8,
};

export const defaultViewport = {
  once: false,
  amount: 0.22,
  margin: "-60px 0px -60px 0px" as const,
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0 },
};

export const blurFadeUp: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(16px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const blurFocus: Variants = {
  hidden: { opacity: 0, scale: 0.94, filter: "blur(10px)" },
  visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0 },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -56 },
  visible: { opacity: 1, x: 0 },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 56 },
  visible: { opacity: 1, x: 0 },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1 },
};

export const zoomIn: Variants = {
  hidden: { opacity: 0, scale: 1.14 },
  visible: { opacity: 1, scale: 1 },
};

export const rotateIn: Variants = {
  hidden: { opacity: 0, rotate: 10, scale: 0.85 },
  visible: { opacity: 1, rotate: 0, scale: 1 },
};

export const lineReveal: Variants = {
  hidden: { opacity: 0, y: "110%" },
  visible: { opacity: 1, y: 0 },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

export const staggerGrid: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.06 },
  },
};

export const smoothTransition = premiumTransition;

export const springTransition = premiumSpring;
