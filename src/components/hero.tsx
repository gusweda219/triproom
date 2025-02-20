import React from "react";

export const Hero = () => {
  return (
    <section className="relative w-full min-h-[620px] bg-[url(/assets/images/hero.jpeg)] bg-cover after:content-[''] after:absolute after:inset-0 after:bg-black/60 flex flex-col items-center justify-center p-4">
      <div className="relative z-10 flex flex-col items-center justify-center gap-8">
        <div className="w-full max-w-[716px] bg-gradient-to-r from-white/40 to-white/10 rounded-full backdrop-blur-sm px-8 py-4  text-white text-center">
          Triproom.id helps hotel owners, investors, and stakeholders enhance
          profitability, streamline operations, and build a successful
          hospitality business.
        </div>
        <h1 className="text-4xl md:text-7xl text-white text-center">
          Maximize Your{" "}
          <span className="italic font-[family-name:var(--font-playfair-display)]">
            Hotel
          </span>{" "}
          <br /> Investment
          <span className="italic font-[family-name:var(--font-playfair-display)]">
            with
          </span>{" "}
          <br /> Industrial{" "}
          <span className="italic font-[family-name:var(--font-playfair-display)]">
            Experts!
          </span>
        </h1>
      </div>
    </section>
  );
};
