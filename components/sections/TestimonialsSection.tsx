"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);
  const t = TESTIMONIALS[current];

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom relative">
        <div className="text-center mb-14">
          <p className="section-label mb-3">Testimonials</p>
          <h2 className="section-title mb-4">What Our Clients Say</h2>
          <p className="max-w-lg mx-auto" style={{ color: "rgba(27,45,35,0.6)" }}>Don&apos;t just take our word for it. Here&apos;s what our happy customers say.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-5 gap-12 items-center">
            <div className="md:col-span-3">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(45,106,79,0.1)" }}>
                <Quote className="w-8 h-8" style={{ color: "var(--color-primary)" }} />
              </div>
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4" style={{ color: i < t.rating ? "#facc15" : "#e5e7eb", fill: i < t.rating ? "#facc15" : "#e5e7eb" }} />
                ))}
              </div>
              <blockquote className="text-xl md:text-2xl leading-relaxed italic mb-8" style={{ fontFamily: "var(--font-display)", color: "rgba(27,45,35,0.8)" }}>
                &ldquo;{t.content}&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover" />
                <div>
                  <p className="font-semibold" style={{ color: "var(--color-dark)" }}>{t.name}</p>
                  <p className="text-sm" style={{ color: "rgba(27,45,35,0.5)" }}>{t.role}</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 hidden md:block">
              <div className="relative rounded-3xl overflow-hidden aspect-3/4">
                <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=533&fit=crop" alt="Garden" className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(45,106,79,0.6), transparent)" }} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-10 pt-8" style={{ borderTop: "1px solid #f1f5f9" }}>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{ width: i === current ? "2rem" : "0.5rem", background: i === current ? "var(--color-primary)" : "#e2e8f0" }}
                />
              ))}
            </div>
            <div className="flex gap-3">
              {[prev, next].map((fn, i) => (
                <button key={i} onClick={fn} className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:text-white" style={{ border: "1px solid #e2e8f0" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "var(--color-primary)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-primary)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.borderColor = "#e2e8f0"; }}
                >
                  {i === 0 ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
