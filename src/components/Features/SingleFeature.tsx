"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Feature } from "@/types/feature";
import { defaultViewport, premiumTransition, rotateIn } from "@/lib/motion";
import ScrollReveal from "../Common/ScrollReveal";

const SingleFeature = ({
  feature,
  index,
}: {
  feature: Feature;
  index: number;
}) => {
  const { icon, title, paragraph } = feature;

  const variantClass = `feature-skew-box--v${(index % 3) + 1}`;

  return (
    <ScrollReveal animation="blurUp" delay={index * 0.1} className="w-full">
      <div className={`feature-skew-box feature-skew-box--premium ${variantClass}`}>
        <span className="feature-skew-box__shine" aria-hidden />

        <div className="feature-skew-box__content">
          <motion.div
            className="feature-skew-box__icon"
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            variants={rotateIn}
            transition={{ ...premiumTransition, delay: index * 0.1 + 0.18 }}
          >
            {icon}
          </motion.div>
          <h3 className="mb-3 text-xl font-bold text-black sm:text-2xl dark:text-white">
            {title}
          </h3>
          <p className="text-body-color text-base leading-relaxed font-medium dark:text-body-color-dark">
            {paragraph}
          </p>
          <Link href="/about" className="feature-skew-box__link">
            Read More
          </Link>
        </div>
      </div>
    </ScrollReveal>
  );
};

export default SingleFeature;
