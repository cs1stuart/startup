"use client";

import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress pointer-events-none fixed top-0 left-0 right-0 z-[9999] h-[3px] origin-left"
      style={{ scaleX }}
      aria-hidden
    />
  );
};

export default ScrollProgress;
