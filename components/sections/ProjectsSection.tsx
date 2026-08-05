"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const categories = ["All", "Garden Design", "Planting", "Landscaping", "Maintenance", "Plant Care", "Pruning"];

export default function ProjectsSection() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-label mb-3">Our Portfolio</p>
            <h2 className="section-title">Recent Projects</h2>
          </div>
          <Link href="/projects" className="btn-outline shrink-0">View All <ArrowRight className="w-4 h-4" /></Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                background: active === cat ? "var(--color-primary)" : "var(--color-cream)",
                color: active === cat ? "white" : "rgba(27,45,35,0.6)",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div key={project.title} className="group relative rounded-3xl overflow-hidden aspect-4/3 cursor-pointer">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(to top, rgba(27,45,35,0.8), transparent)" }} />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs font-semibold tracking-widest uppercase mb-1 block" style={{ color: "var(--color-accent)" }}>{project.category}</span>
                <h3 className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>{project.title}</h3>
              </div>
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 text-xs font-medium px-3 py-1.5 rounded-full" style={{ color: "var(--color-dark)" }}>{project.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
