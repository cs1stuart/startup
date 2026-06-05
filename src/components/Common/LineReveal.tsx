"use client";

import { lineReveal, defaultViewport, premiumTransition } from "@/lib/motion";
import { motion } from "framer-motion";

const LineReveal = ({
  text,
  className = "",
  textClassName = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  textClassName?: string;
  delay?: number;
}) => {
  const lines = text.split("\n").filter(Boolean);

  return (
    <div className={`line-reveal ${className}`.trim()}>
      {lines.map((line, index) => (
        <div key={index} className="line-reveal__line">
          <motion.span
            initial="hidden"
            whileInView="visible"
            viewport={{ ...defaultViewport, once: false }}
            variants={lineReveal}
            transition={{
              ...premiumTransition,
              delay: delay + index * 0.12,
            }}
            className={`line-reveal__text inline-block ${textClassName}`.trim()}
          >
            {line}
          </motion.span>
        </div>
      ))}
    </div>
  );
};

export default LineReveal;
