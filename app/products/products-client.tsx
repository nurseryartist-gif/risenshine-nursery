// // app/products/products-client.tsx
// "use client";

// import { useState, useEffect } from "react";
// import ProductGrid from "./product-grid";
// import CategoryFilter from "./category-filter";
// import { ProductCategory } from "@/lib/product-types";
// import { productsData } from "@/lib/products-data";

// export default function ProductsClient() {
//   const [activeCategory, setActiveCategory] = useState<ProductCategory>("all-plants");
//   const [filteredProducts, setFilteredProducts] = useState(productsData);
//   const [isFilterSticky, setIsFilterSticky] = useState(false);

//   useEffect(() => {
//     if (activeCategory === "all-plants") {
//       setFilteredProducts(productsData);
//     } else {
//       setFilteredProducts(productsData.filter((p) => p.category === activeCategory));
//     }
//   }, [activeCategory]);

//   useEffect(() => {
//     const handleScroll = () => {
//       const filterSection = document.getElementById("filter-section");
//       if (filterSection) {
//         const offset = filterSection.offsetTop;
//         setIsFilterSticky(window.scrollY > offset - 100);
//       }
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <main className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-white">
//       <section className="relative py-20 px-4 text-center text-white" style={{ 
//           backgroundImage: `linear-gradient(rgb(0 0 0 / 1%), rgb(17 17 17 / 70%)), url(/images/slider.jpg)`, 
//           backgroundSize: 'cover', 
//           backgroundPosition: 'bottom',
//           position: 'relative'
//         }}>
//           <div className="container mx-auto">
//             <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl mt-20">Our Products</h1>
//             <p className="mx-auto max-w-2xl text-lg text-emerald-100">
//               Discover nature's finest creations — handpicked for your home and garden
//             </p>
//           </div>
//         </section>

//       <div
//         id="filter-section"
//         className={`sticky top-0 z-30 transition-all duration-300 ${
//           isFilterSticky
//             ? "bg-white/95 backdrop-blur-md shadow-lg py-4"
//             : "bg-transparent py-6"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <CategoryFilter
//             activeCategory={activeCategory}
//             onCategoryChange={setActiveCategory}
//           />
//         </div>
//       </div>

//       <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
//         <ProductGrid products={filteredProducts} />
//       </section>
//     </main>
//   );
// }
// app/products/products-client.tsx
"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation"; // 1. Import router hooks
import ProductGrid from "./product-grid";
import CategoryFilter from "./category-filter";
import { ProductCategory } from "@/lib/product-types";
import { productsData } from "@/lib/products-data";

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // 2. Read the initial category from the URL string, default to "all-plants"
  const urlCategory = (searchParams.get("category") as ProductCategory) || "all-plants";

  const [activeCategory, setActiveCategory] = useState<ProductCategory>(urlCategory);
  const [filteredProducts, setFilteredProducts] = useState(productsData);
  const [isFilterSticky, setIsFilterSticky] = useState(false);

  // 3. Keep state sync'd if the URL parameter changes directly
  useEffect(() => {
    setActiveCategory(urlCategory);
  }, [urlCategory]);

  // 4. Handle product filtering logic
  useEffect(() => {
    if (activeCategory === "all-plants") {
      setFilteredProducts(productsData);
    } else {
      setFilteredProducts(productsData.filter((p) => p.category === activeCategory));
    }
  }, [activeCategory]);

  // 5. Custom handler to change the category state AND update the browser URL bar
  const handleCategoryChange = (category: ProductCategory) => {
    setActiveCategory(category);
    if (category === "all-plants") {
      router.push("/products", { scroll: false });
    } else {
      router.push(`/products?category=${category}`, { scroll: false });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const filterSection = document.getElementById("filter-section");
      if (filterSection) {
        const offset = filterSection.offsetTop;
        setIsFilterSticky(window.scrollY > offset - 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-emerald-50/30 to-white">
      <section className="relative py-20 px-4 text-center text-white" style={{ 
          backgroundImage: `linear-gradient(rgb(0 0 0 / 1%), rgb(17 17 17 / 70%)), url(/images/slider.jpg)`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'bottom',
          position: 'relative'
        }}>
          <div className="container mx-auto">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl mt-20">Our Products</h1>
            <p className="mx-auto max-w-2xl text-lg text-emerald-100">
              Discover nature's finest creations — handpicked for your home and garden
            </p>
          </div>
        </section>

      <div
        id="filter-section"
        className={`sticky top-0 z-30 transition-all duration-300 ${
          isFilterSticky
            ? "bg-white/95 backdrop-blur-md shadow-lg py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoryFilter
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange} 
          />
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <ProductGrid products={filteredProducts} />
      </section>
    </main>
  );
}