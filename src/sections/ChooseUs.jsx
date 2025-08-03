import React from "react";
import SectionHeading from "../components/SectionHeading";
import { chooseUsCards } from "../constants";

const ChooseUs = () => {
  return (
    <section className="md:pt-8 md:pb-8 pt-8 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <div>
          <SectionHeading>
            Why Choose Us as Your SEO Partner in Dubai?
          </SectionHeading>
          <p className="text-center">
            At Brandstory, we don't just offer SEO services—we deliver real,
            measurable results that help businesses thrive in Dubai's
            competitive digital landscape. Here's why top brands trust us:
          </p>
        </div>

        <div className="hidden md:block">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-6 mt-8 justify-center  mx-auto">
            {chooseUsCards?.map((card, idx) =>
              idx < chooseUsCards.length - 1 ? (
                idx % 2 === 0 ? (
                  <div key={idx} className="p-4">
                    <div className="relative">
                      <img src={card.cardImg1} alt="" className="w-full" />
                      <div className="flex gap-2 absolute top-0 left-[-30px] right-0 bottom-0 items-center justify-center">
                        <div className="w-full shrink-0 max-w-[230px] relative">
                          <img src={card.cardImg3} alt="" className="w-full" />
                          <div className="flex flex-col justify-center items-center absolute top-0 bottom-0 p-6">
                            <img
                              src={card.cardImg2}
                              alt=""
                              className="max-w-[45px]"
                            />
                            <h4 className="text-[22px] text-center font-semibold mt-3">
                              {card.chooseTitle}
                            </h4>
                          </div>
                        </div>
                        <div className="pe-14">
                          <p className="mb-4 text-[16px]">{card.cardCont1}</p>
                          <p className="mb-4 text-[16px]">{card.cardCont2}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div key={idx} className="p-4">
                    <div className="relative">
                      <img src={card.cardImg1} alt="" className="w-full" />
                      <div className="flex gap-2 absolute top-0 left-0 right-[-30px] bottom-0 items-center justify-center">
                        <div className="ps-14">
                          <p className="mb-4 text-[16px]">{card.cardCont1}</p>
                          <p className="mb-4 text-[16px]">{card.cardCont2}</p>
                        </div>
                        <div className="w-full shrink-0 max-w-[230px] relative">
                          <img src={card.cardImg3} alt="" className="w-full" />
                          <div className="flex flex-col justify-center items-center absolute top-0 bottom-0 p-6">
                            <img
                              src={card.cardImg2}
                              alt=""
                              className="max-w-[45px]"
                            />
                            <h4 className="text-[22px] text-center font-semibold mt-3">
                              {card.chooseTitle}
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              ) : (
                <div key={idx} className="relative">
                  <img src={card.cardImg} alt="" className="w-full" />
                  <div className="absolute top-0 bottom-0 flex flex-col justify-center items-center px-28">
                    <p className="mb-4 text-center text-xl font-bold">
                      {card.cardCont}
                    </p>
                    <button type="button" className="btn btn_alt">
                      <a href="#">Get a Free SEO Audit</a>
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        <div className="md:hidden block">
          <div className="grid grid-cols-1 gap-6">
            {chooseUsCards?.map((card, idx) =>
              idx < chooseUsCards?.length - 1 ? (
                <div
                  key={idx}
                  className="p-4 bg-[radial-gradient(#cfbfff,transparent)]  rounded-md"
                >
                  <div className="w-[82px] h-[82px] bg-white flex justify-center items-center rounded-md mb-4">
                    <img src={card.cardImg2} alt="" />
                  </div>

                  <div>
                    <h5 className="text-xl font-bold mb-4">
                      {card.chooseTitle}
                    </h5>
                    <p>{card.cardCont1}</p>
                    <p>{card.cardCont2}</p>
                  </div>
                </div>
              ) : (
                <div
                  key={idx}
                  className={`py-12 px-4 bg-[${card.cardBg}] rounded-md`}
                >
                  <div className="text-center">
                    <p>{card.cardCont}</p>
                    <button type="button" className="btn btn_alt">
                      <a href="#">Get a Free SEO Audit</a>
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseUs;
