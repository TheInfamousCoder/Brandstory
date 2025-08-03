import React from "react";
import { socialLinks } from "../constants";

const CallToAction = () => {
  return (
    <section className="md:pt-8 md:pb-8 pt-8 pb-8 bg-[#302357]">
      <div className="max-w-5xl mx-auto px-4 md:px-0">
        <h3 className="text-center text-white md:text-[38px] text-3xl capitalize mb-5">
          Our experience extends across all social media channels, ensuring your
          complete presence
        </h3>

        <ul className="flex justify-center md:ps-0 ps-[50px]">
          {socialLinks.map((link, idx) => (
            <li
              key={idx}
              className={`md:w-25 md:h-25 w-15 h-15 rounded-full bg-white border-3 border-black flex justify-center items-center relative ${
                idx === 0
                  ? "z-3"
                  : idx === 1
                  ? "left-[-15px] z-2"
                  : idx === 2
                  ? "left-[-30px] z-1"
                  : idx === 3
                  ? "left-[-45px]"
                  : ""
              }`}
            >
              <a href={link.socialLink}>
                <img
                  src={link.socialImg}
                  alt=""
                  className="w-5 h-5 md:w-full md:h-full"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CallToAction;
