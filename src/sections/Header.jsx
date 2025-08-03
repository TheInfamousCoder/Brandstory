import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import heroImg from "../assets/header/skyscrapper.png";
import Button from "../components/Button";

const Header = () => {
  const textContainerRef = useRef();
  const imgRef = useRef();

  useEffect(() => {
    const textElements =
      textContainerRef.current.querySelectorAll(".animate-text");

    const tl = gsap.timeline({ defaults: { ease: "power2.out", duration: 1 } });

    tl.fromTo(
      textElements,
      {
        opacity: 0,
        y: 40,
        filter: "blur(8px)",
      },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        stagger: 0.2,
      }
    ).fromTo(
      imgRef.current,
      {
        opacity: 0,
        x: 100,
        filter: "blur(10px)",
      },
      {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
      },
      "-=0.8"
    );
  }, []);

  return (
    <header className="w-full md:h-screen bg-black flex justify-between items-center md:px-0 overflow-hidden">
      <div className="max-w-7xl flex flex-col md:flex-row mx-auto items-end pt-16 md:pt-0">
        {/* hero-left */}
        <div
          className="h-full py-4 text-white md:px-0 px-4 flex flex-col"
          ref={textContainerRef}
        >
          <h1 className="flex flex-col md:text-[52px] text-4xl font-bold mb-4 animate-text">
            Top-Rated SEO Company in <span>Dubai | Drive Organic Growth</span>
          </h1>
          <h3 className="font-semibold md:text-2xl mb-4 text-[18px] animate-text">
            Boost Your Online Presence with Data-Driven SEO Strategies
          </h3>
          <p className="md:text-xl text-[16px] mb-4 animate-text">
            We help businesses in Dubai dominate search rankings with
            cutting-edge, ROI-focused SEO solutions. Increase visibility,
            attract qualified leads, and grow your revenue with our expert team.
          </p>
          <p className="md:text-xl text-[16px] mb-4 flex gap-1 items-start animate-text">
            <span className="w-6 h-6 flex justify-center items-center">📍</span>
            Dubai-based experts | Proven results | Tailored strategies
          </p>
          <p className="md:text-xl text-[16px] mb-4 flex gap-1 items-start animate-text">
            <span className="w-6 h-6 flex justify-center items-center">✅</span>
            97% client retention rate | 🚀 50K+ keywords ranked
          </p>
          <div className="animate-text">
            <Button>Get a Free SEO Audit</Button>
          </div>
        </div>

        {/* hero-right */}
        <div className="h-full w-full md:ps-12" ref={imgRef}>
          <img src={heroImg} alt="Skyscrapper in Dubai" className="w-full" />
        </div>
      </div>
    </header>
  );
};

export default Header;
