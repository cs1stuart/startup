"use client";

import {
  blurFadeUp,
  blurFocus,
  fadeInDown,
  fadeInLeft,
  fadeInRight,
  fadeInUp,
  rotateIn,
  scaleIn,
  scaleReveal,
  zoomIn,
  defaultViewport,
  premiumTransition,
} from "@/lib/motion";
import { motion, HTMLMotionProps, Variants } from "framer-motion";

type AnimationType =
  | "fadeUp"
  | "fadeDown"
  | "fadeLeft"
  | "fadeRight"
  | "scale"
  | "scaleReveal"
  | "blurUp"
  | "blurFocus"
  | "rotateIn"
  | "zoomIn";

const animationMap: Record<AnimationType, Variants> = {
  fadeUp: fadeInUp,
  fadeDown: fadeInDown,
  fadeLeft: fadeInLeft,
  fadeRight: fadeInRight,
  scale: scaleIn,
  scaleReveal,
  blurUp: blurFadeUp,
  blurFocus,
  rotateIn,
  zoomIn,
};

interface ScrollRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

const ScrollReveal = ({
  children,
  animation = "fadeUp",
  delay = 0,
  duration = 0.85,
  className = "",
  once = false,
  ...props
}: ScrollRevealProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ ...defaultViewport, once }}
      variants={animationMap[animation]}
      transition={{ ...premiumTransition, duration, delay }}
      className={className}
      style={{ willChange: "transform, opacity" }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
