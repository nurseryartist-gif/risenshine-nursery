"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
// Import all icons from react-icons
import {
  FaArrowRight, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaCalendarAlt,
  FaAward, FaUsers, FaLeaf, FaChevronLeft, FaChevronRight,
  FaPlay, FaPause, FaPaperPlane, FaStar, FaCheckCircle,
  FaShieldAlt, FaTree, FaSeedling, FaQuoteLeft,
  FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn
} from "react-icons/fa";
import { GiSprout, GiFlowerPot } from "react-icons/gi";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const timelineEvents = [
  {
    year: "2005",
    title: "The Beginning",
    description:
      "Inception of Rise N Shine Nursery at Kunjirwadi with a vision to promote green living and ornamental plant culture.",
    icon: "🌱",
    color: "#8fbe3c",
  },
  {
    year: "2008",
    title: "Exotic Collection",
    description:
      "Introduction of exotic ornamental plants and flowering varieties, expanding our botanical diversity.",
    icon: "🌸",
    color: "#E8A735",
  },
  {
    year: "2012",
    title: "Major Expansion",
    description: "Expansion of nursery space and launch of seasonal indoor and outdoor plants.",
    icon: "🏗️",
    color: "#4A90E2",
  },
  {
    year: "2016",
    title: "National Recognition",
    description: "Participation in national and regional horticulture exhibitions, gaining industry recognition.",
    icon: "🏆",
    color: "#F5A623",
  },
  {
    year: "2018",
    title: "Strategic Alliance",
    description: "Collaborated with Rise N Shine Biotech for floriculture synergy and product diversification.",
    icon: "🤝",
    color: "#7B68EE",
  },
  {
    year: "2020",
    title: "Digital Transformation",
    description: "Digital presence launched; began retail through Instagram and other platforms.",
    icon: "📱",
    color: "#FF6B6B",
  },
  {
    year: "2022",
    title: "Sustainability Awards",
    description: "Recognized for sustainable practices and eco-friendly activities.",
    icon: "♻️",
    color: "#4CAF50",
  },
  {
    year: "2023-24",
    title: "Global Presence",
    description: "Participated in IPM Germany and IFTF Netherlands through the Rise N Shine Biotech alliance.",
    icon: "🌍",
    color: "#2196F3",
  },
  {
    year: "2025",
    title: "Future Forward",
    description: "Ongoing expansion of the ornamental plant export line and development of eco-friendly gifting solutions.",
    icon: "🚀",
    color: "#9C27B0",
  },
];

