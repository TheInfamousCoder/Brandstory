import React from "react";
import SectionHeading from "../components/SectionHeading";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import { testimonials } from "../constants";

const Testimonials = () => {
  return (
    <section className="md:pt-8 md:pb-8 pt-8 pb-8 bg-[#F2F2F2] testimonial_sect">
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <div className="text-center">
          <SectionHeading>What Our Clients Say</SectionHeading>
          <p>
            Real businesses. Real results. See how our Dubai SEO strategies have
            helped brands grow.
          </p>
        </div>

        {/* swiper-layout */}
        <div className="mt-8">
          <Swiper
            navigation={true}
            pagination={{ clickable: true }}
            modules={[Navigation, Pagination]}
            className="mySwiper "
          >
            {testimonials.map((testimonial, idx) => (
              <SwiperSlide key={idx} className="md:px-20 pb-10">
                <div className="flex justify-start items-center md:flex-row flex-col gap-12 md:p-10 p-4 bg-white rounded-2xl shadow-lg">
                  {/* testimonial-left */}
                  <div className="shrink-0">
                    <img
                      src={testimonial.testiImg}
                      alt={testimonial.testiTitle}
                      className="w-full"
                    />
                  </div>
                  {/* testimonial-right */}
                  <div className="w-full">
                    <div>
                      <h4 className="text-xl font-bold mb-2">
                        {testimonial.testiTitle}
                      </h4>
                      <p className="mb-4">
                        <span className="font-bold">Client: </span>
                        {testimonial.testiSubTitle}
                      </p>

                      <h5 className="text-xl font-bold mb-3">Results:</h5>
                      <ul className="ps-6  border-b-2 border-[#14141428] pb-4">
                        {testimonial.testiList.map((result) => (
                          <li key={result} className="list-disc">
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4">
                      <div className="mb-2 ">
                        <img
                          src={testimonial.testiQuote}
                          alt={testimonial.testiTitle}
                        />
                      </div>

                      <p className="max-w-[600px] mb-1">
                        {testimonial.testiQuoteText}
                      </p>

                      <h5 className="font-semibold">
                        {testimonial.testiAuthor}
                      </h5>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="my-6 flex flex-col items-center">
          <p className="text-[16px] text-center">
            Want to see similar results for your business?
          </p>
          <button type="button" className="btn btn_alt w-fit">
            <a href="#">Get a Free SEO Audit</a>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
