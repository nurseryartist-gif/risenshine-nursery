
// app/products/page.tsx
import { Metadata } from "next";
import { Suspense } from "react";
import ProductsClient from "./products-client";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const SITE_URL = "https://rnsnursery.in";
 
// SEO copy per category — shown when the user filters via ?category=...
const categoryMeta: Record<string, { title: string; description: string }> = {
  "all-plants": {
    title: "Our Products | Premium Plants Nursery | Rise N Shine Nursery",
    description:
      "Browse our full collection of indoor, outdoor, tissue culture, seasonal, and hanging plants. Premium quality nursery plants delivered across India.",
  },
  indoor: {
    title: "Indoor Plants | Buy Indoor Plants Online | Rise N Shine Nursery",
    description:
      "Shop our curated range of indoor plants that purify air and brighten your home or office. Healthy, nursery-grown indoor plants delivered to your door.",
  },
  outdoor: {
    title: "Outdoor Plants | Garden & Landscape Plants | Rise N Shine Nursery",
    description:
      "Explore hardy outdoor plants and ornamental trees perfect for gardens, landscapes, and open spaces. Grown for strong roots and lasting beauty.",
  },
  "tissue-culture": {
    title: "Tissue Culture Plants | Disease-Free Plants | Rise N Shine Nursery",
    description:
      "High-quality, disease-free tissue culture plants grown under controlled conditions for uniform growth and superior quality.",
  },
  seasonal: {
    title: "Seasonal & Flowering Plants | Rise N Shine Nursery",
    description:
      "Add color to every season with our fresh seasonal and flowering plants, handpicked for gardens, pots, and landscapes.",
  },
  hanging: {
    title: "Hanging Plants & Hanging Baskets | Rise N Shine Nursery",
    description:
      "Beautiful trailing and hanging plants to add greenery to balconies, porches, and vertical spaces.",
  },
};
 
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}): Promise<Metadata> {
  const { category } = await searchParams;
  const key = category && categoryMeta[category] ? category : "all-plants";
  const meta = categoryMeta[key];
 
  const canonical =
    key === "all-plants"
      ? `${SITE_URL}/products`
      : `${SITE_URL}/products?category=${key}`;
 
  const ogImage = `${SITE_URL}/images/seo-risenshine-final.jpg`;
 
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      siteName: "Rise N Shine Nursery",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [ogImage],
    },
  };
}
export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Suspense fallback={null}>
          <ProductsClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}