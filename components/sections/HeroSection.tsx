
"use client";

import Link from "next/link";
import { useEffect, useState, useCallback, useRef } from "react";
import { CheckCircle2, Plus, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { id: 1, bgImage: "/images/slider-4.webp" },
  { id: 2, bgImage: "/images/slider-1.webp" },
  { id: 3, bgImage: "/images/slider-2.webp" },
  { id: 4, bgImage: "/images/slider-3.webp" },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentSlide(index);
      setTimeout(() => setIsAnimating(false), 700);
    },
    [isAnimating]
  );

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    timerRef.current = setInterval(nextSlide, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [nextSlide]);

  const handleNav = (fn: () => void) => {
    if (timerRef.current) clearInterval(timerRef.current);
    fn();
    timerRef.current = setInterval(nextSlide, 5000);
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Lobster+Two:wght@700&display=swap');
      `}</style>

      <section className="relative w-full h-screen max-h-[880px] min-h-[500px] overflow-hidden block">

        {/* Background Slides — NO global overlay */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div
              className={`absolute inset-0 bg-cover bg-center transition-transform duration-[9s] ease-out ${
                index === currentSlide ? "scale-105" : "scale-100"
              }`}
              style={{ backgroundImage: `url('${slide.bgImage}')` }}
            />
            {/* NO dark overlay here — image shows fully */}
          </div>
        ))}

        {/* Left Arrow */}
        <button
          onClick={() => handleNav(prevSlide)}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-2 md:left-3 lg:left-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/15 border border-white/50 text-white items-center justify-center cursor-pointer hover:bg-white/25 transition-colors"
        >
          <ChevronLeft size={16} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => handleNav(nextSlide)}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-2 md:right-3 lg:right-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/15 border border-white/50 text-white items-center justify-center cursor-pointer hover:bg-white/25 transition-colors"
        >
          <ChevronRight size={16} />
        </button>

        {/* Bottom Content Block with localised gradient layer */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          {/* Gradient layer — only behind the text area */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-transparent" />

          {/* Content */}
          <div className="relative px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-16 sm:pt-20 md:pt-24 pb-10 sm:pb-12 md:pb-14 flex flex-col items-center text-center">

            {/* Title */}
            <h1 className=" font-bold text-white leading-tight text-center text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[90px] 2xl:text-[96px] mb-5 sm:mb-6 md:mb-7">
              Nature Meets Innovation
            </h1>

            {/* CTA + Badges */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pb-8 sm:pb-10">
              <Link
                href="/#our-stores-section"
                className="inline-flex items-center justify-center gap-2 bg-[#8fbe3c] text-[#fff] font-bold text-sm sm:text-base px-6 sm:px-7 md:px-8 py-3 sm:py-3.5 md:py-4 rounded-md hover:bg-[#728600] transition-colors flex-shrink-0"
              >
                Enquire Now
                <Plus size={16} strokeWidth={2.5} />
              </Link>

              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 md:gap-6">
                {["Expert Craftsmanship", "Timely Completion"].map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-1.5 text-white/90 text-xs sm:text-sm md:text-base"
                  >
                    <CheckCircle2
                      size={16}
                      strokeWidth={2}
                      className="text-[#c8e020] flex-shrink-0"
                    />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Dot Indicators */}
            <div className="flex items-center gap-1.5 sm:gap-2 md:gap-2.5 justify-center">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  aria-label={`Slide ${index + 1}`}
                  className={`h-1.5 sm:h-2 rounded-full border-none p-0 cursor-pointer transition-all duration-300 ease ${
                    index === currentSlide
                      ? "w-5 sm:w-6 md:w-7 bg-[#c8e020]"
                      : "w-1.5 sm:w-2 bg-white/40 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Experience Card — bottom-right corner */}
        {/* <div className="absolute right-0 bottom-0 z-30 bg-[#6b8a1e] rounded-tl-lg sm:rounded-tl-xl md:rounded-tl-2xl pt-3 pb-3 px-4 sm:pt-4 sm:pb-4 sm:px-5 md:pt-5 md:pb-5 md:px-6 w-[120px] sm:w-[140px] md:w-[160px] lg:w-[180px] text-center">
          <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-[60px] md:h-[60px] rounded-full border-2 border-white/55 bg-white/12 flex items-center justify-center mx-auto mb-1.5 sm:mb-2 md:mb-2.5">
            <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8">
              <circle cx="13" cy="12" r="5" stroke="white" strokeWidth="2.2" />
              <path d="M3 33c0-5.5 4.5-9.5 10-9.5s10 4 10 9.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="28" cy="13" r="4" stroke="white" strokeWidth="1.8" strokeDasharray="2.5 2" />
              <path d="M22 33c0-4 2.5-7 6-7" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2.5 2" />
              <circle cx="34" cy="7" r="3.5" fill="none" stroke="white" strokeWidth="1.5" opacity="0.7" />
              <path d="M34 5.5v3M32.5 7h3" stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
            </svg>
          </div>
          <div className="text-2xl sm:text-3xl md:text-[44px] font-bold text-white leading-none">
            20+
          </div>
          <div className="text-[10px] sm:text-[11px] md:text-[13px] text-white/85 mt-0.5 sm:mt-1 md:mt-1.5 leading-tight">
            Years <span className="hidden sm:inline">Experience</span>
            <span className="sm:hidden">Exp</span>
          </div>
        </div> */}
      </section>
    </>
  );
}