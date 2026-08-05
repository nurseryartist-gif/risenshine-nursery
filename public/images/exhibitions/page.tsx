// app/exhibitions/page.tsx
'use client';

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// Define the structure for our gallery data
interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

// Sample image data (replace with your actual image paths and dimensions)
const galleryData: Record<string, GalleryImage[]> = {
  'all': [
    { src: '/images/exhibitions/D3-10-3.webp', alt: 'Exhibition Image 1', width: 800, height: 815 },
    { src: '/images/exhibitions/A-5-3.webp', alt: 'Exhibition Image 2', width: 800, height: 356 },
    { src: '/images/exhibitions/D3-18-1-1.webp', alt: 'Exhibition Image 4', width: 800, height: 601 },
    { src: '/images/exhibitions/A-19-2.webp', alt: 'Exhibition Image 5', width: 800, height: 730 },
    { src: '/images/exhibitions/A-12-copy.webp', alt: 'Exhibition Image 6', width: 800, height: 322 },
    { src: '/images/exhibitions/A-19-3-Copy-copy.webp', alt: 'Exhibition Image 7', width: 800, height: 731 },
    { src: '/images/exhibitions/A-24-1-Copy-copy.webp', alt: 'Exhibition Image 8', width: 800, height: 758 },
    { src: '/images/exhibitions/P-2-2-copy.webp', alt: 'Exhibition Image 9', width: 800, height: 465 },
  ],
  'ipm-2024-25': [
    { src: '/images/exhibitions/A-2-copy-1.webp', alt: 'IPM 2024 Image 1', width: 800, height: 1067 },
    { src: '/images/exhibitions/A-5-copy.webp', alt: 'IPM 2024 Image 3', width: 800, height: 328 },
    { src: '/images/exhibitions/A-6-copy.webp', alt: 'IPM 2024 Image 4', width: 800, height: 328 },
    { src: '/images/exhibitions/A-8-copy.webp', alt: 'IPM 2024 Image 5', width: 800, height: 328 },
    { src: '/images/exhibitions/A-12-copy.webp', alt: 'IPM 2024 Image 6', width: 800, height: 328 },
    { src: '/images/exhibitions/A-24-copy-1.webp', alt: 'IPM 2024 Image 7', width: 800, height: 967 },
    { src: '/images/exhibitions/A-37-copy.webp', alt: 'IPM 2024 Image 8', width: 800, height: 327 },
    { src: '/images/exhibitions/A-34-copy.webp', alt: 'IPM 2024 Image 9', width: 800, height: 967 },
  ],
  'iftf-2024': [
    { src: '/images/exhibitions/AAa-3-copy.webp', alt: 'IFTF 2024 Image 1', width: 800, height: 763 },
    { src: '/images/exhibitions/AAa-6-copy.webp', alt: 'IFTF 2024 Image 2', width: 800, height: 837 },
    { src: '/images/exhibitions/D3-10-copy.webp', alt: 'IFTF 2024 Image 3', width: 800, height: 1066 },
    { src: '/images/exhibitions/D3-18-copy.webp', alt: 'IFTF 2024 Image 4', width: 800, height: 600 },
  ],
  'ipm-2023': [
    { src: '/images/exhibitions/A-2-copy.webp', alt: 'IPM 2023 Image 1', width: 800, height: 600 },
    { src: '/images/exhibitions/A-19-copy.webp', alt: 'IPM 2023 Image 2', width: 800, height: 600 },
    { src: '/images/exhibitions/A-24-copy.webp', alt: 'IPM 2023 Image 3', width: 800, height: 634 },
    { src: '/images/exhibitions/A-29-copy.webp', alt: 'IPM 2023 Image 4', width: 800, height: 600 },
  ],
  'iftf-2023': [
    { src: '/images/exhibitions/Wageningen-University-Research-copy.webp', alt: 'Wageningen University Research', width: 800, height: 600 },
    { src: '/images/exhibitions/Danziger-Mr.GabiMs.AnatMs.Inna-copy.webp', alt: 'Danziger Team', width: 800, height: 600 },
    { src: '/images/exhibitions/Dummen-Orange-Mr.Nick-Bennett-Director-APAC-copy.webp', alt: 'Dummen Orange', width: 800, height: 634 },
    { src: '/images/exhibitions/Ms.Lisa-Van-Duijnhoven-from-Florensis-Ms-Elita-from-Floraldaily-with-RNSB-team.webp', alt: 'Florensis and Floraldaily', width: 800, height: 600 },
    { src: '/images/exhibitions/Konst-Alstroeneria-BV-Mr.Henk-Van-der-Voorden-with-Dr.Bhagyashree-Patil-and-Mr-Shravan-Kamble-GM-Floriculture.webp', alt: 'Konst Alstroeneria BV', width: 800, height: 600 },
  ],
};

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'ipm-2024-25', label: 'IPM 2024-25' },
  { id: 'iftf-2024', label: 'IFTF 2024' },
  { id: 'ipm-2023', label: 'IPM 2023' },
  { id: 'iftf-2023', label: 'IFTF 2023' },
];

