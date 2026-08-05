"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, productsData } from "@/lib/products-data";
import {
  FiArrowLeft,
  FiSun,
  FiDroplet,
  FiTool,
  FiChevronLeft,
  FiChevronRight,
  FiPause,
  FiPlay,
} from "react-icons/fi";
import { GiPlantRoots, GiFertilizerBag } from "react-icons/gi";
import { WiHumidity } from "react-icons/wi";
import { TbTemperature } from "react-icons/tb";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isAutoSliding, setIsAutoSliding] = useState(true);
  const [activeTab, setActiveTab] = useState<"description" | "care">("description");
  const [isSticky, setIsSticky] = useState(false);

  const slideIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const [carouselPos, setCarouselPos] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const allImages =
    product.additionalImages && product.additionalImages.length > 0
      ? [product.image, ...product.additionalImages]
      : [product.image];

  const relatedProducts = productsData
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 10);

  const infiniteProducts = [
    ...relatedProducts,
    ...relatedProducts,
    ...relatedProducts,
  ];

  // ── Image slider ──────────────────────────────────────────────
  const nextSlide = useCallback(
    () => setCurrentSlideIndex((p) => (p + 1) % allImages.length),
    [allImages.length]
  );
  const prevSlide = useCallback(
    () =>
      setCurrentSlideIndex(
        (p) => (p - 1 + allImages.length) % allImages.length
      ),
    [allImages.length]
  );

  useEffect(() => {
    if (isAutoSliding && allImages.length > 1) {
      slideIntervalRef.current = setInterval(nextSlide, 3000);
    }
    return () => {
      if (slideIntervalRef.current) clearInterval(slideIntervalRef.current);
    };
  }, [isAutoSliding, nextSlide, allImages.length]);

  // ── Infinite carousel ─────────────────────────────────────────
  const animate = useCallback(() => {
    if (!carouselPaused && carouselRef.current) {
      setCarouselPos((prev) => {
        const totalWidth = carouselRef.current!.scrollWidth / 3;
        const next = prev - 0.7;
        return Math.abs(next) >= totalWidth ? 0 : next;
      });
    }
    animationRef.current = requestAnimationFrame(animate);
  }, [carouselPaused]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [animate]);

  // ── Sticky nav ────────────────────────────────────────────────
  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 260);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Care items ────────────────────────────────────────────────
  const careItems = [
    { icon: <FiSun className="w-4 h-4" />, label: "Light", value: product.sunlight },
    { icon: <FiDroplet className="w-4 h-4" />, label: "Water", value: product.watering },
    ...(product.soil
      ? [{ icon: <GiPlantRoots className="w-4 h-4" />, label: "Soil", value: product.soil }]
      : []),
    ...(product.climate
      ? [{ icon: <TbTemperature className="w-4 h-4" />, label: "Climate", value: product.climate }]
      : []),
    ...(product.humidity
      ? [{ icon: <WiHumidity className="w-5 h-5" />, label: "Humidity", value: product.humidity }]
      : []),
    ...(product.fertilizer
      ? [{ icon: <GiFertilizerBag className="w-4 h-4" />, label: "Fertilizer", value: product.fertilizer }]
      : []),
    { icon: <FiTool className="w-4 h-4" />, label: "Maintenance", value: product.maintenance },
  ];

  const quickStats = careItems.slice(0, 4);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section
        className="relative flex min-h-[220px] flex-col items-center justify-center px-4 pb-8 pt-60 text-center text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(15,40,15,0.72)), url(/images/slider.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl mt-4">
          {product.name}
        </h1>
        {product.scientificName && (
          <p className="mt-2 text-base text-white/80 italic">
            {product.scientificName}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4a9c2f] px-4 py-1.5 text-sm font-medium text-white shadow">
            {
              {
                "all-plants": "🌱 Plant",
                "indoor": "🏠 Indoor Plant",
                "outdoor": "🌳 Outdoor Plant",
                "tissue-culture": "🧪 Tissue Culture Plant",
                "seasonal": "🌸 Seasonal Plant",
                "hanging": "🪴 Hanging Plant",
              }[product.category]
            }
          </span>
          {product.isExclusivePartner && (
            <span className="rounded-full bg-amber-500/80 px-4 py-1.5 text-sm font-medium text-white shadow">
              ⭐ Exclusive: {product.partnerName}
            </span>
          )}
        </div>
      </section>

      {/* ── STICKY BACK BAR ───────────────────────────────────── */}
      <div
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isSticky
            ? "bg-white/95 shadow-md backdrop-blur-sm border-b border-gray-100"
            : "bg-white border-b border-gray-100"
        }`}
      >
        <div className="mx-auto w-[90%] sm:w-[80%] lg:w-[70%] max-w-6xl px-2 py-3">
          <Link
            href="/products"
            className="group inline-flex items-center gap-1.5 text-[#4a9c2f] text-sm font-medium hover:text-[#2d6e1a] transition-colors"
          >
            <FiArrowLeft className="transition-transform group-hover:-translate-x-0.5" />
            Back to Products
          </Link>
        </div>
      </div>

      {/* ── MAIN CONTENT — 70% width centered ─────────────────── */}
      <div className="mx-auto w-[90%] sm:w-[80%] lg:w-[70%] max-w-6xl py-10">

        {/* Two-column layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">

          {/* ── LEFT: Image gallery ───────────────────────── */}
          <div className="flex flex-col gap-4">

            {/* Main image frame */}
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
              <Image
                src={allImages[currentSlideIndex]}
                alt={`${product.name} — view ${currentSlideIndex + 1}`}
                fill
                className="object-contain p-6 transition-opacity duration-300"
                sizes="(max-width: 1024px) 80vw, 35vw"
                priority
              />

              {allImages.length > 1 && (
                <>
                  {/* Prev */}
                  <button
                    onClick={prevSlide}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-gray-600 shadow hover:bg-white hover:text-[#4a9c2f] transition"
                  >
                    <FiChevronLeft className="h-5 w-5" />
                  </button>
                  {/* Next */}
                  <button
                    onClick={nextSlide}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-gray-600 shadow hover:bg-white hover:text-[#4a9c2f] transition"
                  >
                    <FiChevronRight className="h-5 w-5" />
                  </button>

                  {/* Play / Pause */}
                  <button
                    onClick={() => setIsAutoSliding((v) => !v)}
                    aria-label={isAutoSliding ? "Pause" : "Play"}
                    className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-gray-500 shadow hover:bg-white transition"
                  >
                    {isAutoSliding ? (
                      <FiPause className="h-3.5 w-3.5" />
                    ) : (
                      <FiPlay className="h-3.5 w-3.5" />
                    )}
                  </button>

                  {/* Dot indicators */}
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {allImages.map((_: string, idx: number) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setCurrentSlideIndex(idx);
                          setIsAutoSliding(false);
                        }}
                        aria-label={`Image ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          currentSlideIndex === idx
                            ? "w-5 bg-[#4a9c2f]"
                            : "w-1.5 bg-gray-300 hover:bg-gray-400"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {allImages.length > 1 && (
              <div className="flex flex-wrap justify-center gap-2">
                {allImages.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCurrentSlideIndex(idx);
                      setIsAutoSliding(false);
                    }}
                    aria-label={`Thumbnail ${idx + 1}`}
                    className={`relative h-[52px] w-[52px] flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      currentSlideIndex === idx
                        ? "border-[#4a9c2f] shadow-sm"
                        : "border-gray-200 opacity-60 hover:opacity-100 hover:border-gray-300"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── RIGHT: Product info ───────────────────────── */}
          <div className="flex flex-col gap-6">

            {/* Quick stats grid — 2×2 */}
            <div className="grid grid-cols-2 gap-3">
              {quickStats.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3"
                >
                  <div className="mt-0.5 flex-shrink-0 text-[#4a9c2f]">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm text-gray-700 leading-snug">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div>
              <div className="flex gap-6 border-b border-gray-200">
                {(["description", "care"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-sm font-medium transition-colors relative ${
                      activeTab === tab
                        ? "text-[#4a9c2f]"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {tab === "description" ? "Description" : "Care Guide"}
                    {activeTab === tab && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#4a9c2f]" />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className="min-h-[200px] pt-4">
                {activeTab === "description" ? (
                  <div className="space-y-3 text-sm leading-relaxed text-gray-600">
                    {product.description
                      .split("\n\n")
                      .map((para: string, idx: number) => (
                        <p key={idx}>{para}</p>
                      ))}
                  </div>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {careItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 py-3"
                      >
                        <div className="mt-0.5 flex-shrink-0 text-[#4a9c2f]">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-sm text-gray-700">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Perfect For */}
            {product.applications && product.applications.length > 0 && (
              <div className="border-t border-gray-100 pt-4">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <span>✨</span> Perfect For
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((app: string, idx: number) => (
                    <span
                      key={idx}
                      className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-600 hover:border-[#4a9c2f] hover:text-[#4a9c2f] transition-colors cursor-default"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── RELATED PRODUCTS ──────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-gray-100 bg-gray-50 py-14">
          <div className="mx-auto w-[90%] sm:w-[80%] lg:w-[70%] max-w-6xl">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-gray-800 md:text-3xl">
                Related Products
              </h2>
              <p className="mt-1.5 text-sm text-gray-400">
                Discover more plants from our collection
              </p>
            </div>
          </div>

          {/* Full-width infinite scroll carousel */}
          <div
            className="relative overflow-hidden"
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
          >
            {/* Fade edges */}
            <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 bg-gradient-to-r from-gray-50 to-transparent" />
            <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 bg-gradient-to-l from-gray-50 to-transparent" />

            <div
              ref={carouselRef}
              className="flex"
              style={{ transform: `translateX(${carouselPos}px)` }}
            >
              {infiniteProducts.map((rp: Product, idx: number) => (
                <Link
                  key={`${rp.id}-${idx}`}
                  href={`/products/${rp.slug}`}
                  className="group mx-3 w-[220px] flex-shrink-0"
                >
                  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-200 group-hover:-translate-y-1.5 group-hover:shadow-lg">
                    <div className="relative aspect-square bg-gray-50">
                      <Image
                        src={rp.image}
                        alt={rp.name}
                        fill
                        className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                        sizes="220px"
                      />
                    </div>
                    <div className="border-t border-gray-50 p-3 text-center">
                      <p className="text-sm font-semibold text-gray-800 leading-snug">
                        {rp.name}
                      </p>
                      {rp.scientificName && (
                        <p className="mt-0.5 truncate text-[11px] italic text-gray-400">
                          {rp.scientificName}
                        </p>
                      )}
                      <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#4a9c2f]/8 px-2.5 py-0.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4a9c2f]" />
                        <span className="text-[10px] font-medium capitalize text-gray-500">
                          {rp.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── RESPONSIVE BREAKPOINTS NOTE ───────────────────────── */}
      {/* On screens < 1024px: two-column grid collapses to single column  */}
      {/* On screens < 768px:  w-[70%] expands to w-[90%] via responsive class below */}
    </div>
  );
}