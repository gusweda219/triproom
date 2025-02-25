import Image from "next/image";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const items = [
  {
    title: "Overview of development and operations",
    description: "Optimize operations and enhance business efficiency",
    imageUrl: "/assets/images/package-1.jpeg",
    items: [
      "Acquisition of existing properties",
      "Development of new properties",
      "Analysis and evaluation",
      "Delivery of brand promise",
    ],
    content: (
      <div className="space-y-4">
        <p>
          Our innovative development team is eager to work with investors and
          partners on new projects.
        </p>
        <p>
          We believe that a strong outlook for hotel performance in a liquid
          market creates an imminent need to continue pursuing property
          acquisitions, as well as the development of new-build hotels where
          there are distinct pockets of opportunity.
        </p>
        <p>
          It takes years to conceive, design, finance, build, and finally, open
          a hotel.
        </p>
        <p>
          Our team goes through extensive due diligence, careful analysis, and
          group evaluation with each project.
        </p>
        <p>
          Every market does not justify a new hotel, and every acquisition
          opportunity must align with the company’s vision. In many cases, the
          best solution is to continue searching for the right opportunity.
        </p>
        <p>
          Triproom.id has a particular culture of commitment to its investors.
        </p>
        <p>
          We are passionate about our responsiveness to our development
          objectives, and measure success by maintaining strong relationships
          and a healthy bottom line.
        </p>
      </div>
    ),
  },
  {
    title: "Overview of sales and marketing",
    description:
      "Maximize bookings with digital marketing and extensive networks",
    imageUrl: "/assets/images/package-2.jpeg",
    items: [
      "Direct support for our hotels",
      "Performance training for hotel associates",
      "Annual revenue planning sessions",
      "Marketing and account management services",
    ],
    content: (
      <div className="space-y-4">
        <p>
          JAM ASIA PROPERTI Hospitality Management has a depth of sales and
          marketing talent at the corporate office that provides direct support
          to our hotels.
        </p>
        <p>
          We believe that our revenue growth year-after-year is enriched by
          their expertise and dedication to training, guiding, and elevating the
          performance of hotel associates.
        </p>
        <p>
          We strategically plan our revenue growth at each hotel during annual
          planning sessions, with frequent measurements and discussions to track
          progress and adjust strategies as needed.
        </p>
        <p>
          Our goal is for every hotel to perform above-plan every month with the
          support of the sales and marketing team with direct vision of leading
          the market.
        </p>
        <ul className="list-disc list-inside">
          {[
            "Social Media Marketing",
            "Email Marketing",
            "Influencer Marketing",
            "Propaganda ( Viral ) Marketing",
            "Mobile Marketing",
            "Search Engine Optimization (SEO)",
            "Pay Per Click (PPC)",
            "Global Reservation Centre",
          ].map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Overview of Management Cultures",
    description:
      "From acquisitions to new property development, we provide expert guidance.",
    imageUrl: "/assets/images/package-3.jpeg",
    items: [
      "Inspirational leaders, Staffing, Outsourcing.",
      "Improved guest experience",
      "Hands-on, on-property organization",
      "Training for all associates",
    ],
    content: (
      <div className="space-y-4">
        <p>
          Triproom.id is Compromised of inspired leaders in all facets of hotel
          management. Our combined years of practical application, experience,
          education, and formal training are the backbone of a quality
          organization that provides daily support to our hotel associates.
        </p>
        <p>
          Our hotel management departments engage with hotel managers and
          associates frequently to help drive bookings, capture incremental
          revenue, position the hotel as a stand-out amongst the competition,
          and improve the overall guest experience. We designate brand experts
          who communicate key brand information and new initiatives to the
          appropriate hotels and help create and implement hotel-specific
          strategies to drive growth and performance.
        </p>
        <p>
          Management objectives are crafted around the maximization of revenues
          and profit optimization to increase the value of each asset.
        </p>
        <p>
          We measure success by hotel revenue growth and guest satisfaction
          scores, as well as additional metrics that make the most sense for
          each hotel and market.
        </p>
      </div>
    ),
  },
];

export const OurService = () => {
  return (
    <section id="service" className="w-full max-w-7xl mx-auto p-4 scroll-m-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-4xl md:text-6xl">
          <span className="italic font-[family-name:var(--font-playfair-display)]">
            Our
          </span>{" "}
          <br /> Service
        </h2>
        <p>Want to learn more? Discover our full range of services here</p>
      </div>
      <div className="grid md:grid-cols-3 gap-4 mt-8">
        {items.map((item, i) => (
          <Dialog key={i}>
            <DialogTrigger asChild>
              <div className="relative w-full h-[424px] cursor-pointer">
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
                  <ul className="list-disc list-inside">
                    {item.items.map((item, i) => (
                      <li key={i} className="text-white">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-6xl overflow-y-scroll max-h-svh">
              <DialogHeader>
                <DialogTitle>Detail</DialogTitle>
              </DialogHeader>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative h-[400px] md:h-full size-full rounded-xl overflow-clip after:content-[''] after:absolute after:inset-0 after:bg-black/40">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                {item.content}
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </section>
  );
};
