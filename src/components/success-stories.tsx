import React from "react";

export const SuccessStories = () => {
  return (
    <section className="w-full max-w-7xl mx-auto p-4">
      <div className="relative min-h-[620px] bg-[url(/assets/images/success-stories-bg.jpeg)] bg-cover after:content-[''] after:absolute after:inset-0 after:bg-black/60 flex flex-col items-center justify-center p-4 rounded-2xl overflow-clip">
        <div className="relative z-10 space-y-4">
          <h2 className="text-4xl md:text-6xl text-white text-center">
            Success{" "}
            <span className="italic font-[family-name:var(--font-playfair-display)]">
              Stories
            </span>{" "}
            from Our Clients
          </h2>
          <div className="flex flex-col items-center [&>p]: text-white [& > p]: text-center">
            <p>
              📍 Legian Sunset Residence – Increased occupancy rate to 90%
              within six months.
            </p>
            <p>
              📍 Munari Resort Ubud – Marketing strategies that boosted direct
              bookings by 50%.
            </p>
            <p>
              📍 D’Greenfield Luxury Villa – Optimized services leading to
              higher ratings on OTA platforms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
