import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { NavBar } from "@/components/nav-bar";
import { Package } from "@/components/package";
import { SuccessStories } from "@/components/success-stories";
import { Value } from "@/components/value";
import React from "react";

const Page = () => {
  return (
    <>
      <NavBar />
      <div className="space-y-8">
        <Hero />
        <Value />
        <Package />
        <SuccessStories />
        <Footer />
      </div>
    </>
  );
};

export default Page;
