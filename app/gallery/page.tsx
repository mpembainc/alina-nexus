'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const images = [
  {
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069',
    title: 'Grand Ballroom Gala',
  },
  {
    url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098',
    title: 'Ethereal Garden Wedding',
  },
  {
    url: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=2072',
    title: 'Luxury Ceremony, Tanzania',
  },
  {
    url: '/images/gallery/1.jpg',
    title: 'Luxury Birthday Celebration',
  },
  {
    url: '/images/gallery/2.webp',
    title: 'Sophisticated Reception',
  },
  {
    url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070',
    title: 'Serene Hotel Wedding, Tanzania',
  },
  {
    url: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=2070',
    title: 'Zanzibar Beachfront Soirée',
  },
  {
    url: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070',
    title: 'Tropical Island Wedding',
  },
  {
    url: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2098',
    title: 'Zanzibar Sunset Celebration',
  },
];

export default function GalleryPage() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % images.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + images.length) % images.length);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20 px-margin-desktop max-w-7xl mx-auto w-full">
        <header className="mb-16 text-center">
          <span className="font-hanken text-label-md uppercase tracking-widest text-secondary block mb-4">
            The Visual Journal
          </span>
          <h1 className="font-bodoni text-display-lg text-primary">Signature Gallery</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              layoutId={`img-${idx}`}
              className="relative aspect-[4/5] overflow-hidden cursor-pointer group"
              onClick={() => setSelectedIdx(idx)}
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="font-hanken text-label-md uppercase tracking-widest text-on-primary border border-on-primary/30 px-6 py-2 backdrop-blur-sm">
                  View Detail
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />

      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedIdx(null)}
          >
            <button
              className="absolute top-8 right-8 text-on-primary/50 hover:text-on-primary transition-colors z-50"
              onClick={() => setSelectedIdx(null)}
            >
              <X size={32} />
            </button>

            <button
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-on-primary/50 hover:text-on-primary transition-colors z-50"
              onClick={prevImage}
            >
              <ChevronLeft size={48} />
            </button>

            <button
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-on-primary/50 hover:text-on-primary transition-colors z-50"
              onClick={nextImage}
            >
              <ChevronRight size={48} />
            </button>

            <div className="relative w-full max-w-5xl h-full flex flex-col items-center justify-center">
              <motion.div
                key={selectedIdx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
                className="relative w-full h-[80vh]"
              >
                <img
                  src={images[selectedIdx].url}
                  alt={images[selectedIdx].title}
                  className="w-full h-full object-contain"
                />
              </motion.div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mt-8 text-center"
              >
                <span className="font-hanken text-label-md uppercase tracking-widest text-secondary-fixed block mb-2">
                  Collection {selectedIdx + 1} / {images.length}
                </span>
                <h2 className="font-bodoni text-headline-md text-on-primary">
                  {images[selectedIdx].title}
                </h2>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
