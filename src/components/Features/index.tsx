"use client";

import ScrollReveal from "../Common/ScrollReveal";
import SingleFeature from "./SingleFeature";
import featuresData from "./featuresData";

const Features = () => {
  return (
    <section
      id="features"
      className="dark:bg-bg-color-dark relative z-10 overflow-hidden bg-gray-light py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <ScrollReveal animation="blurUp" className="mx-auto mb-16 max-w-[720px] text-center md:mb-20">
          <span className="features-section-badge">Our Features</span>
          <h2 className="mb-4 text-3xl font-bold leading-tight! text-black dark:text-white sm:text-4xl md:text-[45px]">
            Cutting-Edge Solutions{" "}
            <span className="text-primary">Tailored for Your Success</span>
          </h2>
          <p className="text-base leading-relaxed! text-body-color md:text-lg">
            There are many variations of passages of Lorem Ipsum available but
            the majority have suffered alteration in some form.
          </p>
        </ScrollReveal>

        <div className="features-skew-grid">
          {featuresData.map((feature, index) => (
            <SingleFeature
              key={feature.id}
              feature={feature}
              index={index}
            />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute right-0 top-10 z-[-1] opacity-40">
        <svg
          width="238"
          height="531"
          viewBox="0 0 238 531"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            opacity="0.3"
            x="422.819"
            y="-70.8145"
            width="196"
            height="541.607"
            rx="2"
            transform="rotate(51.2997 422.819 -70.8145)"
            fill="url(#paint0_linear_features)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_features"
              x1="517.152"
              y1="-251.373"
              x2="517.152"
              y2="459.865"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 z-[-1] opacity-40">
        <svg
          width="279"
          height="106"
          viewBox="0 0 279 106"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-57 12L50.0728 74.8548C55.5501 79.0219 70.8513 85.7589 88.2373 79.3692C109.97 71.3821 116.861 60.9642 156.615 63.7423C178.778 65.291 195.31 69.2985 205.911 62.3533C216.513 55.408 224.994 47.7682 243.016 49.1572C255.835 50.1453 265.278 50.8936 278 45.3373"
            stroke="url(#paint0_linear_features_path)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_features_path"
              x1="256.267"
              y1="53.6717"
              x2="-40.8688"
              y2="8.15715"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" stopOpacity="0" />
              <stop offset="1" stopColor="#4A6CF7" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default Features;
