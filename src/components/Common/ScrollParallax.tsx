"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

type ScrollParallaxProps = {
  children: React.ReactNode;
  className?: string;
  y?: [string | number, string | number];
  x?: [string | number, string | number];
  scale?: [number, number];
};

const ScrollParallax = ({
  children,
  className = "",
  y = [0, -60],
  x,
  scale,
}: ScrollParallaxProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yMotion = useTransform(scrollYProgress, [0, 1], y);
  const xMotion = x ? useTransform(scrollYProgress, [0, 1], x) : undefined;
  const scaleMotion = scale
    ? useTransform(scrollYProgress, [0, 1], scale)
    : undefined;

  const style: {
    y: MotionValue<string | number>;
    x?: MotionValue<string | number>;
    scale?: MotionValue<number>;
    willChange: string;
  } = {
    y: yMotion,
    willChange: "transform",
  };

  if (xMotion) style.x = xMotion;
  if (scaleMotion) style.scale = scaleMotion;

  return (
    <div ref={ref} className={className}>
      <motion.div style={style}>{children}</motion.div>
    </div>
  );
};

export default ScrollParallax;
