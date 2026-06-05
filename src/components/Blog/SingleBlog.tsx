"use client";

import { Blog } from "@/types/blog";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../Common/ScrollReveal";

const viewIcon = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="img-tech-icon"
    aria-hidden
  >
    <path
      d="M10 4C5.5 4 2 10 2 10C2 10 5.5 16 10 16C14.5 16 18 10 18 10C18 10 14.5 4 10 4Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const SingleBlog = ({ blog, index = 0 }: { blog: Blog; index?: number }) => {
  const { title, image, paragraph, author, tags, publishDate } = blog;
  return (
    <ScrollReveal animation="fadeUp" delay={index * 0.1} className="w-full">
      <div className="group shadow-one hover:shadow-two dark:bg-dark dark:hover:shadow-gray-dark wave-box relative overflow-hidden rounded-xs bg-white duration-300">
        <Link
          href="/blog-details"
          className="img-tech-hover relative block aspect-37/22 w-full"
        >
          <span className="bg-primary absolute top-6 right-6 z-20 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white capitalize transition-transform duration-300 group-hover:scale-110">
            {tags[0]}
          </span>
          {viewIcon}
          <Image
            src={image}
            alt="image"
            fill
            className="object-cover"
          />
        </Link>
        <div className="p-6 sm:p-8 md:px-6 md:py-8 lg:p-8 xl:px-5 xl:py-8 2xl:p-8">
          <h3>
            <Link
              href="/blog-details"
              className="hover:text-primary dark:hover:text-primary mb-4 block text-xl font-bold text-black transition-colors duration-300 sm:text-2xl dark:text-white"
            >
              {title}
            </Link>
          </h3>
          <p className="border-body-color/10 text-body-color mb-6 border-b pb-6 text-base font-medium dark:border-white/10">
            {paragraph}
          </p>
          <div className="flex items-center">
            <div className="border-body-color/10 mr-5 flex items-center border-r pr-5 xl:mr-3 xl:pr-3 2xl:mr-5 2xl:pr-5 dark:border-white/10">
              <div className="mr-4">
                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                  <Image src={author.image} alt="author" fill />
                </div>
              </div>
              <div className="w-full">
                <h4 className="text-dark mb-1 text-sm font-medium dark:text-white">
                  By {author.name}
                </h4>
                <p className="text-body-color text-xs">{author.designation}</p>
              </div>
            </div>
            <div className="inline-block">
              <h4 className="text-dark mb-1 text-sm font-medium dark:text-white">
                Date
              </h4>
              <p className="text-body-color text-xs">{publishDate}</p>
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
};

export default SingleBlog;