// Botanical "growth timeline" — vine spine + plant-tag cards that reveal on scroll.
// Reuses the page's existing Playfair Display styling; only adds IBM Plex Mono
// for the year labels. If you already load IBM Plex Mono globally, drop the
// @import below and just keep the .rns-mono class.
function GrowthTimeline() {
  const [visible, setVisible] = useState<Set<number>>(() => new Set());
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.idx);
            setVisible((prev) => new Set(prev).add(idx));
          }
        });
      },
      { threshold: 0.3, rootMargin: "0px 0px -10% 0px" }
    );
    nodeRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="journey" className="relative py-24 md:py-32 bg-[#f8faf3] overflow-hidden">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&display=swap');
        .rns-mono { font-family: 'Inter', Metropolis; }
      `}</style>

      {/* ambient soil-toned glow, kept quiet */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[38rem] h-[38rem] bg-[#8fbe3c]/10 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-[38rem] h-[38rem] bg-[#e8a735]/10 rounded-full blur-[140px]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 md:mb-28">
          <div className="inline-flex items-center gap-2 rns-mono text-[11px] tracking-[0.3em] uppercase text-[#5e8221] border border-[#8fbe3c]/30 rounded-full px-4 py-1.5 mb-6">
            <GiSprout size={14} />
            Est. 2005 — Kunjirwadi, Pune
          </div>
        <h2 className="font-bold text-[#162a16] text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.1] mb-5">
            How We Took Root
          </h2>
          <p className="text-[#5a6b5a] text-lg max-w-lg mx-auto leading-relaxed">
            Twenty years of cultivation, one season at a time.
          </p>
        </div>

        {/* Vine + nodes */}
        <div className="relative">
          {/* organic vine spine, stretched to fill the column height */}
          <svg
            className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 top-0 h-full w-[120px] -translate-x-1/2 lg:translate-x-[-50%]"
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M50,0 C24,90 76,170 50,260 C24,350 76,430 50,520 C24,610 76,690 50,780 C24,870 76,940 50,1000"
              stroke="#8fbe3c"
              strokeOpacity="0.35"
              strokeWidth="2"
              strokeDasharray="1 9"
              strokeLinecap="round"
            />
          </svg>

          <div className="space-y-14 lg:space-y-0">
            {timelineEvents.map((event, idx) => {
              const isVisible = visible.has(idx);
              const isRight = idx % 2 === 0;
              return (
                <div
                  key={event.year}
                  ref={(el) => { nodeRefs.current[idx] = el; }}
                  data-idx={idx}
                  className={`relative flex flex-col lg:flex-row lg:items-center pl-12 lg:pl-0 ${
                    isRight ? "lg:flex-row" : "lg:flex-row-reverse"
                  } lg:py-8`}
                >
                  {/* card */}
                  <div className={`w-full lg:w-1/2 ${isRight ? "lg:pr-12" : "lg:pl-12"}`}>
                    <div
                      className={`relative bg-white rounded-xl border border-[#e7ede1] shadow-[0_4px_18px_rgba(23,40,20,0.05)] p-6 sm:p-7 transition-all duration-700 ease-out motion-reduce:transition-none
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
                        hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(23,40,20,0.09)] hover:border-[#8fbe3c]/50`}
                      style={{ transitionDelay: isVisible ? `${(idx % 4) * 80}ms` : "0ms" }}
                    >
                      {/* colored top rule, brand of this stage */}
                      <div
                        className="absolute top-0 left-6 right-6 h-[3px] rounded-full"
                        style={{ backgroundColor: event.color }}
                      />
                      {/* grommet hole with icon, like a real plant tag */}
                      <div
                        className="absolute -top-4 right-6 w-9 h-9 rounded-full bg-white border-2 flex items-center justify-center text-base shadow-sm"
                        style={{ borderColor: event.color }}
                      >
                        {event.icon}
                      </div>

                      <div className="rns-mono text-xs tracking-[0.2em] uppercase mb-2" style={{ color: event.color }}>
                        {event.year}
                      </div>
                      <h3 className="font-bold text-[#1a331a] text-xl sm:text-2xl mb-2.5 tracking-tight">
                        {event.title}
                      </h3>
                      <p className="text-[#566856] text-[15px] leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* node marker on the vine */}
                  <div className="absolute left-4 lg:left-1/2 top-6 lg:top-1/2 -translate-x-1/2 lg:-translate-y-1/2 z-10">
                    <div
                      className={`w-4 h-4 rounded-full border-[3px] border-white shadow-[0_0_0_3px_#8fbe3c33] transition-transform duration-500 motion-reduce:transition-none ${
                        isVisible ? "scale-100" : "scale-0"
                      }`}
                      style={{ backgroundColor: event.color }}
                    />
                  </div>

                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// Team members data with correct image paths
const teamMembers = [
  {
    name: "Dr. Mrs. Bhagyashree Patil",
    role: "Chairperson & Managing Director",
    description: "A passionate entrepreneur, educator, and philanthropist, Dr. Bhagyashree Patil is the Chairperson & MD of Rise N Shine Group of Companies. She founded Rise N Shine Nursery with a vision to promote sustainable greenery, create green livelihoods, and make high-quality plants accessible to every home and landscape.",
    image: "/images/bhagyashree-patil-1.png",
    social: { linkedin: "#", twitter: "#", facebook: "#", instagram: "#" }
  },
  {
    name: "Dr. Yashraj Patil",
    role: "Director of Rise N Shine Nursery LLP",
    description: "As Director of Rise N Shine Nursery LLP and Trustee & Treasurer of DPU Super Speciality Hospital, Dr. Yashraj Patil drives sustainable growth, innovation, international collaborations, and export expansion while strengthening the nursery's reputation as a trusted global provider of premium ornamental plants.",
    image: "/images/yashraj-patil.png",
    social: { linkedin: "#", twitter: "#", facebook: "#", instagram: "#" }
  },
  {
    name: "Mr. Uday Patil",
    role: "General Manager – International Marketing",
    description: "With over 26 years of experience in horticulture and floriculture, Mr. Uday Patil specializes in crop production, plant propagation, global business development, and strategic partnerships. He plays a key role in expanding international markets and strengthening the nursery's worldwide presence and customer relationships.",
    image: "/images/uday-patil.png",
    social: { linkedin: "#", twitter: "#", facebook: "#", instagram: "#" }
  }
];

// Stats data
const stats = [
  { number: "500+", label: "Plant Varieties", icon: FaLeaf, color: "#8fbe3c" },
  { number: "29+", label: "Years Experience", icon: FaCalendarAlt, color: "#E8A735" },
  { number: "50+", label: "Team Members", icon: FaUsers, color: "#4A90E2" },
  { number: "15+", label: "Awards Won", icon: FaAward, color: "#F5A623" },
];

// Awards data
const awards = [
  { title: "Industry Leadership Award", year: "2023", org: "NALP", icon: "🏆" },
  { title: "Best Gardening Company", year: "2023", org: "AGRONA", icon: "🌟" },
  { title: "Top Gardening Services", year: "2023", org: "GARDELA", icon: "🌿" },
];

export default function AboutPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setFormStatus("success");
    setTimeout(() => setFormStatus("idle"), 3000);
  };

  return (
    <>
      <Navbar />

      {/* Hero Header Section */}
      <section className="relative py-24 px-4 text-center text-white min-h-[45vh] flex items-center justify-center overflow-hidden" style={{ 
        backgroundImage: `linear-gradient(rgb(0 0 0 / 20%), rgb(17 17 17 / 75%)), url(/images/slider.jpg)`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center bottom',
      }}>
        <div className="container mx-auto relative z-10 animate-fade-in-up">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl tracking-tight">About Us</h1>
          <div className="w-12 h-1 bg-[#8fbe3c] mx-auto mb-4 rounded-full" />
          <p className="mx-auto max-w-2xl text-lg md:text-xl text-emerald-100/90 font-light">
            Where Nature Comes to Life
          </p>
        </div>
      </section>

      {/* About Story Section */}
      <section className="py-24 bg-gradient-to-br from-[#fdfdfd] to-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100">
                <img
                  src="/images/biotech-img.webp"
                  alt="Biotech Tissue Culture"
                  className="w-full h-auto object-cover transform transition-transform duration-1000 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.08)] p-5 border border-slate-50 animate-float">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#eef6e6] flex items-center justify-center shadow-inner">
                    <GiFlowerPot size={24} className="text-[#8fbe3c]" />
                  </div>
                  <div>
                    <p className="text-[#203a20] font-bold tracking-tight">Tissue Culture</p>
                    <p className="text-[#8a9e8a] text-xs font-medium uppercase tracking-wider">Advanced Biotech</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="mb-6">
                <span className="font-bold uppercase tracking-[0.2em] text-[#8fbe3c] text-xs sm:text-sm">Our Legacy</span>
                <div className="w-12 h-[3px] bg-[#8fbe3c] mt-2 rounded-full"></div>
              </div>
              
             <h2 className="font-bold text-[#1a331a] text-3xl sm:text-4xl md:text-[46px] leading-[1.15] mb-6 tracking-tight">
                Where Science Meets
                <br />
                <span className="text-[#8fbe3c] relative inline-block mt-1">
                  Sustainable Gardening
                  <svg className="absolute -bottom-2 left-0 w-full text-[#8fbe3c]/40" height="4" viewBox="0 0 200 4" fill="none" preserveAspectRatio="none">
                    <path d="M0 2C50 2 150 2 200 2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 6"/>
                  </svg>
                </span>
              </h2>
              
              <div className="space-y-5 text-[#5a6b5a] leading-relaxed text-[15px] sm:text-base">
                <p>
                  <span className="font-bold text-[#7ca830]">Rise N Shine Nursery</span> is a natural extension of Rise N Shine Biotech Pvt. Ltd., one of India's leading plant biotechnology companies. Founded with a vision to bring nature closer to everyday living, our nursery was established in Kunjirwadi, Pune.
                </p>
                <p>
                  From a modest beginning, we've grown into a lush green hub, nurturing thousands of plants while empowering local communities, especially women from nearby villages, through sustainable employment.
                </p>
                <div className="bg-[#f5faf0] p-6 rounded-2xl border-l-4 border-[#8fbe3c] shadow-sm mt-6">
                  <FaQuoteLeft size={20} className="text-[#8fbe3c] mb-3 opacity-40" />
                  <p className="font-medium text-[#203a20] italic leading-relaxed">
                    "Every plant we grow carries the legacy of care, innovation, and a deep-rooted passion for nature."
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-5 sm:gap-6">
                <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                  <FaCheckCircle size={16} className="text-[#8fbe3c] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#405440]">100% Organic</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                  <FaCheckCircle size={16} className="text-[#8fbe3c] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#405440]">Sustainable Practices</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                  <FaCheckCircle size={16} className="text-[#8fbe3c] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#405440]">Expert Team</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Team Leaders Section */}
      <section className="py-24 bg-gradient-to-br from-[#fafbfa] to-white relative border-y border-slate-100/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#8fbe3c]/10 border border-[#8fbe3c]/20 rounded-full px-4 py-1.5 mb-4 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-[#8fbe3c] animate-pulse" />
              <span className="font-bold uppercase tracking-[0.2em] text-[#5e8221] text-xs sm:text-[13px]">Meet Our Leaders</span>
            </div>
          <h2 className="font-bold text-[#1a331a] text-3xl sm:text-4xl md:text-5xl tracking-tight">
              The Visionaries Behind <span className="text-[#8fbe3c] relative inline-block">Our Success</span>
            </h2>
            <div className="w-16 h-[3px] bg-[#8fbe3c] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-10 md:gap-6 lg:gap-10 items-stretch">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group bg-white rounded-2xl p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-slate-100 transition-all duration-500 hover:-translate-y-1.5 flex-1">
                <div className="relative w-44 h-44 md:w-48 md:h-48 rounded-full overflow-hidden mb-6 ring-4 ring-[#e8eed8] group-hover:ring-[#8fbe3c] transition-all duration-500 shadow-md flex-shrink-0 mt-3">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <h3 className="font-bold text-[#203a20] text-xl sm:text-1xl min-h-[64px] flex items-center justify-center px-2 tracking-tight">
                  {member.name === "Dr. Mrs. Bhagyashree Patil" ? "Dr. (Mrs.) Bhagyashree P. Patil" : member.name}
                </h3>
                
                <p className="text-[#8fbe3c] font-bold text-xs sm:text-sm uppercase tracking-wide mt-1 min-h-[40px] flex items-center justify-center max-w-[90%]">
                  {member.role}
                </p>
                
                <div className="w-12 h-px bg-[#e8eed8] my-4 group-hover:w-20 group-hover:bg-[#8fbe3c] transition-all duration-500 flex-shrink-0" />
                
                <p className="text-[#5a6a5a] text-sm sm:text-[14.5px] leading-relaxed max-w-xs flex-grow font-normal px-1">
                  {member.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Horticonnect Exhibition Section */}
      <section className="w-full bg-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">

          <div className="flex items-end justify-between mb-16 border-b border-slate-100 pb-6">
            <div>
              <span className="font-bold uppercase tracking-[0.2em] text-[#8fbe3c] text-xs sm:text-sm">Exhibition</span>
              <div className="w-12 h-[3px] bg-[#8fbe3c] mt-2 mb-3 rounded-full" />
      <h2 className="font-bold text-[#1a331a] text-4xl sm:text-5xl tracking-tight leading-none">
                Horticonnect
              </h2>
            </div>
            <span className="text-6xl sm:text-8xl font-black text-slate-100/80 leading-none select-none tracking-tighter ">
              2025
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Video Card 1 */}
            <div className="group rounded-2xl overflow-hidden border border-slate-100 bg-slate-50/50 hover:shadow-[0_20px_35px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-1">
              <div className="relative w-full bg-black aspect-video md:min-h-[280px]">
                <video
                  className="w-full h-full object-cover"
                  src="/images/video/Horticonnect-2025.mp4#t=3"
                  controls
                  preload="metadata"
                  controlsList="nodownload"
                />
              </div>
              <div className="p-6 sm:p-8 bg-white border-t border-slate-50">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 bg-[#eef6e6] text-[#0f6e56] text-xs font-bold px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8fbe3c] inline-block animate-pulse" />
                    Video 1
                  </span>
                  <h3 className=" font-extrabold text-[#203a20] text-lg">
                    Stall Showcase
                  </h3>
                </div>
                <p className="text-sm sm:text-[14.5px] text-[#5a6b5a] leading-relaxed font-normal">
                  Watch our comprehensive stall showcase featuring our latest biotechnology innovations,
                  product demonstrations, and interactive displays that captivated visitors throughout
                  the exhibition.
                </p>
              </div>
            </div>

            {/* Video Card 2 */}
            <div className="group rounded-2xl overflow-hidden border border-slate-100 bg-slate-50/50 hover:shadow-[0_20px_35px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-1">
              <div className="relative w-full bg-black aspect-video md:min-h-[280px]">
                <video
                  className="w-full h-full object-cover"
                  src="/images/video/Horti-connect-2025-Stall-Highlight-Video.mp4"
                  controls
                  preload="metadata"
                  controlsList="nodownload"
                />
              </div>
              <div className="p-6 sm:p-8 bg-white border-t border-slate-50">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 bg-[#eef6e6] text-[#0f6e56] text-xs font-bold px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8fbe3c] inline-block animate-pulse" />
                    Video 2
                  </span>
                  <h3 className=" font-extrabold text-[#203a20] text-lg">
                    Stall Highlight
                  </h3>
                </div>
                <p className="text-sm sm:text-[14.5px] text-[#5a6b5a] leading-relaxed font-normal">
                  Wrapping up an incredible journey at Horticonnect 2025. A big thank you to everyone
                  who visited Rise N Shine Biotech at Stall No. 80, BIEC Bengaluru. Your presence,
                  interactions, &amp; support made this exhibition truly special.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Growth Timeline — botanical vine + plant-tag redesign */}
      <GrowthTimeline />

      <Footer />

      {/* Global CSS Transition Optimization Framework */}
      <style jsx global>{`
        @keyframes slow-zoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(12px); }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scroll {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(10px); }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        
        .animate-slow-zoom {
          animation: slow-zoom 20s ease-in-out infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 6s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
        
        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }
        
        .line-clamp-4 {
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
}