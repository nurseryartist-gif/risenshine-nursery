"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link"; // 1. Import Link
import { ArrowUpRight } from "lucide-react";

const exhibitions = [
  {
    id: 1,
    title: "IPM 2024-25",
    date: "22 Jun 2025",
    location: "Agriculture College Ground, Pune",
    image: "/images/A-37-1-1.webp",
    slug: "/", // 2. Added a slug for the URL
  },
  {
    id: 2,
    title: "IFTF 2024",
    date: "22 Jun 2025",
    location: "Agriculture College Ground, Pune",
    image: "/images/P-2-3-3.webp",
    slug: "/",
  },
  {
    id: 3,
    title: "IPM 2023",
    date: "22 Jun 2025",
    location: "Agriculture College Ground, Pune",
    image: "/images/A-29-1-1.webp",
    slug: "/",
  },
  {
    id: 4,
    title: "IFTF 2023",
    date: "22 Jun 2025",
    location: "Agriculture College Ground, Pune",
    image: "/images/Floriculture-3.webp",
    slug: "/",
  },
];

const ExhibitionSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#f0efe8]">
      {/* ── BACKGROUND LAYER 1 ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="relative w-full lg:w-[46%] h-full">
          <Image
            src="/images/exhibitions-1.jpg"
            alt="Exhibition background"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-[#1b3d35]/40" />
        </div>
      </div>

      {/* ── BACKGROUND LAYER 2 ── */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage: "url('/images/bg-1.jpg')",
          backgroundRepeat: "repeat",
          backgroundSize: "400px",
          opacity: 0.04,
        }}
      />

      {/* ── CONTENT ── */}
      <div className="relative z-10">
        {/* TOP AREA */}
        <div className="flex flex-col lg:flex-row">
          <div className="hidden lg:flex relative lg:w-[46%] h-[200px] lg:h-[240px] flex-shrink-0">
            <div className="absolute -top-8 -left-8 lg:w-[320px] lg:h-[320px] z-20 pointer-events-none">
              <Image
                src="/images/flower.png"
                alt="flower decoration"
                fill
                className="object-contain drop-shadow-xl"
              />
            </div>
          </div>

          <div className="relative lg:w-[54%] flex-shrink-0 flex items-center">
            <div className="px-10 py-8 lg:py-12">
              <h2 className=" font-bold text-white lg:text-[#203a20] leading-tight text-3xl sm:text-4xl md:text-[44px]">
                Our Recent Exhibitions
              </h2>
              <div className="flex items-center gap-2 mt-3">
                <span className="block w-[12px] h-[12px] rounded-full bg-[#b5c98a]" />
                <span className="block w-[8px] h-[8px] rounded-full bg-[#6b8e23]" />
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM AREA (Grid) */}
        <div className="pb-12 pt-1">
          <div className="max-w-[1320px] mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {exhibitions.map((item) => (
                /* 3. Wrapped the card in a Link component */
                <Link 
                  href={`/exhibitions/${item.slug}`} 
                  key={item.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-stone-100 flex flex-col cursor-pointer"
                >
                  <div className="relative w-full" style={{ paddingBottom: "100%" }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="px-4 pt-4 pb-5 flex flex-col flex-grow">
                    <div className="flex justify-between items-start">
                      <h3 className="text-[14px] md:text-[15px] font-semibold text-[#1b2d23] leading-snug group-hover:text-[#99A537] transition-colors">
                        {item.title}
                      </h3>
                      <ArrowUpRight
                        size={18}
                        className="text-[#8a9e8a] group-hover:text-[#99A537] transition-colors flex-shrink-0"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExhibitionSection;