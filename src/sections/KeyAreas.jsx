import React from "react";
import SectionHeading from "../components/SectionHeading";
import keyAreasImg from "../assets/key-areas/key-areas.png";
import { ctaCheckList, scrollItems } from "../constants";
import phoneIcon from "../assets/key-areas/phone.svg";
import mailIcon from "../assets/key-areas/mail.svg";
import mapIcon from "../assets/key-areas/location.svg";

const KeyAreas = () => {
  return (
    <div className="md:pt-8 md:pb-8 pt-8 pb-8 overflow-hidden bg-[#E9E9F2]">
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <div>
          <SectionHeading>Serving Businesses Across Dubai</SectionHeading>
          <p className="text-center mb-8">
            As a leading SEO company in Dubai, we understand the unique digital
            landscape of the city's diverse business hubs. Whether you're a
            luxury retailer in Downtown Dubai, a tech startup in Business Bay,
            or a restaurant in Dubai Marina, our Dubai-focused SEO strategies
            ensure you stand out in local search results.
          </p>
        </div>

        <div>
          <h4 className="md:text-[32px] text-2xl text-center font-bold mb-3">
            Our Key Service Areas in Dubai
          </h4>
          <img src={keyAreasImg} alt="" className="w-full" />
        </div>

        {/* scrollable-pane */}
        <div>
          <ul className="flex flex-nowrap w-full overflow-x-scroll scrollbar  gap-4 snap-x snap-mandatory custom-scrollbar py-4">
            {scrollItems.map((item, idx) => (
              <li
                key={idx}
                className="w-fit bg-white rounded-se-lg rounded-br-lg snap-start scroll_card rounded-lg"
              >
                <div className="flex items-center">
                  <div className="shrink-0">
                    <img
                      src={item.scrollImg}
                      alt={item.scrollTitle}
                      className="md:max-w-[136px] max-w-[100px] rounded-ss-lg rounded-bl-lg"
                    />
                  </div>

                  <div className="px-4 text-nowrap">
                    <h5 className="mb-3">{item.scrollTitle}</h5>
                    <p className="text-[12px] mb-3">{item.scrollText}</p>
                    <p className="text-[12px]">{item.scrollBadge}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-center">
          <p className="text-center font-medium mb-3">
            We tailor our SEO strategies to the needs of Dubai's dynamic market,
            helping businesses achieve top search rankings and drive local
            traffic.
          </p>
          <p className="text-[16px] text-center">
            Want to dominate local search results in Dubai?
          </p>

          <button type="submit" className="btn btn_alt w-fit">
            <a href="#">Get a Free SEO Audit</a>
          </button>
        </div>

        {/* seo-cta */}
        <div className="relative bg-[#EA7D30] md:p-12 md:pt-8 p-6 mt-20 rounded-3xl text-white overflow-hidden">
          {/* Concentric Circles Background */}
          <div className="absolute right-[-120px] top-1/2 -translate-y-1/2 z-0 hidden md:block">
            <div className="w-[300px] h-[300px] rounded-full opacity-30"></div>
            <div className="w-[600px] h-[600px] rounded-full opacity-18 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white"></div>
            <div className="w-[500px] h-[500px] rounded-full opacity-22 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white"></div>
            <div className="w-[440px] h-[440px] rounded-full opacity-26 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white"></div>
            <div className="w-[380px] h-[380px] rounded-full opacity-30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white"></div>
            <div className="w-[320px] h-[320px] rounded-full opacity-34 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white"></div>
            <div className="w-[260px] h-[260px] rounded-full opacity-44 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white"></div>
            <div className="w-[200px] h-[200px] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white"></div>
          </div>

          {/* Content Wrapper */}
          <div className="relative z-10 md:w-3/4">
            <div className="mt-3">
              <div className="mb-4">
                <h3 className="md:text-[38px] text-2xl font-bold mb-3">
                  Ready to Grow Your Business with SEO in Dubai?
                </h3>
                <p className="md:max-w-[625px] ">
                  Don't let your competitors outrank you. Take the first step
                  toward higher rankings, more traffic, and increased revenue
                  with our expert SEO services.
                </p>
              </div>

              <div>
                <h4 className="md:text-2xl text-xl mb-2">
                  Get a Free SEO Audit Today!
                </h4>
                <ul>
                  {ctaCheckList?.map((list, idx) => (
                    <li
                      key={idx}
                      className="flex justify-start md:items-center items-start gap-2"
                    >
                      <img
                        src={list.ctaCheckIcon}
                        alt=""
                        className="md:mt-0 mt-[6px]"
                      />
                      <p className="text-[18px] mb-2 ">{list.ctaCheckText}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex md:flex-row flex-col md:gap-12 gap-4 justify-start items-stretch mt-3">
                <ul className="border-2 p-4 rounded-2xl md:w-fit shrink-0 h-auto w-full">
                  <li className="flex gap-2 mb-2">
                    <img src={phoneIcon} alt="" className="w-[22px]" />
                    <p>
                      <a href="tel:+971522831655">+971522831655</a>
                    </p>
                  </li>
                  <li className="flex gap-2">
                    <img src={mailIcon} alt="" className="w-[22px]" />
                    <p>
                      <a href="mailto:info@brandstory.ae">info@brandstory.ae</a>
                    </p>
                  </li>
                </ul>

                <ul className="border-2 p-4 rounded-2xl w-fit h-auto md:w-[386px]">
                  <li className="flex items-start gap-2">
                    <img src={mapIcon} alt="" className="w-[22px] mt-1" />
                    <p>
                      <a href="https://maps.app.goo.gl/wMHjLgarsutA5xnS8">
                        G5, Al Meheri Plaza, opp DBC Building, Al Khabaisi Area,
                        Deira Dubai - 81577, United Arab Emirates
                      </a>
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KeyAreas;
