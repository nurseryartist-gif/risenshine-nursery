"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const advantages = [
  {
    id: 1,
    image: "/images/advantages/Group.webp",
    title: "Advanced Technology",
    description: "State-of-the-art tissue culture lab for premium plant propagation",
    number: "01",
  },
  {
    id: 2,
    image: "/images/advantages/Group-2.png",
    title: "Expert Care",
    description: "Plants nurtured by skilled horticulturists and technicians",
    number: "02",
  },
  {
    id: 3,
    image: "/images/advantages/group-3.png",
    title: "Diverse Selection",
    description: "Wide variety of ornamental, indoor & seasonal plants",
    number: "03",
  },
  {
    id: 4,
    image: "/images/advantages/group-4.webp",
    title: "Eco-Friendly",
    description: "Sustainable growing practices for a greener future",
    number: "04",
  },
  {
    id: 5,
    image: "/images/advantages/Group-5.webp",
    title: "Community First",
    description: "Women-led workforce from nearby rural villages",
    number: "05",
  },
  {
    id: 6,
    image: "/images/advantages/Group-6.webp",
    title: "Personalized Service",
    description: "Tailored solutions for retail and bulk buyers",
    number: "06",
  },
];

function Stars() {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="#8fbe3c">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function AdvantageCard({ adv }: { adv: typeof advantages[0] }) {
  return (
    <div
      className="bg-white rounded-2xl border border-[#e0eac8] flex flex-col overflow-hidden flex-shrink-0 h-[280px] sm:h-[300px] md:h-[320px] shadow-[0_6px_28px_rgba(0,0,0,0.07)]"
    >
      {/* TOP */}
      <div className="relative flex flex-col gap-3 sm:gap-4 px-5 sm:px-6 md:px-7 pt-5 sm:pt-6 md:pt-7 pb-4 sm:pb-5 md:pb-6 flex-shrink-0 h-[220px] sm:h-[240px] md:h-[260px] border-b border-dashed border-[#ddecc0]">
        {/* Number badge */}
        <div className="absolute top-4 sm:top-5 right-4 sm:right-5 w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-[#eef6e0] border border-[#c8dfa0] text-[#5a8a2e]">
          {adv.number}
        </div>

        {/* Image square */}
        <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-2xl relative flex-shrink-0 overflow-hidden bg-[#f0f6e4] border border-[#ddecc0]">
          <Image
            src={adv.image}
            alt={adv.title}
            fill
            className="object-contain p-1.5 sm:p-2"
          />
        </div>

        {/* Title */}
        <h3 className="font-['Inter'] font-bold text-[#1a2e1a] leading-snug m-0 pr-8 sm:pr-9 md:pr-10 overflow-hidden line-clamp-2 text-lg sm:text-[20px] md:text-[21px]">
          {adv.title}
        </h3>

        {/* Description */}
        <p className="text-[#6e7e6e] leading-relaxed m-0 overflow-hidden line-clamp-2 text-[13px] sm:text-[14px] md:text-[15px]">
          {adv.description}
        </p>
      </div>

      {/* BOTTOM */}
      <div className="px-5 sm:px-6 md:px-7 py-3 sm:py-3.5 md:py-4 flex-shrink-0 h-[50px] sm:h-[55px] md:h-[60px] bg-[#f8faf2]" />
    </div>
  );
}

export default function AdvantagesSection() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [prevHovered, setPrevHovered] = useState(false);
  const [nextHovered, setNextHovered] = useState(false);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const GAP = 20;
  const slides = [...advantages, ...advantages];

  const startAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setCurrent((c) => c + 1);
    }, 2800);
  };

  useEffect(() => {
    startAuto();
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, []);

  useEffect(() => {
    if (current >= advantages.length) {
      const t = setTimeout(() => {
        setIsTransitioning(false);
        setCurrent(0);
      }, 980);
      return () => clearTimeout(t);
    }
  }, [current]);

  useEffect(() => {
    if (!isTransitioning) {
      const t = setTimeout(() => setIsTransitioning(true), 50);
      return () => clearTimeout(t);
    }
  }, [isTransitioning]);

  const handlePrev = () => {
    if (autoRef.current) clearInterval(autoRef.current);
    setCurrent((c) => (c <= 0 ? advantages.length - 1 : c - 1));
    startAuto();
  };

  const handleNext = () => {
    if (autoRef.current) clearInterval(autoRef.current);
    setCurrent((c) => c + 1);
    startAuto();
  };

  return (
    <>
      {/* Keyframe styles */}
      <style jsx global>{`
        @keyframes sway {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
      `}</style>

      <section className="relative overflow-visible py-8 sm:py-12 md:py-0 mb-3">
        
    {/* shape-3 — left side */}
{/* shape-3 — left side */}
<div className="hidden lg:block absolute pointer-events-none bottom-[15%] md:bottom-[20%] lg:bottom-[25%] left-[2%] md:left-[2%] lg:left-[6%] z-0 animate-[sway_4s_ease-in-out_infinite] opacity-40 xl:opacity-60">
  <Image
    src="/images/shape-3.png"
    alt=""
    width={200}
    height={200}
    className="w-[120px] md:w-[160px] lg:w-[200px]"
  />
</div>

{/* shape-4 — right side */}
<div className="hidden md:block absolute pointer-events-none bottom-[150px] md:bottom-[180px] lg:bottom-[50px] right-0 z-0 opacity-40 xl:opacity-100">
  <Image
    src="/images/shape-4.png"
    alt=""
    width={200}
    height={200}
    className="w-[120px] md:w-[160px] lg:w-[200px]"
  />
</div>

        <div className="mx-auto overflow-visible px-4 sm:px-6 md:px-8 lg:pl-12 lg:pr-0 max-w-[1200px]">
          <div className="flex flex-col lg:grid lg:grid-cols-[340px_1fr] gap-8 md:gap-10 lg:gap-13 items-start">
            
            {/* ── LEFT COLUMN ── */}
            <div className="flex flex-col w-full lg:sticky lg:top-8">
              {/* Label */}
         <span className="font-semibold uppercase tracking-[2px] sm:tracking-[2.5px] md:tracking-[3px] leading-tight mb-3 md:mb-4 text-[#477000] text-[13px] sm:text-[14px] md:text-[15px]">
 Excellence in Every Service
</span>
              {/* Heading */}
              <h2 className=" font-bold text-[#203a20] leading-tight mb-4 md:mb-5 text-3xl sm:text-4xl md:text-[48px]">
                The <br />Rise N Shine
                <br />
               Advantages
              </h2>

              {/* Description */}
              <p className="text-[#000] leading-relaxed mb-6 md:mb-9 text-[16px] sm:text-[15.6px] md:text-[16.5px]">
                Discover what makes us the trusted choice for plant lovers —
                backed by biotechnology expertise and a passion for nature.
              </p>

              {/* Trust badges */}
              {/* <div className="bg-white rounded-2xl flex items-center gap-4 sm:gap-6 mb-6 md:mb-9 px-5 sm:px-6 md:px-7 py-4 sm:py-5 border border-[#e0eac8]">
                <div className="flex-1 text-center">
                  <div className="font-['Playfair_Display'] font-bold text-[#1a2e1a] leading-none mb-1 text-2xl sm:text-3xl md:text-[36px]">
                    45+
                  </div>
                  <div className="text-[#9aaa9a] text-[11px] sm:text-[12px] md:text-[14px]">
                    Trusted by <br /> Countries
                  </div>
                </div>

                <div className="flex-shrink-0 self-stretch w-px bg-[#e0eac8]" />

                <div className="flex-1 text-center">
                  <div className="font-['Playfair_Display'] font-bold text-[#1a2e1a] leading-tight mb-1 text-xl sm:text-2xl md:text-[32px]">
                    PAN India
                  </div>
                  <div className="text-[#9aaa9a] text-[11px] sm:text-[12px] md:text-[14px]">
                    Supply
                  </div>
                </div>
              </div> */}
            </div>

            {/* ── RIGHT COLUMN ── */}
            <div className="overflow-hidden w-full min-w-0">
              <div
                className="flex"
                style={{
                  gap: `${GAP}px`,
                  transform: `translateX(calc(-${current} * (50% + ${GAP / 2}px)))`,
                  transition: isTransitioning
                    ? "transform 0.95s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
                    : "none",
                  willChange: "transform",
                  alignItems: "flex-start",
                }}
              >
                {slides.map((adv, i) => (
                  <div
                    key={`${adv.id}-${i}`}
                    className="min-w-0 flex-shrink-0"
                    style={{ flex: `0 0 calc(50% - ${GAP / 2}px)` }}
                  >
                    <AdvantageCard adv={adv} />
                  </div>
                ))}
              </div>
              
              {/* Arrows */}
              <div className="flex items-center gap-3 pt-4 sm:pt-5 md:pt-6 pb-2">
                <button
                  onClick={handlePrev}
                  onMouseEnter={() => setPrevHovered(true)}
                  onMouseLeave={() => setPrevHovered(false)}
                  aria-label="Previous"
                  className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center flex-shrink-0 cursor-pointer transition-all duration-200 text-white"
                  style={{
                    border: `1.5px solid ${prevHovered ? "#c8d8b0" : "#8fbe3c"}`,
                    background: prevHovered ? "#c8d8b0" : "#8fbe3c",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="md:w-[18px] md:h-[18px]">
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                </button>

                <button
                  onClick={handleNext}
                  onMouseEnter={() => setNextHovered(true)}
                  onMouseLeave={() => setNextHovered(false)}
                  aria-label="Next"
                  className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center flex-shrink-0 cursor-pointer transition-all duration-200 text-white"
                  style={{
                    border: `1.5px solid ${nextHovered ? "#c8d8b0" : "#8fbe3c"}`,
                    background: nextHovered ? "#c8d8b0" : "#8fbe3c",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="md:w-[18px] md:h-[18px]">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}