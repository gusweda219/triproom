import { cn } from "@/lib/utils";
import { LeafIcon, PlaneIcon, StarIcon, UserRoundIcon } from "lucide-react";
import Image from "next/image";
import React from "react";

const items = [
  {
    title: "Our Core Values",
    description:
      "are what drives our company. We strive to create a respectable, stable, and enjoyable workplace, to conduct our business with integrity, to recognize and celebrate our innovative associates, to uphold quality standards, provide unparalleled service, and support the communities in our back yards.",
    icon: UserRoundIcon,
  },
  {
    title: "Our passion?",
    description:
      "Service and achievement beyond limits. Our promise? Recognize each person's value, and the talent they bring to the group and make them a proactive part of their own development.",
    icon: LeafIcon,
  },
  {
    title: "More curious",
    description:
      "more connected and more assertive in their choices and experiences, our customers aspire to more authenticity, simplicity and emotion.",
    icon: PlaneIcon,
  },
  {
    title: "Our Common Vision ",
    description:
      "is to be recognized as a highly respected industry leader in hotel development and hotel management.",
    icon: StarIcon,
  },
];

export const OurValues = () => {
  return (
    <section id="values" className="bg-[#F3F3F3] scroll-m-20">
      <div className="w-full max-w-7xl px-4 py-16 mx-auto grid lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-4xl md:text-6xl tracking-tighter">
            Our{" "}
            <span className="italic font-[family-name:var(--font-playfair-display)]">
              Values
            </span>{" "}
          </h2>
          <p>The hospitality of tomorrow is rooted in human values.</p>
          <div className="relative h-[320px] lg:h-full size-full rounded-2xl overflow-clip after:content-[''] after:absolute after:inset-0 after:bg-black/40 mt-2">
            <Image
              src="/assets/images/our-values.jpeg"
              alt=""
              fill
              className="object-cover"
            />
          </div>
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
