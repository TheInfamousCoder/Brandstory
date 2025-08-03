import React from "react";
import SectionHeading from "../components/SectionHeading";
import CardsHeading from "../components/CardsHeading";
import { seoBeniCards, seoImpCards } from "../constants";
import SolutionCard from "../components/SolutionCard";

const Solutions = () => {
  return (
    <div className="md:pt-16 md:pb-12 pt-8 pb-8 ">
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <div>
          <SectionHeading>
            Dominate Dubai's Competitive Market with Expert SEO Solutions
          </SectionHeading>
          <p className="mb-4">
            In Dubai's fast-paced digital landscape, standing out among
            competitors is a challenge. Businesses struggle with high
            competition, shifting search algorithms, and the need for a strong
            online presence to attract local and international customers.
          </p>
          <p className="mb-4">
            As a leading SEO company in Dubai, we specialize in tailored Dubai
            SEO services that drive measurable growth. With years of experience
            optimizing businesses in diverse industries, we understand the
            unique challenges of the Dubai market. Our data-driven strategies
            ensure your brand ranks higher, attracts the right audience, and
            achieves long-term success.
          </p>
        </div>

        <div>
          <CardsHeading>Importance of SEO in Dubai</CardsHeading>
          <div className="flex flex-wrap justify-center gap-4">
            {seoImpCards.map((card, idx) => (
              <SolutionCard
                key={idx}
                cardIcon={card.cardIcon}
                cardTitle={card.cardTitle}
                cardDescription={card.cardDescription}
                cardIconBackground={card.iconBackground}
              />
            ))}
          </div>
        </div>

        <div className="mt-8">
          <CardsHeading>Benefits of SEO</CardsHeading>
          <div className="flex flex-wrap justify-center gap-4">
            {seoBeniCards.map((card, idx) => (
              <SolutionCard
                key={idx}
                cardIcon={card.cardIcon}
                cardTitle={card.cardTitle}
                cardDescription={card.cardDescription}
                cardIconBackground={card.iconBackground}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solutions;
