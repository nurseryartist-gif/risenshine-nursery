import type { Metadata } from "next";
import { Analytics } from '@vercel/analytics/next';
import "./globals.css";


export const metadata: Metadata = {
  title: "rnsnursery – Nature Meets Innovation",
  description:
    "Professional plant care and landscaping services. Trusted by 56+ happy clients.",

  keywords: [
  "Plant Nursery in Pune",
  "Best Plant Nursery in Pune",
  "Garden Plants in Pune",
  "Indoor Plants in Pune",
  "Outdoor Plants in Pune",
  "Landscaping Plants",
  "Buy Plants Online",
  "Garden Nursery Near Me",
],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "rnsnursery – Nature Meets Innovation",
    description:
      "Professional plant care and landscaping services. Trusted by 56+ happy clients.",
    url: "https://rnsnursery.in/",
    siteName: "rnsnursery – Nature Meets Innovation",
    images: [
      {
        url: "https://rnsnursery.in/images/seo-risenshine-final.jpg",
        width: 1200,
        height: 630,
        alt: "rnsnursery – Nature Meets Innovation",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "rnsnursery – Nature Meets Innovation",
    description:
      "Professional plant care and landscaping services. Trusted by 56+ happy clients.",
    images: ["https://rnsnursery.in/images/seo-risenshine-final.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
