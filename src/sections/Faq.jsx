import React from "react";
import SectionHeading from "../components/SectionHeading";
import faqIcon from "../assets/faq/faq-icon.svg";
import { Tabs } from "antd";
const onChange = (key) => {
  console.log(key);
};
const items = [
  {
    key: "1",
    label: "General FAQ",
    children: (
      <div className="mt-8">
        <div className="md:p-8 p-4 rounded-lg bg-white">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            How long does it take to see results from SEO?
          </h5>
          <p>
            SEO is a long-term strategy, and results depend on several factors,
            including industry competition, website history, and the
            effectiveness of the SEO strategy. Typically, you may start seeing
            noticeable improvements in rankings, traffic, and conversions within
            3 to 6 months. However, more competitive industries may take 6 to 12
            months or longer for significant results. Consistency and quality in
            SEO efforts are key to sustained growth.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            How do you measure the success of your SEO campaigns?
          </h5>
          <p>
            We track SEO success using key performance indicators (KPIs), such
            as:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Organic Traffic: The number of visitors from search engines.
            </li>
            <li className="list-disc">
              Keyword Rankings: Improvements in rankings for targeted keywords.
            </li>
            <li className="list-disc">
              Click-Through Rate (CTR): The percentage of users who click on
              search results.
            </li>
            <li className="list-disc">
              Domain Authority & Backlinks: Growth in high-quality backlinks
            </li>
          </ul>
          <p>
            Conversions & ROI: The impact on leads, sales, or other business
            goals.We use tools like Google Analytics, Google Search Console,
            SEMrush, and Ahrefs to monitor performance and provide detailed
            reports.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            What is the difference between on-page and off-page SEO?
          </h5>
          <ul className="ms-6">
            <li className="list-disc">
              On-Page SEO refers to optimizations made on the website itself,
              such as keyword optimization, content quality, meta tags, internal
              linking, and page speed. Think of it as optimizing the "inside" of
              your store.
            </li>
            <li className="list-disc">
              Off-Page SEO involves external factors that influence your
              rankings, such as backlinks, social media signals, and brand
              mentions. It's like building your store's reputation through
              word-of-mouth and partnerships. Both are essential for a
              well-rounded SEO strategy.
            </li>
          </ul>
          <p>Both are essential for a well-rounded SEO strategy.</p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you provide technical SEO audits?
          </h5>
          <p>
            Yes, we offer comprehensive technical SEO audits to identify and
            resolve issues that may affect search rankings. Our audits include:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Website speed and performance analysis
            </li>
            <li className="list-disc">
              Mobile-friendliness and Core Web Vitals assessment
            </li>
            <li>Indexing and crawlability checks</li>
            <li>Structured data and schema implementation</li>
            <li>Fixing broken links, redirects, and duplicate content</li>
          </ul>
          <p>
            Our team ensures your website is technically optimized for better
            search engine visibility.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you offer content marketing services as part of your SEO
            packages?
          </h5>
          <p>
            Yes, content marketing is an essential part of our SEO strategy. We
            provide:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              SEO-optimized blog writing to improve organic traffic
            </li>
            <li className="list-disc">
              Website content optimization for better engagement and rankings
            </li>
            <li>
              Infographics, videos, and visual content to enhance user
              experience
            </li>
            <li>
              Content strategy development based on keyword research and
              competitor analysis
            </li>
            <li>Fixing broken links, redirects, and duplicate content</li>
          </ul>
          <p>
            High-quality content plays a crucial role in ranking well on search
            engines, and we integrate it seamlessly with our SEO efforts.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            What kind of reporting do you provide?
          </h5>
          <p>
            We provide detailed, transparent, and data-driven reports,
            including:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Monthly SEO performance reports with traffic, rankings, and
              conversions
            </li>
            <li className="list-disc">
              Google Analytics & Search Console insights
            </li>
            <li>Backlink analysis and competitor comparisons</li>
            <li>Recommendations for ongoing optimization</li>
          </ul>
          <p>
            Our reports ensure you understand how your SEO campaign is
            progressing and where improvements can be made.
          </p>
        </div>
        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you offer SEO for E-commerce websites?
          </h5>
          <p>
            Yes, we specialize in E-commerce SEO to help online stores improve
            visibility and sales. Our services include:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Product page optimization for better rankings
            </li>
            <li className="list-disc">
              Google Analytics & Search Console insights
            </li>
            <li>Category structure and internal linking strategies</li>
            <li>
              Technical SEO for platforms like Shopify, WooCommerce, and Magento
            </li>
            <li>
              Schema markup for rich snippets (e.g., product reviews, pricing)
            </li>
            <li>
              Conversion rate optimization (CRO) for better sales performance
            </li>
          </ul>
          <p>
            We tailor our strategies to maximize organic traffic and revenue for
            e-commerce businesses.
          </p>
        </div>
      </div>
    ),
  },
  {
    key: "2",
    label: "Dubai-Specific SEO FAQs",
    children: (
      <div className="mt-8">
        <div className="md:p-8 p-4 rounded-lg bg-white">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            How long does it take to see results from SEO? - 4.1
          </h5>
          <p>
            SEO is a long-term strategy, and results depend on several factors,
            including industry competition, website history, and the
            effectiveness of the SEO strategy. Typically, you may start seeing
            noticeable improvements in rankings, traffic, and conversions within
            3 to 6 months. However, more competitive industries may take 6 to 12
            months or longer for significant results. Consistency and quality in
            SEO efforts are key to sustained growth.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            How do you measure the success of your SEO campaigns?
          </h5>
          <p>
            We track SEO success using key performance indicators (KPIs), such
            as:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Organic Traffic: The number of visitors from search engines.
            </li>
            <li className="list-disc">
              Keyword Rankings: Improvements in rankings for targeted keywords.
            </li>
            <li className="list-disc">
              Click-Through Rate (CTR): The percentage of users who click on
              search results.
            </li>
            <li className="list-disc">
              Domain Authority & Backlinks: Growth in high-quality backlinks
            </li>
          </ul>
          <p>
            Conversions & ROI: The impact on leads, sales, or other business
            goals.We use tools like Google Analytics, Google Search Console,
            SEMrush, and Ahrefs to monitor performance and provide detailed
            reports.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            What is the difference between on-page and off-page SEO?
          </h5>
          <ul className="ms-6">
            <li className="list-disc">
              On-Page SEO refers to optimizations made on the website itself,
              such as keyword optimization, content quality, meta tags, internal
              linking, and page speed. Think of it as optimizing the "inside" of
              your store.
            </li>
            <li className="list-disc">
              Off-Page SEO involves external factors that influence your
              rankings, such as backlinks, social media signals, and brand
              mentions. It's like building your store's reputation through
              word-of-mouth and partnerships. Both are essential for a
              well-rounded SEO strategy.
            </li>
          </ul>
          <p>Both are essential for a well-rounded SEO strategy.</p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you provide technical SEO audits?
          </h5>
          <p>
            Yes, we offer comprehensive technical SEO audits to identify and
            resolve issues that may affect search rankings. Our audits include:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Website speed and performance analysis
            </li>
            <li className="list-disc">
              Mobile-friendliness and Core Web Vitals assessment
            </li>
            <li>Indexing and crawlability checks</li>
            <li>Structured data and schema implementation</li>
            <li>Fixing broken links, redirects, and duplicate content</li>
          </ul>
          <p>
            Our team ensures your website is technically optimized for better
            search engine visibility.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you offer content marketing services as part of your SEO
            packages?
          </h5>
          <p>
            Yes, content marketing is an essential part of our SEO strategy. We
            provide:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              SEO-optimized blog writing to improve organic traffic
            </li>
            <li className="list-disc">
              Website content optimization for better engagement and rankings
            </li>
            <li>
              Infographics, videos, and visual content to enhance user
              experience
            </li>
            <li>
              Content strategy development based on keyword research and
              competitor analysis
            </li>
            <li>Fixing broken links, redirects, and duplicate content</li>
          </ul>
          <p>
            High-quality content plays a crucial role in ranking well on search
            engines, and we integrate it seamlessly with our SEO efforts.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            What kind of reporting do you provide?
          </h5>
          <p>
            We provide detailed, transparent, and data-driven reports,
            including:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Monthly SEO performance reports with traffic, rankings, and
              conversions
            </li>
            <li className="list-disc">
              Google Analytics & Search Console insights
            </li>
            <li>Backlink analysis and competitor comparisons</li>
            <li>Recommendations for ongoing optimization</li>
          </ul>
          <p>
            Our reports ensure you understand how your SEO campaign is
            progressing and where improvements can be made.
          </p>
        </div>
        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you offer SEO for E-commerce websites?
          </h5>
          <p>
            Yes, we specialize in E-commerce SEO to help online stores improve
            visibility and sales. Our services include:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Product page optimization for better rankings
            </li>
            <li className="list-disc">
              Google Analytics & Search Console insights
            </li>
            <li>Category structure and internal linking strategies</li>
            <li>
              Technical SEO for platforms like Shopify, WooCommerce, and Magento
            </li>
            <li>
              Schema markup for rich snippets (e.g., product reviews, pricing)
            </li>
            <li>
              Conversion rate optimization (CRO) for better sales performance
            </li>
          </ul>
          <p>
            We tailor our strategies to maximize organic traffic and revenue for
            e-commerce businesses.
          </p>
        </div>
      </div>
    ),
  },
  {
    key: "3",
    label: "Pricing & Process FAQs",
    children: (
      <div className="mt-8">
        <div className="md:p-8 p-4 rounded-lg bg-white">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            How long does it take to see results from SEO - 1.1 ?
          </h5>
          <p>
            SEO is a long-term strategy, and results depend on several factors,
            including industry competition, website history, and the
            effectiveness of the SEO strategy. Typically, you may start seeing
            noticeable improvements in rankings, traffic, and conversions within
            3 to 6 months. However, more competitive industries may take 6 to 12
            months or longer for significant results. Consistency and quality in
            SEO efforts are key to sustained growth.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            How do you measure the success of your SEO campaigns - 1.1 ?
          </h5>
          <p>
            We track SEO success using key performance indicators (KPIs), such
            as:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Organic Traffic: The number of visitors from search engines.
            </li>
            <li className="list-disc">
              Keyword Rankings: Improvements in rankings for targeted keywords.
            </li>
            <li className="list-disc">
              Click-Through Rate (CTR): The percentage of users who click on
              search results.
            </li>
            <li className="list-disc">
              Domain Authority & Backlinks: Growth in high-quality backlinks
            </li>
          </ul>
          <p>
            Conversions & ROI: The impact on leads, sales, or other business
            goals.We use tools like Google Analytics, Google Search Console,
            SEMrush, and Ahrefs to monitor performance and provide detailed
            reports.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            What is the difference between on-page and off-page SEO - 1.1?
          </h5>
          <ul className="ms-6">
            <li className="list-disc">
              On-Page SEO refers to optimizations made on the website itself,
              such as keyword optimization, content quality, meta tags, internal
              linking, and page speed. Think of it as optimizing the "inside" of
              your store.
            </li>
            <li className="list-disc">
              Off-Page SEO involves external factors that influence your
              rankings, such as backlinks, social media signals, and brand
              mentions. It's like building your store's reputation through
              word-of-mouth and partnerships. Both are essential for a
              well-rounded SEO strategy.
            </li>
          </ul>
          <p>Both are essential for a well-rounded SEO strategy.</p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you provide technical SEO audits? - 1.1
          </h5>
          <p>
            Yes, we offer comprehensive technical SEO audits to identify and
            resolve issues that may affect search rankings. Our audits include:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Website speed and performance analysis
            </li>
            <li className="list-disc">
              Mobile-friendliness and Core Web Vitals assessment
            </li>
            <li>Indexing and crawlability checks</li>
            <li>Structured data and schema implementation</li>
            <li>Fixing broken links, redirects, and duplicate content</li>
          </ul>
          <p>
            Our team ensures your website is technically optimized for better
            search engine visibility.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you offer content marketing services as part of your SEO
            packages? - 1.1
          </h5>
          <p>
            Yes, content marketing is an essential part of our SEO strategy. We
            provide:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              SEO-optimized blog writing to improve organic traffic
            </li>
            <li className="list-disc">
              Website content optimization for better engagement and rankings
            </li>
            <li>
              Infographics, videos, and visual content to enhance user
              experience
            </li>
            <li>
              Content strategy development based on keyword research and
              competitor analysis
            </li>
            <li>Fixing broken links, redirects, and duplicate content</li>
          </ul>
          <p>
            High-quality content plays a crucial role in ranking well on search
            engines, and we integrate it seamlessly with our SEO efforts.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            What kind of reporting do you provide? - 1.1
          </h5>
          <p>
            We provide detailed, transparent, and data-driven reports,
            including:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Monthly SEO performance reports with traffic, rankings, and
              conversions
            </li>
            <li className="list-disc">
              Google Analytics & Search Console insights
            </li>
            <li>Backlink analysis and competitor comparisons</li>
            <li>Recommendations for ongoing optimization</li>
          </ul>
          <p>
            Our reports ensure you understand how your SEO campaign is
            progressing and where improvements can be made.
          </p>
        </div>
        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you offer SEO for E-commerce websites? - 1.1
          </h5>
          <p>
            Yes, we specialize in E-commerce SEO to help online stores improve
            visibility and sales. Our services include:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Product page optimization for better rankings
            </li>
            <li className="list-disc">
              Google Analytics & Search Console insights
            </li>
            <li>Category structure and internal linking strategies</li>
            <li>
              Technical SEO for platforms like Shopify, WooCommerce, and Magento
            </li>
            <li>
              Schema markup for rich snippets (e.g., product reviews, pricing)
            </li>
            <li>
              Conversion rate optimization (CRO) for better sales performance
            </li>
          </ul>
          <p>
            We tailor our strategies to maximize organic traffic and revenue for
            e-commerce businesses.
          </p>
        </div>
      </div>
    ),
  },
  {
    key: "4",
    label: "Company & Expertise FAQs",
    children: (
      <div className="mt-8">
        <div className="md:p-8 p-4 rounded-lg bg-white">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            How long does it take to see results from SEO? - 2.1
          </h5>
          <p>
            SEO is a long-term strategy, and results depend on several factors,
            including industry competition, website history, and the
            effectiveness of the SEO strategy. Typically, you may start seeing
            noticeable improvements in rankings, traffic, and conversions within
            3 to 6 months. However, more competitive industries may take 6 to 12
            months or longer for significant results. Consistency and quality in
            SEO efforts are key to sustained growth.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            How do you measure the success of your SEO campaigns? - 2.2
          </h5>
          <p>
            We track SEO success using key performance indicators (KPIs), such
            as:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Organic Traffic: The number of visitors from search engines.
            </li>
            <li className="list-disc">
              Keyword Rankings: Improvements in rankings for targeted keywords.
            </li>
            <li className="list-disc">
              Click-Through Rate (CTR): The percentage of users who click on
              search results.
            </li>
            <li className="list-disc">
              Domain Authority & Backlinks: Growth in high-quality backlinks
            </li>
          </ul>
          <p>
            Conversions & ROI: The impact on leads, sales, or other business
            goals.We use tools like Google Analytics, Google Search Console,
            SEMrush, and Ahrefs to monitor performance and provide detailed
            reports.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            What is the difference between on-page and off-page SEO? - 2.3
          </h5>
          <ul className="ms-6">
            <li className="list-disc">
              On-Page SEO refers to optimizations made on the website itself,
              such as keyword optimization, content quality, meta tags, internal
              linking, and page speed. Think of it as optimizing the "inside" of
              your store.
            </li>
            <li className="list-disc">
              Off-Page SEO involves external factors that influence your
              rankings, such as backlinks, social media signals, and brand
              mentions. It's like building your store's reputation through
              word-of-mouth and partnerships. Both are essential for a
              well-rounded SEO strategy.
            </li>
          </ul>
          <p>Both are essential for a well-rounded SEO strategy.</p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you provide technical SEO audits? - 2.4
          </h5>
          <p>
            Yes, we offer comprehensive technical SEO audits to identify and
            resolve issues that may affect search rankings. Our audits include:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Website speed and performance analysis
            </li>
            <li className="list-disc">
              Mobile-friendliness and Core Web Vitals assessment
            </li>
            <li>Indexing and crawlability checks</li>
            <li>Structured data and schema implementation</li>
            <li>Fixing broken links, redirects, and duplicate content</li>
          </ul>
          <p>
            Our team ensures your website is technically optimized for better
            search engine visibility.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you offer content marketing services as part of your SEO
            packages?- 2.4
          </h5>
          <p>
            Yes, content marketing is an essential part of our SEO strategy. We
            provide:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              SEO-optimized blog writing to improve organic traffic
            </li>
            <li className="list-disc">
              Website content optimization for better engagement and rankings
            </li>
            <li>
              Infographics, videos, and visual content to enhance user
              experience
            </li>
            <li>
              Content strategy development based on keyword research and
              competitor analysis
            </li>
            <li>Fixing broken links, redirects, and duplicate content</li>
          </ul>
          <p>
            High-quality content plays a crucial role in ranking well on search
            engines, and we integrate it seamlessly with our SEO efforts.
          </p>
        </div>

        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            What kind of reporting do you provide? - 2.5
          </h5>
          <p>
            We provide detailed, transparent, and data-driven reports,
            including:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Monthly SEO performance reports with traffic, rankings, and
              conversions
            </li>
            <li className="list-disc">
              Google Analytics & Search Console insights
            </li>
            <li>Backlink analysis and competitor comparisons</li>
            <li>Recommendations for ongoing optimization</li>
          </ul>
          <p>
            Our reports ensure you understand how your SEO campaign is
            progressing and where improvements can be made.
          </p>
        </div>
        <div className="md:p-8 p-4 rounded-lg bg-white mt-8">
          <h5 className="md:text-xl text-[16px] font-bold mb-4">
            Do you offer SEO for E-commerce websites? - 2.6
          </h5>
          <p>
            Yes, we specialize in E-commerce SEO to help online stores improve
            visibility and sales. Our services include:
          </p>
          <ul className="ms-6">
            <li className="list-disc">
              Product page optimization for better rankings
            </li>
            <li className="list-disc">
              Google Analytics & Search Console insights
            </li>
            <li>Category structure and internal linking strategies</li>
            <li>
              Technical SEO for platforms like Shopify, WooCommerce, and Magento
            </li>
            <li>
              Schema markup for rich snippets (e.g., product reviews, pricing)
            </li>
            <li>
              Conversion rate optimization (CRO) for better sales performance
            </li>
          </ul>
          <p>
            We tailor our strategies to maximize organic traffic and revenue for
            e-commerce businesses.
          </p>
        </div>
      </div>
    ),
  },
];

const Faq = () => {
  return (
    <section className="md:pt-8 md:pb-8 pt-8 pb-8 overflow-hidden bg-[#F2F2F2]">
      <div className="max-w-5xl mx-auto px-4 md:px-0">
        <div>
          <SectionHeading>
            <div className="flex md:flex-row flex-col justify-center md:gap-8 gap-0 text-center ">
              Frequently Asked Questions
              <img
                src={faqIcon}
                alt=""
                className="w-[32px] h-[32px] m-auto md:t-0 mt-3"
              />
            </div>
          </SectionHeading>
        </div>

        <div>
          {/* tabs-panes */}
          <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
        </div>
      </div>
    </section>
  );
};

export default Faq;
