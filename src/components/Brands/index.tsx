"use client";

import { Brand } from "@/types/brand";
import Image from "next/image";
import brandsData from "./brandsData";
import MarqueeStrip from "../Common/MarqueeStrip";
import StaggerReveal from "../Common/StaggerReveal";
import { fadeInUp } from "@/lib/motion";
import { motion } from "framer-motion";

const Brands = () => {
  return (
    <section className="brands-premium relative overflow-hidden pt-8 pb-4">
      <MarqueeStrip />
      <div className="container pb-12">
        <StaggerReveal className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="brands-premium__card flex flex-wrap items-center justify-center rounded-xs px-8 py-8 sm:px-10 md:px-[50px] md:py-[40px] xl:p-[50px] 2xl:px-[70px] 2xl:py-[60px]">
              {brandsData.map((brand, index) => (
                <SingleBrand key={brand.id} brand={brand} index={index} />
              ))}
            </div>
          </div>
        </StaggerReveal>
      </div>
    </section>
  );
};

export default Brands;

const SingleBrand = ({ brand }: { brand: Brand; index: number }) => {
  const { href, image, imageLight, name } = brand;

  return (
    <motion.div
      variants={fadeInUp}
      className="flex w-1/2 items-center justify-center px-3 py-[15px] sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6"
    >
      <a
        href={href}
        target="_blank"
        rel="nofollow noreferrer"
        className="brand-hover relative h-10 w-full opacity-50 transition-opacity duration-500 hover:opacity-100 dark:opacity-45"
      >
        <Image src={imageLight} alt={name} fill className="hidden dark:block" />
        <Image src={image} alt={name} fill className="block dark:hidden" />
      </a>
    </motion.div>
  );
};
