import React from "react";

export const Hero = () => {
  return (
    <section className="relative w-full min-h-[620px] bg-[url(/assets/images/hero.jpeg)] bg-cover after:content-[''] after:absolute after:inset-0 after:bg-black/60 flex flex-col items-center justify-center p-4">
      <div className="relative z-10 flex flex-col items-center justify-center gap-8">
        <h1 className="text-4xl md:text-7xl text-white text-center">
          Get all the{" "}
          <span className="italic font-[family-name:var(--font-playfair-display)]">
            Sales
          </span>{" "}
          <br /> and Marketing
          <span className="italic font-[family-name:var(--font-playfair-display)]">
            distributions
          </span>{" "}
          <br /> in just a few{" "}
          <span className="italic font-[family-name:var(--font-playfair-display)]">
            minutes
          </span>
        </h1>
        <div className="w-full max-w-[716px] bg-gradient-to-r from-white/40 to-white/10 rounded-2xl sm:rounded-full backdrop-blur-sm px-8 py-4  text-white text-center">
          We are far more than a worldwide leader. Our Team members are
          hospitality experts placing people at the heart of what we do, and
          nurturing a real passion for service and achievement beyond limits. We
          take care of millions of guests in our experiences.
        </div>
      </div>
    </section>
  );
};
