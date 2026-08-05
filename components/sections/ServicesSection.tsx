"use client";

import Link from "next/link";
import Image from "next/image";
import { SERVICES } from "@/lib/data";

const serviceFeatures = [
  ["Custom garden design", "Climate-friendly plant selection", "Regular maintenance services"],
  ["Shipping Cost Low", "Trusted Gardening Partners", "Yard Garden Cleaning"],
  ["Plant selection & setup", "Maintenance & support", "Trusted Gardening Partners"],
];

const serviceIcons = [
  <Image 
    key="1"
    src="/images/svg/01.svg"
    alt="Service icon"
    width={52}
    height={52}
  />,
  <Image 
    key="2"
    src="/images/svg/02.svg"
    alt="Service icon"
    width={52}
    height={52}
  />,
  <Image 
    key="3"
    src="/images/svg/03.svg"
    alt="Service icon"
    width={52}
    height={52}
  />,
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-visible">
      
      {/* ── TOP HALF — bg.jpg + heading ── */}
      <div
        className="relative overflow-hidden pt-12 sm:pt-16 md:pt-20 lg:pt-[80px] pb-[180px] sm:pb-[220px] md:pb-[280px] lg:pb-[364px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/bg-22.jpeg')",
        }}
      >
        {/* Left shape — large plant */}
        <div className="hidden lg:block absolute left-[2%] md:left-[3%] lg:left-[5%] top-[20%] md:top-[25%] lg:top-[30%] pointer-events-none z-[2]">
          <Image
            src="/images/shape-1.png"
            alt=""
            width={320}
            height={500}
            className="object-contain object-left-bottom w-[200px] md:w-[260px] lg:w-[320px]"
          />
        </div>

        {/* Right shape — leaves */}
        {/* <div className="hidden md:block absolute right-[2%] md:right-[3%] lg:right-[5%] top-[65%] md:top-[68%] lg:top-[70%] -translate-y-1/2 pointer-events-none z-[2]">
          <Image
            src="/images/shape-2.png"
            alt=""
            width={120}
            height={300}
            className="object-contain object-right-center w-[80px] md:w-[100px] lg:w-[120px]"
          />
        </div> */}

        {/* Section Header */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-14 text-center z-[3]">
          <p className="font-semibold uppercase tracking-[2px] sm:tracking-[2.5px] md:tracking-[3px] mb-3 md:mb-4 text-[#8fbe3c] text-[13px] sm:text-[14px] md:text-[15px]">
            Book Your Favorite Service Now!
          </p>
          <h2 className=" font-bold text-white leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-[58px]">
  Our Expertise
</h2>
        </div>
      </div>

      {/* ── CARDS — pulled up to overlap the dark section ── */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-14 z-10 pb-12 sm:pb-16 md:pb-20 lg:pb-[100px] -mt-[140px] sm:-mt-[180px] md:-mt-[220px] lg:-mt-[282px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className="flex flex-col rounded-2xl overflow-hidden bg-white border border-[#8fbe3c]/20 shadow-lg transition-transform hover:scale-105 duration-300"
            >
              {/* Top — icon + title + desc */}
              <div className="p-5 sm:p-6 md:p-7 lg:p-8 pb-4 sm:pb-5 md:pb-6 border-b border-[#e0e8cc]">
                <div className="mb-3 md:mb-4 lg:mb-5">
                  <div className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] md:w-[52px] md:h-[52px]">
                    {serviceIcons[i]}
                  </div>
                </div>
                <h3 className=" font-bold mb-2 md:mb-3 text-[#1b2d23] text-xl sm:text-[21px] md:text-[22px] lg:text-[23px]">
                  {service.title}
                </h3>
                <p className="text-[#6a7e6a] leading-relaxed text-[13px] sm:text-[14px] md:text-[15px]">
                  {service.description}
                </p>
              </div>

              {/* Bottom — list + button */}
              <div className="p-5 sm:p-6 md:p-7 lg:p-8 pt-4 sm:pt-5 md:pt-6 flex flex-col gap-4 sm:gap-5 flex-1 bg-[#f0f4e4]">
                <ul className="flex flex-col gap-2 sm:gap-2.5">
                  {serviceFeatures[i].map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-[#3a5a3a] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[15.5px]"
                    >
                      <span className="inline-block rounded-full flex-shrink-0 w-1.5 h-1.5 bg-[#8fbe3c]" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* <Link
                  href="/services"
                  className="flex items-center justify-between w-full rounded-lg px-4 sm:px-5 py-2.5 sm:py-3 font-semibold transition-all duration-200 hover:bg-[#8fbe3c] hover:text-white bg-transparent border-2 border-[#8fbe3c] text-[#8fbe3c] text-[13px] sm:text-[14px] md:text-[15px] mt-auto group"
                >
                  View Details
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="-rotate-45 transition-transform group-hover:translate-x-1"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}