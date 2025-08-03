import React, { useEffect, useRef, useState } from "react";
import { seoProcess } from "../constants";
import SectionHeading from "../components/SectionHeading";
import gsap from "gsap";

export const SeoProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );
    }
  }, [activeIndex]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % seoProcess.length);
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section className="md:pt-8 md:pb-24 pt-8 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <SectionHeading>Our Comprehensive SEO Process</SectionHeading>

        <div className="grid md:grid-cols-2 grid-cols-1 gap-8 md:mt-16 mt-8 items-center">
          {/* Tab List */}
          <ul className="ps-8 md:ps-0">
            {seoProcess.map((process, idx) => (
              <li
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer mb-4 md:text-2xl text-[16px] transition-colors list-disc ${
                  activeIndex === idx
                    ? "text-[#845EF7] font-bold"
                    : "text-gray-700 hover:text-[#845EF7]"
                }`}
              >
                {process.processTitle}
              </li>
            ))}
          </ul>

          {/* Tab Panel with GSAP animation */}
          <div
            ref={contentRef}
            className="md:p-8 p-4 bg-[#845EF71F] rounded-3xl"
            key={activeIndex}
          >
            <h4 className="mb-4 md:text-[32px] text-2xl font-bold">
              {seoProcess[activeIndex].processTitle}
            </h4>
            <img
              src={seoProcess[activeIndex].processImg}
              alt={seoProcess[activeIndex].processTitle}
              className="rounded-2xl mb-6 w-full"
            />
            <p>{seoProcess[activeIndex].processDescription}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeoProcess;
