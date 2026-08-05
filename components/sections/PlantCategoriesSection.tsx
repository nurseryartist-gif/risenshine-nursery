import Link from "next/link";
import Image from "next/image";

const categories = [
   {
    id: 1,
    title: "Tissue Culture Plants",
    image: "/images/gallery/tissue.jpg",
    href: "/products?category=tissue-culture",
  },
   {
    id: 4,
    title: "Indoor Plants",
    image: "/images/gallery/For-Indoor-Plants.webp",
    href: "/products?category=indoor",
  },
  {
    id: 5,
    title: "Outdoor Plants",
    image: "/images/gallery/For-Outdoor.webp",
    href: "/products?category=outdoor",
  },
  {
    id: 2,
    title: "Seasonal Plants",
    image: "/images/gallery/For-Seasonal-Plants-1.jpg",
    href: "/products?category=seasonal",
  },
 
  
  {
    id: 3,
    title: "Hanging",
    image: "/images/hanging/green-money-plant.jpg",
    href: "/products?category=trees-palms-fruits",
  },
 
];

export default function PlantCategoriesSection() {
  return (
    <section className="bg-[#f3f4ee] py-20 px-4 sm:px-8 text-center">
      {/* HEADER */}
      <span className="block text-[13px] font-semibold tracking-[3.5px] uppercase text-[#8fbe3c] mb-3">
        Our Plant Collection
      </span>

      <h2 className=" text-[clamp(32px,5vw,58px)] font-bold text-[#203a20] leading-tight mb-4">
        Plant Categories
      </h2>

      <p className="text-[16px] text-[#6e7e6e] leading-relaxed max-w-[520px] mx-auto mb-14">
        Explore our diverse range of plants — from tissue culture innovations
        to seasonal blooms, trees, and everything in between.
      </p>

      {/* CARDS GRID */}
      {/* Changed lg:grid-cols-5 to md:grid-cols-3 and updated max-w to perfectly containerize 3 items */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 max-w-[1350px] mx-auto justify-items-center justify-center">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={cat.href}
            className="flex flex-col items-center w-full max-w-[250px] no-underline cursor-pointer group"
          >
            {/* Arch / Doorway shape */}
            <div
              className="relative w-full aspect-[5/7] overflow-hidden shadow-md transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl"
              style={{
                borderTopLeftRadius: "999px",
                borderTopRightRadius: "999px",
                borderBottomLeftRadius: "14px",
                borderBottomRightRadius: "14px",
                background: "#d4e8b0",
              }}
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover object-center"
              />

              {/* Overlay gradient */}
              <div
                className="absolute inset-0 z-[1]"
                style={{
                  background:
                    "linear-gradient(to top, rgba(15,35,15,0.45) 0%, rgba(15,35,15,0.04) 40%, transparent 65%)",
                }}
              />
            </div>

            {/* Title */}
            <div className="font-['Playfair_Display',serif] text-[17px] sm:text-[19px] font-bold text-[#162816] mt-5 mb-2 text-center leading-tight transition-colors duration-250 group-hover:text-[#5a8a2e]">
              {cat.title}
            </div>

            {/* Explore link */}
            <div className="text-[14px] font-medium text-[#8fbe3c] flex items-center gap-1.5 justify-center">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8fbe3c"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
              Explore Collection
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}