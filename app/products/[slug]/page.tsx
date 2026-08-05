// app/products/[slug]/page.tsx
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Metadata } from "next";
import ProductDetailClient from "./product-detail-client";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { productsData } from "@/lib/products-data";

const SITE_URL = "https://rnsnursery.in";

// Tell Next.js which slugs to pre-render
export async function generateStaticParams() {
  return productsData.map((product) => ({
    slug: product.slug,
  }));
}

function absoluteImageUrl(img: string) {
  return img.startsWith("http") ? img : `${SITE_URL}${img}`;
}

// ── Dynamic SEO metadata per product ─────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = productsData.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found | Rise N Shine Nursery",
      description: "The plant you are looking for could not be found.",
    };
  }

  const title = `${product.name}${
    product.scientificName ? ` (${product.scientificName})` : ""
  } | Buy Online | Rise N Shine Nursery`;

  // Keep meta description within Google's ~155-160 char sweet spot
  const rawDescription = product.description.replace(/\s+/g, " ").trim();
  const description =
    rawDescription.length > 155
      ? `${rawDescription.slice(0, 155).trim()}...`
      : rawDescription;

  const url = `${SITE_URL}/products/${product.slug}`;
  const imageUrl = absoluteImageUrl(product.image);

  const keywords = [
    product.name,
    product.scientificName,
    product.category,
    ...(product.applications || []),
    "buy plants online",
    "plant nursery",
    "Rise N Shine Nursery",
  ].filter(Boolean) as string[];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Rise N Shine Nursery",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = productsData.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const url = `${SITE_URL}/products/${product.slug}`;
  const imageUrl = absoluteImageUrl(product.image);
  const allImageUrls = [
    imageUrl,
    ...(product.additionalImages?.map(absoluteImageUrl) || []),
  ];

 
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: allImageUrls,
    sku: String(product.id),
    url,
    category: product.category,
    brand: {
      "@type": "Brand",
      name:
        product.isExclusivePartner && product.partnerName
          ? product.partnerName
          : "Rise N Shine Nursery",
    },
  };

 
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: url,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="min-h-screen">
        <Suspense
          fallback={
            <div className="min-h-[50vh] flex items-center justify-center text-gray-500">
              Loading product details...
            </div>
          }
        >
          <ProductDetailClient product={product} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}