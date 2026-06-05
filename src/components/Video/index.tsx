"use client";

import VideoModal from "@/components/video-modal";
import Image from "next/image";
import { useState } from "react";
import ScrollReveal from "../Common/ScrollReveal";
import ScrollParallax from "../Common/ScrollParallax";

export default function Video() {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <section className="relative z-10 py-16 md:py-20 lg:py-28">
        <div className="container">
          <ScrollReveal animation="fadeLeft" className="mx-auto mb-20 max-w-[720px] text-center">
            <span className="features-section-badge mb-4 inline-flex">Video Showcase</span>
            <h2 className="mb-4 text-3xl font-bold leading-tight! text-black dark:text-white sm:text-4xl md:text-[45px]">
              We are ready to help
            </h2>
            <p className="text-base leading-relaxed! text-body-color md:text-lg">
              There are many variations of passages of Lorem Ipsum available but
              the majority have suffered alteration in some form.
            </p>
          </ScrollReveal>
        </div>
        <div className="relative overflow-hidden">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4">
              <ScrollReveal animation="zoomIn" duration={1.1}>
                <ScrollParallax y={["30px", "-30px"]} className="mx-auto max-w-[770px]">
                  <div className="group wave-box video-premium-card overflow-hidden rounded-md shadow-three transition-shadow duration-500 hover:shadow-feature-2">
                    <div className="img-tech-hover relative aspect-77/40 items-center justify-center">
                      <Image
                        src="/images/video/image.png"
                        alt="video image"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        fill
                      />
                      <div className="video-premium-card__overlay absolute inset-0 z-10 bg-[#080d18]/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="absolute top-0 right-0 z-20 flex h-full w-full items-center justify-center">
                        <button
                          aria-label="video play button"
                          onClick={() => setOpen(true)}
                          className="text-primary pulse-ring flex h-[70px] w-[70px] cursor-pointer items-center justify-center rounded-full bg-white/75 transition-all duration-300 hover:scale-110 hover:bg-white"
                        >
                          <svg
                            width="16"
                            height="18"
                            viewBox="0 0 16 18"
                            className="fill-current"
                          >
                            <path d="M15.5 8.13397C16.1667 8.51888 16.1667 9.48112 15.5 9.86602L2 17.6603C1.33333 18.0452 0.499999 17.564 0.499999 16.7942L0.5 1.20577C0.5 0.43597 1.33333 -0.0451549 2 0.339745L15.5 8.13397Z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </ScrollParallax>
              </ScrollReveal>
            </div>
          </div>

          <div className="absolute right-0 bottom-0 left-0 z-[-1] h-full w-full bg-[url(/images/video/shape.svg)] bg-cover bg-center bg-no-repeat"></div>
        </div>
      </section>

      <VideoModal
        isOpen={isOpen}
        onClose={() => setOpen(false)}
        channel="youtube"
        videoId="L61p2uyiMSo"
      />
    </>
  );
}
