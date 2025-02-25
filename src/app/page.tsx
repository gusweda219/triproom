import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { NavBar } from "@/components/nav-bar";
import { OurContributions } from "@/components/our-contributions";
import { OurService } from "@/components/our-service";
import { OurBeginning } from "@/components/our-beginning";
import { OurValues } from "@/components/our-values";
import React from "react";

const Page = () => {
  return (
    <>
      <NavBar />
      <div className="space-y-8">
        <Hero />
        <OurValues />
        <OurBeginning />
        <OurService />
        <OurContributions />
        <Footer />
      </div>
    </>
  );
};

export default Page;
