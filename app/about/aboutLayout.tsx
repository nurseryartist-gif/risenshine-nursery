// D:\Nikhil_D\next-js-website\risenshine-nursery\app\layout.tsx

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "About Rise N Shine Nursery | Best Plant Nursery in Pune",
  description:
    "Learn about Rise N Shine Nursery, Pune's trusted destination for premium indoor and outdoor plants, landscaping solutions, and expert gardening services. Discover our mission, vision, and passion for creating greener spaces.",

  keywords: [
    "About Rise N Shine Nursery",
    "Plant Nursery Pune",
    "Best Nursery in Pune",
    "Indoor Plants Pune",
    "Outdoor Plants Pune",
    "Garden Plants",
    "Landscaping Services Pune",
    "Plant Experts Pune",
    "Rise N Shine Nursery",
  ],

  authors: [{ name: "Rise N Shine Nursery" }],

  openGraph: {
    title: "About Rise N Shine Nursery | Nature Meets Innovation",
    description:
      "Know the story behind Rise N Shine Nursery, a trusted plant nursery in Pune offering premium plants, landscaping, and expert gardening solutions.",
    url: "https://rnsnursery.in/about",
    siteName: "Rise N Shine Nursery",
    images: [
      {
        url: "https://rnsnursery.in/images/seo-risenshine-final.jpg",
        width: 1200,
        height: 630,
        alt: "About Rise N Shine Nursery",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "About Rise N Shine Nursery",
    description:
      "Discover the story, mission, and expertise of Rise N Shine Nursery in Pune.",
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
    canonical: "https://rnsnursery.in/about",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}