// components/products/product-grid.tsx
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/product-types";
import { useState } from "react";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const handleProductClick = (product: Product) => {
    router.push(`/products/${product.slug}`);
  };

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">🌱</div>
        <h3 className="text-xl font-medium text-gray-700">No plants found</h3>
        <p className="text-gray-500 mt-2">Try selecting a different category</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
      {products.map((product) => (
        <div
          key={product.id}
          className="group cursor-pointer"
          onMouseEnter={() => setHoveredId(product.id)}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => handleProductClick(product)}
        >
          <div className="relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 ease-out group-hover:scale-[1.02]">
            <div className="relative aspect-square overflow-hidden ">
              <Image
                src={product.image}
                alt={`${product.name}${product.scientificName ? ` - ${product.scientificName}` : ""}`}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className={`object-contain transition-transform duration-700 ease-out ${
                  hoveredId === product.id ? "scale-110" : "scale-100"
                }`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 ${
                  hoveredId === product.id ? "opacity-100" : "opacity-0"
                }`}
              />
              <div
                className={`absolute bottom-4 left-1/2 -translate-x-1/2 transition-all duration-300 ${
                  hoveredId === product.id
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                <span className="px-2 py-2 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-800">
                  Quick View 
                </span>
              </div>
            </div>

            <div className="p-4 text-center">
              <h3 className="font-bold text-gray-800 text-sm sm:text-base md:text-lg">
                {product.name}
              </h3>
              {product.scientificName && (
                <p className="text-xs text-gray-500 italic mt-1">
                  {product.scientificName}
                </p>
              )}
              <div className="mt-3 flex items-center justify-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-xs text-gray-400 capitalize">
                  {product.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}