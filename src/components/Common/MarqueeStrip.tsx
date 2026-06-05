"use client";

import brandsData from "../Brands/brandsData";

const MarqueeStrip = () => {
  const names = brandsData.map((b) => b.name);
  const track = [...names, ...names, ...names].join("   •   ");

  return (
    <div className="marquee-strip overflow-hidden py-6" aria-hidden>
      <div className="marquee-strip__track">
        <span className="marquee-strip__text">{track}</span>
        <span className="marquee-strip__text">{track}</span>
      </div>
    </div>
  );
};

export default MarqueeStrip;