export default function ExhibitionsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const currentImages = galleryData[activeTab] || [];

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'ArrowLeft') {
        navigatePrevious();
      } else if (e.key === 'ArrowRight') {
        navigateNext();
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };

    if (lightboxOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [lightboxOpen, currentImageIndex, currentImages]);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const navigateNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % currentImages.length);
  };

  const navigatePrevious = () => {
    setCurrentImageIndex((prev) => (prev - 1 + currentImages.length) % currentImages.length);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 px-4 text-center text-white" style={{ 
          backgroundImage: `linear-gradient(rgb(0 0 0 / 1%), rgb(17 17 17 / 70%)), url(/images/slider.jpg)`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'bottom',
          position: 'relative'
        }}>
          <div className="container mx-auto">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl mt-20">Our Exhibitions</h1>
            <p className="mx-auto max-w-2xl text-lg text-emerald-100">
              Discover our journey through prestigious international floriculture exhibitions
            </p>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            {/* Tab Buttons */}
            <div className="mb-12 flex flex-wrap justify-center gap-2 border-b border-gray-200">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 text-base font-medium transition-all duration-300 focus:outline-none ${
                    activeTab === tab.id
                      ? 'border-b-2 border-emerald-600 text-emerald-700'
                      : 'text-gray-600 hover:text-emerald-600'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Gallery Grid with Animation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
              >
                {currentImages.map((image, idx) => (
                  <motion.div
                    key={`${activeTab}-${idx}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="break-inside-avoid overflow-hidden rounded-2xl bg-gray-100 shadow-lg transition-all duration-300 hover:shadow-xl"
                  >
                    <div 
                      className="relative cursor-pointer overflow-hidden"
                      onClick={() => openLightbox(idx)}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        className="h-auto w-full transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {currentImages.length === 0 && (
              <div className="py-20 text-center text-gray-500">
                No images available for this category.
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-white transition-all hover:bg-white/20 md:top-6 md:right-6"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6 md:h-8 md:w-8" />
            </button>

            {/* Navigation Buttons */}
            {currentImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigatePrevious();
                  }}
                  className="absolute left-4 z-10 rounded-full bg-white/10 p-2 text-white transition-all hover:bg-white/20 md:left-6 md:p-3"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateNext();
                  }}
                  className="absolute right-4 z-10 rounded-full bg-white/10 p-2 text-white transition-all hover:bg-white/20 md:right-6 md:p-3"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
                </button>
              </>
            )}

            {/* Image Counter */}
            <div className="absolute top-4 left-4 rounded-full bg-black/50 px-3 py-1 text-sm text-white md:top-6 md:left-6">
              {currentImageIndex + 1} / {currentImages.length}
            </div>

            {/* Main Image */}
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="relative max-h-[90vh] max-w-[90vw] cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={currentImages[currentImageIndex]?.src || ''}
                alt={currentImages[currentImageIndex]?.alt || 'Lightbox image'}
                width={currentImages[currentImageIndex]?.width || 800}
                height={currentImages[currentImageIndex]?.height || 600}
                className="h-auto max-h-[90vh] w-auto max-w-[90vw] object-contain"
                priority
              />
              
              {/* Image Caption */}
              {currentImages[currentImageIndex]?.alt && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-center text-white">
                  <p className="text-sm md:text-base">
                    {currentImages[currentImageIndex].alt}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}