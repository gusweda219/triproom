import Image from "next/image";
import React from "react";

const items = [
  {
    title: "Hotel Management",
    description: "Optimize operations and enhance business efficiency",
    imageUrl: "/assets/images/package-1.jpeg",
  },
  {
    title: "Sales & Marketing Strategy",
    description:
      "Maximize bookings with digital marketing and extensive networks",
    imageUrl: "/assets/images/package-2.jpeg",
  },
  {
    title: "Hotel Development",
    description:
      "From acquisitions to new property development, we provide expert guidance.",
    imageUrl: "/assets/images/package-3.jpeg",
  },
  {
    title: "Guest Experience Enhancement",
    description:
      "Elevate guest satisfaction with premium services and innovative strategies",
    imageUrl: "/assets/images/package-4.jpeg",
  },
];

export const Package = () => {
  return (
    <section className="w-full max-w-7xl mx-auto p-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-4xl md:text-6xl">
          <span className="italic font-[family-name:var(--font-playfair-display)]">
            Our
          </span>{" "}
          <br /> Service
        </h2>
        <p>Want to learn more? Discover our full range of services here</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {items.map((item, i) => (
          <div key={i} className="relative w-full h-[424px]">
            <div className="relative size-full rounded-xl overflow-clip after:content-[''] after:absolute after:inset-0 after:bg-black/40">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 p-4">
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <p className="text-white">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
