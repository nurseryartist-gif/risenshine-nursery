"use client";

import Link from "next/link";
import { ArrowRight, Shield, Trees } from "lucide-react";
import Image from "next/image";

const trustItems = [
  {
    title: "Most Trusted in Pune",
    description:
      "Backed by Rise N Shine Biotech's advanced plant biotechnology expertise and sustainable practices.",
  },
  {
    title: "Our Higher Standards",
    description:
      "Every plant carries the legacy of care, innovation, and a deep-rooted passion for nature.",
  },
];

const serviceCards = [
  {
    icon: Shield,
    title: "Premium Indoor Plants",
    description: "Handpicked, healthy indoor plants to purify your air and elevate your interior aesthetics.",
    href: "/products",
  },
  {
    icon: Trees,
    title: "Outdoor & Garden Plants",
    description: "Robust, weather-resistant varieties to build and flourish your outdoor garden green haven.",
    href: "/products",
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-14 bg-[#f9f9f9] overflow-visible">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start">
        
        {/* ── LEFT COLUMN ── */}
        <div>
          <p className="font-semibold uppercase tracking-[2.5px] mb-3 md:mb-4 text-[#8fbe3c] text-[13px] sm:text-[14px] md:text-[15px]">
            Welcome to Rise N Shine Nursery
          </p>

          <h2 className=" font-bold text-[#203a20] leading-tight text-3xl sm:text-4xl md:text-[44px] mb-4 md:mb-6">
            We'll Help You To
            <br />
            Grow Your Dream{" "}
            <span className="whitespace-nowrap">Garden</span>
          </h2>

          <p className="text-[#121808] leading-relaxed text-sm sm:text-base mb-3 md:mb-4">
            Welcome to Rise N Shine Nursery — a green haven where ornamental beauty meets expert care. Explore a vibrant range of flowering, indoor, and outdoor plants nurtured with Love in Theur.
          </p>
        
          <div className="bg-white rounded-2xl flex items-center gap-4 sm:gap-6 mb-6 md:mb-9 px-5 sm:px-6 md:px-7 py-4 sm:py-5 border border-[#e0eac8]">
            <div className="flex-1 text-center">
              <div className="font-bold text-[#1a2e1a] leading-none mb-1 text-2xl sm:text-3xl md:text-[36px]">
                45+
              </div>
              <div className="text-[#8fbe3c] text-[11px] sm:text-[12px] md:text-[16px] font-bold">
                Trusted by <br /> Countries
              </div>
            </div>

            <div className="flex-shrink-0 self-stretch w-px bg-[#e0eac8]" />

            <div className="flex-1 text-center">
              <div className="font-bold text-[#1a2e1a] leading-tight mb-1 text-xl sm:text-2xl md:text-[32px]">
                Globally
              </div>
              <div className="text-[#8fbe3c] text-[11px] sm:text-[12px] md:text-[16px] font-bold">
                Supply
              </div>
            </div>
          </div>

          {/* CTA Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg font-bold text-white bg-[#8fbe3c] px-5 sm:px-6 py-3 sm:py-3.5 text-[14px] sm:text-[15px] hover:bg-[#8a9430] transition-colors"
            >
              Discover Our Story <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="relative mt-8 lg:mt-0 overflow-visible">
          
          {/* Pata leaf — hidden on mobile/tablet, visible on desktop */}
          <div className="hidden xl:block absolute pointer-events-none z-10"
            style={{
              top: "0px",
              right: "-364px",
              transformOrigin: "top right",
              animation: "flutter 5s ease-in-out infinite",
            }}>
            <Image
              src="/images/pata.png"
              alt=""
              width={200}
              height={160}
              className="pointer-events-none"
            />
          </div>

          {/* Service Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-[2] mb-4">
            {serviceCards.map(({ icon: Icon, title, description, href }) => (
              <div
                key={title}
                className="rounded-2xl bg-white border border-[#e8eed8] p-5 md:p-[22px_18px_18px]"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold leading-snug text-[#1b2d23] text-[15px] sm:text-[16px] md:text-[17px] max-w-[130px]">
                    {title}
                  </h4>
                  <div className="flex items-center justify-center rounded-lg w-10 h-10 md:w-11 md:h-11 bg-[#eef6e6] flex-shrink-0">
                    <Icon size={20} className="text-[#99A537]" />
                  </div>
                </div>

                <hr className="border-t border-[#e8eed8] my-2 md:my-2.5" />

                <p className="text-[#8a9e8a] leading-relaxed mb-3 text-[13px] md:text-[14px]">
                  {description}
                </p>

                <Link
                  href={href}
                  className="inline-flex items-center gap-1 font-medium text-[#99A537] text-[13px] md:text-[14px] hover:gap-2 transition-all"
                >
                  Learn More <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div className="rounded-2xl overflow-hidden w-full h-[250px] sm:h-[280px] md:h-[300px] lg:h-[333px] relative z-[2]">
            <img src="/images/ficus-1.jpg"
              alt="Rise N Shine Nursery"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Tob pot — hidden on mobile/tablet, visible on desktop */}
          <div className="hidden xl:block absolute pointer-events-none z-10"
            style={{
              bottom: "-15px",
              left: "-845px",
              transformOrigin: "bottom center",
              animation: "sway 4s ease-in-out infinite",
            }}>
            <Image
              src="/images/tob.png"
              alt=""
              width={130}
              height={130}
              className="pointer-events-none"
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes sway {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
        @keyframes flutter {
          0%, 100% { transform: rotate(0deg) translateY(0); }
          50% { transform: rotate(-6deg) translateY(4px); }
        }
      `}</style>
    </section>
  );
}