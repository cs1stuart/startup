"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../Common/ScrollReveal";
import blogData from "./blogData";

const VISIBLE_COUNT = 4;

const BlogAccordionSlider = () => {
  const maxWindowStart = Math.max(0, blogData.length - VISIBLE_COUNT);
  const pageCount = maxWindowStart + 1;

  const [windowStart, setWindowStart] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const visibleBlogs = useMemo(
    () => blogData.slice(windowStart, windowStart + VISIBLE_COUNT),
    [windowStart],
  );

  const currentIndex = hoverIndex ?? activeIndex;
  const currentPage = Math.min(windowStart, maxWindowStart);

  const goPrev = () => {
    setHoverIndex(null);
    if (windowStart > 0) {
      setWindowStart((prev) => prev - 1);
    } else {
      setWindowStart(maxWindowStart);
    }
    setActiveIndex(0);
  };

  const goNext = () => {
    setHoverIndex(null);
    if (windowStart < maxWindowStart) {
      setWindowStart((prev) => prev + 1);
    } else {
      setWindowStart(0);
    }
    setActiveIndex(0);
  };

  return (
    <section id="blog" className="blog-accordion-section relative overflow-hidden py-16 md:py-20 lg:py-28">
      <div className="blog-accordion-section__dots pointer-events-none absolute inset-0" aria-hidden />

      <div className="container relative z-10">
        <ScrollReveal animation="blurUp" className="mx-auto mb-12 max-w-[760px] text-center md:mb-16">
          <span className="features-section-badge">Our Blogs</span>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[45px]">
            Explore Our Latest{" "}
            <span className="text-primary">Blogs for Expert Insights</span>
          </h2>
          <p className="text-base leading-relaxed text-[#959cb1] md:text-lg">
            Dive into our collection of blogs where we share expert insights,
            helpful tips, and the latest trends in the industry.
          </p>
        </ScrollReveal>

        <div
          key={windowStart}
          className="blog-accordion blog-accordion--window"
          onMouseLeave={() => setHoverIndex(null)}
        >
          {visibleBlogs.map((blog, index) => {
            const isActive = currentIndex === index;

            return (
              <article
                key={blog.id}
                className={`blog-accordion__panel ${isActive ? "is-active" : ""}`}
                onMouseEnter={() => setHoverIndex(index)}
                onFocus={() => setHoverIndex(index)}
                tabIndex={0}
              >
                <div className="blog-accordion__media">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="blog-accordion__image"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="blog-accordion__overlay" />

                <p className="blog-accordion__vertical-title">{blog.title}</p>

                <div className="blog-accordion__content">
                  <div className="blog-accordion__reveal">
                    <div className="blog-accordion__card">
                      <div className="blog-accordion__card-head">
                        <Link
                          href="/blog-details"
                          className="blog-accordion__arrow"
                          aria-label={`Read ${blog.title}`}
                        >
                          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                            <path
                              d="M4 9H14M14 9L9 4M14 9L9 14"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Link>
                        <span className="blog-accordion__accent" aria-hidden />
                      </div>
                      <h3 className="blog-accordion__heading">{blog.title}</h3>
                      <p className="blog-accordion__text">{blog.paragraph}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {Array.from({ length: pageCount }).map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide group ${index + 1}`}
                onClick={() => {
                  setHoverIndex(null);
                  setWindowStart(index);
                  setActiveIndex(0);
                }}
                className={`blog-accordion__dot ${currentPage === index ? "is-active" : ""}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              className="blog-accordion__nav"
              aria-label="Previous slides"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M10 3L5 8L10 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="blog-accordion__nav"
              aria-label="Next slides"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M6 3L11 8L6 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogAccordionSlider;
