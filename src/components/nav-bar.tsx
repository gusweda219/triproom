"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const menus = [
  {
    title: "Values",
    url: "#values",
  },
  {
    title: "Beginning",
    url: "#beginning",
  },
  {
    title: "Service",
    url: "#service",
  },
  {
    title: "Contributions",
    url: "#contributions",
  },
];

export const NavBar = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const handleScroll = () => {
    const position = window.scrollY;
    setScrollPosition(position);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });

  return (
    <div
      className={cn(
        "fixed z-50 w-full transition-all",
        scrollPosition >= 40 && "bg-primary"
      )}
    >
      <div className="max-w-7xl mx-auto p-4 flex items-center justify-between">
        <Image
          src="/assets/images/logo.png"
          alt="logo"
          width={186}
          height={32}
          className="object-contain"
        />
        <nav className="list-none hidden lg:flex items-center gap-8">
          {menus.map((menu, i) => (
            <li key={i} className="text-white">
              <Link href={menu.url}>{menu.title}</Link>
            </li>
          ))}
        </nav>
      </div>
    </div>
  );
};
