"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ScrollParallax from "../Common/ScrollParallax";
import ThmButton from "../Common/ThmButton";
import {
  blurFadeUp,
  scaleReveal,
  staggerContainer,
  premiumTransition,
  premiumSpring,
} from "@/lib/motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="hero-banner relative z-10 overflow-hidden pb-16 pt-[120px] md:pb-[120px] md:pt-[150px] xl:pb-[160px] xl:pt-[180px] 2xl:pb-[200px] 2xl:pt-[210px]"
    >
      <div className="hero-banner__media absolute inset-0 z-0">
        <ScrollParallax className="h-full w-full" y={["-4%", "10%"]} scale={[1.08, 1.02]}>
          <div className="relative h-full w-full">
            <Image
              src="/images/hero/hero-banner.jpg"
              alt="Modern startup workspace"
              fill
              priority
              className="hero-banner__image object-cover object-center"
              sizes="100vw"
            />
          </div>
        </ScrollParallax>
      </div>

      <div className="hero-banner__overlay pointer-events-none absolute inset-0 z-[1]" aria-hidden />
      <div className="hero-banner__grid pointer-events-none absolute inset-0 z-[1]" aria-hidden />
      <div className="hero-banner__glow hero-banner__glow--primary pointer-events-none absolute z-[1]" aria-hidden />
      <div className="hero-banner__glow hero-banner__glow--accent pointer-events-none absolute z-[1]" aria-hidden />

      <div className="container relative z-10">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <motion.div
              className="mx-auto max-w-[860px] text-center"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.span
                variants={blurFadeUp}
                transition={premiumTransition}
                className="features-section-badge mb-6 inline-flex"
              >
                Startup & SaaS Template
              </motion.span>
              <motion.h1
                variants={blurFadeUp}
                transition={{ ...premiumTransition, delay: 0.08 }}
                className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl sm:leading-tight md:text-5xl md:leading-tight lg:text-[56px]"
              >
                Free and Open-Source Next.js Template for{" "}
                <span className="text-primary">Startup & SaaS</span>
              </motion.h1>
              <motion.p
                variants={blurFadeUp}
                transition={{ ...premiumTransition, delay: 0.16 }}
                className="mx-auto mb-12 max-w-[720px] text-base leading-relaxed! text-white/78 sm:text-lg md:text-xl"
              >
                Startup is free Next.js template for startups and SaaS business
                websites comes with all the essential pages, components, and
                sections you need to launch a complete business website,
                built-with Next 16.x and Tailwind CSS.
              </motion.p>
              <motion.div
                variants={scaleReveal}
                transition={{ ...premiumSpring, delay: 0.28 }}
                className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0"
              >
                <ThmButton
                  href="https://nextjstemplates.com/templates/saas-starter-startup"
                  variant="primary"
                >
                  Get Pro
                </ThmButton>
                <ThmButton
                  href="https://github.com/NextJSTemplates/startup-nextjs"
                  variant="dark"
                >
                  Star on GitHub
                </ThmButton>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="hero-banner__fade pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32" aria-hidden />

      <ScrollParallax
        className="pointer-events-none absolute right-0 top-0 z-[2] opacity-20 lg:opacity-35"
        y={["-20px", "40px"]}
      >
        <svg
          width="450"
          height="556"
          viewBox="0 0 450 556"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <circle cx="277" cy="63" r="225" fill="url(#paint0_linear_25:217)" />
          <circle cx="17.9997" cy="182" r="18" fill="url(#paint1_radial_25:217)" />
          <circle cx="76.9997" cy="288" r="34" fill="url(#paint2_radial_25:217)" />
          <circle
            cx="325.486"
            cy="302.87"
            r="180"
            transform="rotate(-37.6852 325.486 302.87)"
            fill="url(#paint3_linear_25:217)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_25:217"
              x1="-54.5003"
              y1="-178"
              x2="222"
              y2="288"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
            <radialGradient
              id="paint1_radial_25:217"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(17.9997 182) rotate(90) scale(18)"
            >
              <stop offset="0.145833" stopColor="#4A6CF7" stopOpacity="0" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0.08" />
            </radialGradient>
            <radialGradient
              id="paint2_radial_25:217"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(76.9997 288) rotate(90) scale(34)"
            >
              <stop offset="0.145833" stopColor="#4A6CF7" stopOpacity="0" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0.08" />
            </radialGradient>
            <linearGradient
              id="paint3_linear_25:217"
              x1="226.775"
              y1="-66.1548"
              x2="292.157"
              y2="351.421"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </ScrollParallax>
      <ScrollParallax
        className="pointer-events-none absolute bottom-0 left-0 z-[2] opacity-20 lg:opacity-35"
        y={["20px", "-30px"]}
      >
        <svg
          width="364"
          height="201"
          viewBox="0 0 364 201"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            d="M5.88928 72.3303C33.6599 66.4798 101.397 64.9086 150.178 105.427C211.155 156.076 229.59 162.093 264.333 166.607C299.076 171.12 337.718 183.657 362.889 212.24"
            stroke="url(#paint0_linear_25:218)"
          />
          <path
            d="M-22.1107 72.3303C5.65989 66.4798 73.3965 64.9086 122.178 105.427C183.155 156.076 201.59 162.093 236.333 166.607C271.076 171.12 309.718 183.657 334.889 212.24"
            stroke="url(#paint1_linear_25:218)"
          />
          <circle cx="220" cy="63" r="43" fill="url(#paint5_radial_25:218)" />
          <defs>
            <linearGradient
              id="paint0_linear_25:218"
              x1="184.389"
              y1="69.2405"
              x2="184.389"
              y2="212.24"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" stopOpacity="0" />
              <stop offset="1" stopColor="#4A6CF7" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_25:218"
              x1="156.389"
              y1="69.2405"
              x2="156.389"
              y2="212.24"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" stopOpacity="0" />
              <stop offset="1" stopColor="#4A6CF7" />
            </linearGradient>
            <radialGradient
              id="paint5_radial_25:218"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(220 63) rotate(90) scale(43)"
            >
              <stop offset="0.145833" stopColor="white" stopOpacity="0" />
              <stop offset="1" stopColor="white" stopOpacity="0.08" />
            </radialGradient>
          </defs>
        </svg>
      </ScrollParallax>
    </section>
  );
};

export default Hero;
