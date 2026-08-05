"use client";

import Image from "next/image";

export default function CollaboratorsSlider() {
  const collaborators = [
    { id: "1", src: "/images/collaborator-1.webp", name: "Partner 1" },
    // { id: "2", src: "/images/collaborator-2.webp", name: "Partner 2" },
    { id: "4", src: "/images/collaborator-4.webp", name: "Partner 4" },
    { id: "5", src: "/images/collaborator-5.webp", name: "Partner 5" },
       { id: "6", src: "/images/xl-bloom.png", name: "Partner 6" },
          // { id: "7", src: "/images/corn-bak.webp", name: "Partner 7" },
  ];

  return (
    <section className="relative w-full overflow-hidden py-8 sm:py-16 bg-[url('/images/collaborators.png')] bg-cover bg-center">
      {/* Header Section */}
      <div className="container mx-auto px-6 mb-8 sm:mb-12 text-center">
        <h2 className=" font-bold text-white leading-tight text-3xl sm:text-4xl md:text-5xl">
          Our Collaborators
        </h2>
        <div className="mt-3 mx-auto h-1 w-16 rounded-full bg-white" />
      </div>

      {/* Slider Wrapper */}
      <div className="relative flex w-full overflow-hidden py-4 mask-gradient">
        <div className="flex gap-6 sm:gap-8 animate-marquee hover:[animation-play-state:paused] whitespace-nowrap">
          
          {/* First Track */}
          {collaborators.map((partner) => (
            <div
              key={`track1-${partner.id}`}
              className="group relative flex h-24 w-40 sm:h-36 sm:w-60 md:h-44 md:w-72 flex-shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/10"
            >
              <div className="relative h-full w-full p-4 sm:p-6">
                <Image
                  src={partner.src}
                  alt={partner.name}
                  fill
                  sizes="(max-width: 640px) 160px, (max-width: 768px) 240px, 288px"
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>
            </div>
          ))}

          {/* Second Duplicate Track (Ensures seamless infinite loop) */}
          {collaborators.map((partner) => (
            <div
              key={`track2-${partner.id}`}
              className="group relative flex h-24 w-40 sm:h-36 sm:w-60 md:h-44 md:w-72 flex-shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/10"
            >
              <div className="relative h-full w-full p-4 sm:p-6">
                <Image
                  src={partner.src}
                  alt={partner.name}
                  fill
                  sizes="(max-width: 640px) 160px, (max-width: 768px) 240px, 288px"
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Global CSS for Animations */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 25s linear infinite;
        }
        /* Optional: Smooth fade out on left and right edges */
        .mask-gradient {
          mask-image: linear-gradient(to right, transparent, white 15%, white 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, white 15%, white 85%, transparent);
        }
      `}</style>
    </section>
  );
}