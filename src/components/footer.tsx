import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";
import React from "react";

const items = [
  {
    icon: PhoneIcon,
    text: "+62 821 4555 0400",
  },
  {
    icon: MapPinIcon,
    text: "Jl. Kebo Iwa Utara Gang Panda No. 6-7, Denpasar Utara, Denpasar, Bali 80361",
  },
  {
    icon: MailIcon,
    text: "info@triproom.id",
  },
];

export const Footer = () => {
  return (
    <footer className="w-full min-h-[360px] bg-primary flex flex-col justify-center">
      <div className="size-full max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
        <Image
          src="/assets/images/logo.png"
          alt="logo"
          width={186}
          height={32}
          className="object-contain"
        />
        <div className="space-y-4">
          <p className="text-xl font-bold text-white">Contacts</p>
          <div className="w-full max-w-[280px]">
            {items.map((item, i) => (
              <div key={i} className="flex gap-4">
                <item.icon className="fill-white size-4" />
                <p className="flex-1 text-white">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="text-white">© 2025 Trip Room Powered by CV Maiharta</p>
        </div>
      </div>
    </footer>
  );
};
