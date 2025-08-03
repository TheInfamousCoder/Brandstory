import React from "react";
import SectionHeading from "../components/SectionHeading";
import { servicesCard } from "../constants";
import ServiceCard from "../components/ServiceCard";
import Button from "../components/Button";

const Services = () => {
  return (
    <div className="md:pt-8 md:pb-8 pt-8 pb-8  bg-[#FCFCFC]">
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <div className="text-center mb-8">
          <SectionHeading>
            Our Comprehensive SEO Services in Dubai
          </SectionHeading>
          <p>
            At Brandstory, we offer a full suite of Dubai SEO services designed
            to help businesses rank higher, attract quality traffic, and
            maximize ROI. Whether you're a restaurant in Dubai Marina or an
            e-commerce store in Downtown Dubai, our customized strategies
            deliver real results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 grid-cols-1 gap-6 ">
          {servicesCard?.map((service, idx) =>
            idx < servicesCard.length - 1 ? (
              <ServiceCard
                key={idx}
                service={service}
                serivceTitle={service.cardTitle}
                serviceDescription={service.cardDescription}
                servicebackground={service.cardBackground}
              />
            ) : (
              <div
                key={idx}
                className="h-full p-6 relative before:inset-0 before:absolute before:bg-black/65 before:backdrop-blur-[56px] before:w-full before:h-full before:rounded-lg before:z-[1]"
              >
                <div className="bg-black h-full relative z-2 flex flex-col justify-center items-center p-6">
                  <h5 className="text-white text-xl text-center mb-4">
                    Ready to Elevate Your Online Presence?
                  </h5>
                  <Button>Get a Free SEO Audit</Button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Services;
