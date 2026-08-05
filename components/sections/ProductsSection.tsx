import { Star, ShoppingCart, Heart } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5" style={{ color: i < rating ? "#facc15" : "#e5e7eb", fill: i < rating ? "#facc15" : "#e5e7eb" }} />
      ))}
    </div>
  );
}

export default function ProductsSection() {
  return (
    <section className="section-padding" style={{ background: "var(--color-cream)" }}>
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="section-label mb-3">Garden Shop</p>
            <h2 className="section-title">Our Products</h2>
          </div>
          <Link href="/shop" className="btn-outline shrink-0">View All Products <ArrowRight className="w-4 h-4" /></Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <div key={product.name} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="relative aspect-square overflow-hidden bg-gray-50">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {product.badge && (
                  <span className="absolute top-3 left-3 text-white text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "var(--color-primary)" }}>{product.badge}</span>
                )}
                <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50">
                  <Heart className="w-4 h-4" style={{ color: "rgba(27,45,35,0.5)" }} />
                </button>
                <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button className="w-full text-white rounded-full py-2.5 text-sm font-medium flex items-center justify-center gap-2 transition-colors" style={{ background: "var(--color-primary)" }}>
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </button>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-sm mb-1 leading-snug" style={{ color: "var(--color-dark)" }}>{product.name}</h3>
                <p className="text-xs mb-3 leading-relaxed line-clamp-2" style={{ color: "rgba(27,45,35,0.5)" }}>{product.description}</p>
                <div className="flex items-center gap-2 mb-3">
                  <StarRating rating={product.rating} />
                  <span className="text-xs" style={{ color: "rgba(27,45,35,0.4)" }}>({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg" style={{ color: "var(--color-primary)" }}>${product.price.toFixed(2)}</span>
                  {product.originalPrice && <span className="text-sm line-through" style={{ color: "rgba(27,45,35,0.4)" }}>${product.originalPrice.toFixed(2)}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
