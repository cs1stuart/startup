"use client";

import { Cormorant_Garamond, Cormorant_SC } from "next/font/google";
import { Mousewheel, Pagination, Parallax } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { splitSlides } from "./sliderData";

import "swiper/css";
import "swiper/css/pagination";
import "@/styles/split-slider.css";

const garamond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-split-garamond",
});

const garamondSC = Cormorant_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-split-garamond-sc",
});

const SplitSlider = () => {
  return (
    <section
      className={`page-wrap split-slider-page ${garamond.variable} ${garamondSC.variable}`}
    >
      <div id="home-slider">
        <Swiper
          direction="vertical"
          loop={false}
          speed={850}
          grabCursor
          parallax={{ enabled: true }}
          mousewheel={{
            enabled: true,
            forceToAxis: true,
            releaseOnEdges: true,
            sensitivity: 1,
            thresholdDelta: 8,
          }}
          pagination={{ clickable: true }}
          modules={[Pagination, Parallax, Mousewheel]}
          className="split-home-swiper"
        >
          {splitSlides.map((slide, index) => (
            <SwiperSlide
              key={slide.id}
              className={`swiper-slide-${index === 0 ? "one" : index === 1 ? "two" : "three"}`}
            >
              <div className="swiper-image" data-swiper-parallax-y="-20%">
                <div
                  className={`swiper-image-inner swiper-image-left ${slide.leftPanelClass}`}
                  style={{ backgroundImage: `url(${slide.leftImage})` }}
                >
                  <h1>
                    {slide.line1Before}{" "}
                    <span className="emphasis">{slide.emphasis}</span>
                    {slide.line1After}
                    <br />
                    <span>{slide.line2}</span>
                  </h1>
                  <p>{slide.chapter}</p>
                </div>
              </div>

              <div className="swiper-image" data-swiper-parallax-y="35%">
                <div
                  className={`swiper-image-inner swiper-image-right ${slide.rightPanelClass}`}
                  style={{ backgroundImage: `url(${slide.rightImage})` }}
                >
                  <p className="paragraph">{slide.paragraph}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default SplitSlider;
