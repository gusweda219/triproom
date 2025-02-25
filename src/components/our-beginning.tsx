import React from "react";

export const OurBeginning = () => {
  return (
    <section
      id="beginning"
      className="w-full max-w-7xl mx-auto p-4 scroll-m-28"
    >
      <div className="relative min-h-[620px] bg-[url(/assets/images/success-stories-bg.jpeg)] bg-cover after:content-[''] after:absolute after:inset-0 after:bg-black/60 flex flex-col items-center justify-center p-4 rounded-2xl overflow-clip">
        <div className="relative z-10 space-y-4">
          <h2 className="text-4xl md:text-6xl text-white text-center">
            Our{" "}
            <span className="italic font-[family-name:var(--font-playfair-display)]">
              Beginning
            </span>{" "}
          </h2>
          <div className="w-full max-w-3xl flex flex-col items-center gap-4 [&>p]: text-white [& > p]: text-center">
            <p>
              We all come together from Hotelier Industry, We grew together as
              Family Concept.  Our Core is developing an Innovative hotel
              development and hospitality management company.
            </p>
            <p>
              We manage a portfolio of hotels across Indonesia and provide
              investor opportunities, hotel development services, hotel
              management services, and hospitality career opportunities to our
              partners and associates.
            </p>
            <p>
              Our corporate staff provides complete services in both business
              development and hotel management.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
