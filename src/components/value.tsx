import { cn } from "@/lib/utils";
import { LeafIcon, PlaneIcon, StarIcon, UserRoundIcon } from "lucide-react";
import React from "react";

const items = [
  {
    title: "Professional Hotel Management",
    description:
      "From operations to branding, we ensure your hotel stays competitive.",
    icon: UserRoundIcon,
  },
  {
    title: "Effective Marketing Strategies",
    description:
      "Increase bookings with digital marketing, SEO, and social media campaigns.",
    icon: LeafIcon,
  },
  {
    title: "Revenue & ROI Growth",
    description:
      "Optimize income from multiple sources, including rooms, F&B, spa, and transport services.",
    icon: PlaneIcon,
  },
  {
    title: "Experienced Team",
    description: "Led by industry experts with years of hands-on experience.",
    icon: StarIcon,
  },
];

export const Value = () => {
  return (
    <section className="bg-[#F3F3F3]">
      <div className="w-full max-w-7xl px-4 py-16 mx-auto grid lg:grid-cols-2 gap-8">
        <div className="flex flex-col justify-between gap-4">
          <h2 className="text-4xl md:text-6xl tracking-tighter">
            why{" "}
            <span className="italic font-[family-name:var(--font-playfair-display)]">
              Choose
            </span>{" "}
            <br /> Triproom.id?
          </h2>
          <p>
            We are a team of hospitality professionals managing a diverse
            portfolio of hotels across Indonesia. With a data-driven and
            innovative approach, we provide the best solutions to boost your
            hotel’s performance.
          </p>
        </div>
        <div>
          {items.map((item, i) => (
            <div
              key={i}
              className={cn(
                "flex gap-4 px-8 py-4 border border-primary rounded-2xl bg-secondary",
                i < items.length - 1 && "pb-12",
                i !== 0 && "-mt-8"
              )}
            >
              <div className="size-12 flex items-center justify-center rounded-full border border-primary">
                <item.icon className="fill-black stroke-none" />
              </div>
              <div className="flex-1">
                <p className="font-bold">{item.title}</p>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
