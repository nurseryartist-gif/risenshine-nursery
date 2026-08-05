// components/products/category-filter.tsx
"use client";

import { ProductCategory } from "@/lib/product-types";

interface CategoryFilterProps {
  activeCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
}

const categories: { id: ProductCategory; label: string; icon: string }[] = [
  { id: "all-plants", label: "All Plants", icon: "🌿" },
    { id: "tissue-culture", label: "Tissue Culture", icon: "🧪" }, 
  { id: "indoor", label: "Indoor", icon: "🏠" },
  { id: "outdoor", label: "Outdoor", icon: "🌳" },
// Add this
  { id: "seasonal", label: "Seasonal", icon: "🌸" },             // Add this
  { id: "hanging", label: "Hanging", icon: "🪴" },               // Add this
];
export default function CategoryFilter({
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3 md:gap-4">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`
            group relative px-6 py-3 rounded-full font-medium text-sm md:text-base
            transition-all duration-300 ease-out
            ${
              activeCategory === category.id
                ? "bg-[#90bf3d] text-white shadow-lg shadow-emerald-600/25 scale-105"
                : "bg-white text-gray-700 hover:bg-emerald-50 hover:text-[#90bf3d] shadow-sm border border-gray-200"
            }
          `}
        >
          <span className="relative z-10 flex items-center gap-2">
            <span className="text-lg">{category.icon}</span>
            <span>{category.label}</span>
          </span>
          {activeCategory === category.id && (
            <span className="absolute inset-0 rounded-full bg-[#90bf3d] -z-0" />
          )}
        </button>
      ))}
    </div>
  );
}