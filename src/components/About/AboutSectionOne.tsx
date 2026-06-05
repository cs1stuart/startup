"use client";

import Image from "next/image";
import LineReveal from "../Common/LineReveal";
import ScrollReveal from "../Common/ScrollReveal";
import ScrollParallax from "../Common/ScrollParallax";

const checkIcon = (
  <svg width="14" height="11" viewBox="0 0 16 13" className="fill-current">
    <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
  </svg>
);

const features = [
  "Premium quality",
  "Tailwind CSS",
  "Use for lifetime",
  "Next.js",
  "Rich documentation",
  "Developer friendly",
];

const AboutSectionOne = () => {
  return (
    <section
      id="about"
      className="about-showcase relative overflow-hidden py-16 md:py-20 lg:py-28"
    >
      <div
        className="about-showcase__grid-bg pointer-events-none absolute inset-0"
        aria-hidden
      />
      <div
        className="about-showcase__glow about-showcase__glow--left pointer-events-none absolute"
        aria-hidden
      />
      <div
        className="about-showcase__glow about-showcase__glow--right pointer-events-none absolute"
        aria-hidden
      />

      <div className="container relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10 xl:gap-16">
          <div>
            <ScrollReveal animation="fadeLeft">
              <LineReveal
                text={"Crafted for Startup,\nSaaS and Business Sites."}
                textClassName="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[42px] md:leading-[1.15] lg:text-[44px]"
                className="mb-6"
              />
              <p className="mb-10 max-w-[540px] text-base leading-relaxed text-[#959cb1] md:text-lg">
                The main &lsquo;thrust&rsquo; is to focus on educating attendees
                on how to best protect highly vulnerable business applications
                with interactive panel discussions and roundtables.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fadeLeft" delay={0.15}>
              <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                {features.map((text, i) => (
                  <ScrollReveal key={text} animation="blurUp" delay={0.1 + i * 0.06}>
                    <div className="about-showcase__list-item mb-5 flex items-center gap-3 text-base font-medium text-[#c4cad9]">
                      <span className="about-showcase__check flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1a2340] text-[#7c9bff]">
                        {checkIcon}
                      </span>
                      {text}
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal animation="blurFocus" delay={0.2}>
            <ScrollParallax y={["40px", "-40px"]} className="about-showcase-visual relative mx-auto w-full max-w-[560px] lg:max-w-none">
              <div className="about-showcase-visual__frame group relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                <Image
                  src="/images/about/about-showcase.jpg"
                  alt="Startup team collaborating on SaaS product development"
                  width={1200}
                  height={800}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#080d18]/50 via-transparent to-primary/15" />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
              </div>

              <div className="about-showcase-visual__badge absolute bottom-6 left-6 rounded-xl border border-primary/25 bg-[#0f1524]/80 px-4 py-2 text-sm font-semibold text-[#a8b8ff] backdrop-blur-md">
                SaaS & Startup Ready
              </div>
            </ScrollParallax>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionOne;
