"use client";

import NewsLatterBox from "./NewsLatterBox";
import ScrollReveal from "../Common/ScrollReveal";
import ThmButton from "../Common/ThmButton";

const inputClass =
  "premium-input border-stroke w-full rounded-xs border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden transition-all duration-500 focus:border-primary focus:shadow-[0_0_0_4px_rgba(74,108,247,0.15)] dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-[0_0_0_4px_rgba(74,108,247,0.2)]";

const Contact = () => {
  return (
    <section id="contact" className="contact-premium relative overflow-hidden py-16 md:py-20 lg:py-28">
      <div className="contact-premium__bg pointer-events-none absolute inset-0" aria-hidden />

      <div className="container relative z-10">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4 lg:w-7/12 xl:w-8/12">
            <ScrollReveal animation="fadeLeft">
              <div className="wave-box contact-premium__form mb-12 rounded-xs bg-white px-8 py-11 shadow-three dark:bg-gray-dark sm:p-[55px] lg:mb-5 lg:px-8 xl:p-[55px]">
                <h2 className="mb-3 text-2xl font-bold text-black dark:text-white sm:text-3xl lg:text-2xl xl:text-3xl">
                  Need Help? Open a Ticket
                </h2>
                <p className="mb-12 text-base font-medium text-body-color">
                  Our support team will get back to you ASAP via email.
                </p>
                <form>
                  <div className="-mx-4 flex flex-wrap">
                    <div className="w-full px-4 md:w-1/2">
                      <div className="mb-8">
                        <label
                          htmlFor="name"
                          className="mb-3 block text-sm font-medium text-dark dark:text-white"
                        >
                          Your Name
                        </label>
                        <input
                          type="text"
                          placeholder="Enter your name"
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="w-full px-4 md:w-1/2">
                      <div className="mb-8">
                        <label
                          htmlFor="email"
                          className="mb-3 block text-sm font-medium text-dark dark:text-white"
                        >
                          Your Email
                        </label>
                        <input
                          type="email"
                          placeholder="Enter your email"
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="w-full px-4">
                      <div className="mb-8">
                        <label
                          htmlFor="message"
                          className="mb-3 block text-sm font-medium text-dark dark:text-white"
                        >
                          Your Message
                        </label>
                        <textarea
                          name="message"
                          rows={5}
                          placeholder="Enter your Message"
                          className={`${inputClass} resize-none`}
                        ></textarea>
                      </div>
                    </div>
                    <div className="w-full px-4">
                      <ScrollReveal animation="scaleReveal" delay={0.15}>
                        <ThmButton type="submit" variant="primary">
                          Submit Ticket
                        </ThmButton>
                      </ScrollReveal>
                    </div>
                  </div>
                </form>
              </div>
            </ScrollReveal>
          </div>
          <div className="w-full px-4 lg:w-5/12 xl:w-4/12">
            <ScrollReveal animation="blurFocus" delay={0.2}>
              <NewsLatterBox />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
