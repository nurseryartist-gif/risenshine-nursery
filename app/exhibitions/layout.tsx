// app/exhibitions/layout.tsx

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Exhibitions | Rise N Shine Nursery - IPM & IFTF Showcases",
  description:
    "Explore Rise N Shine Nursery's journey through prestigious international floriculture exhibitions including IPM Essen 2024-25, IFTF 2024, IPM 2023, and IFTF 2023. See our showcase of premium plants and global partnerships.",

  keywords: [
    "Rise N Shine Nursery Exhibitions",
    "IPM Essen 2024 Nursery India",
    "IFTF Exhibition 2024",
    "IPM 2023 Floriculture India",
    "IFTF 2023 Netherlands",
    "International Flower Trade Fair",
    "Plant Nursery Exhibition Pune",
    "Floriculture Trade Show India",
    "RNS Nursery Global Exhibitions",
    "Rise N Shine IPM IFTF",
  ],

  authors: [{ name: "Rise N Shine Nursery" }],

  openGraph: {
    title: "Our Exhibitions | Rise N Shine Nursery - Global Floriculture Presence",
    description:
      "Discover Rise N Shine Nursery's presence at IPM Essen, IFTF, and other international floriculture exhibitions. Witness our global partnerships and premium plant showcases.",
    url: "https://rnsnursery.in/exhibitions",
    siteName: "Rise N Shine Nursery",
    images: [
      {
        url: "https://rnsnursery.in/images/seo-risenshine-final.jpg",
        width: 1200,
        height: 630,
        alt: "Rise N Shine Nursery Exhibitions - IPM & IFTF Showcase",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Our Exhibitions | Rise N Shine Nursery",
    description:
      "Explore our journey through IPM Essen and IFTF international floriculture exhibitions. See our global showcase of premium plants.",
    images: ["https://rnsnursery.in/images/seo-risenshine-final.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "https://rnsnursery.in/exhibitions",
  },
};

export default function ExhibitionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}