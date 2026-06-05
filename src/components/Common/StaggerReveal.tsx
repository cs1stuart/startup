"use client";

import { staggerGrid, defaultViewport, premiumTransition } from "@/lib/motion";
import { motion, HTMLMotionProps } from "framer-motion";

interface StaggerRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}

const StaggerReveal = ({
  children,
  className = "",
  delay = 0,
  once = false,
  ...props
}: StaggerRevealProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ ...defaultViewport, once }}
      variants={staggerGrid}
      transition={{ ...premiumTransition, delayChildren: delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default StaggerReveal;
