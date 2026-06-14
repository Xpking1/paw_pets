"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

export function Gallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const images = [
    { src: "/images/gallery_1.png", alt: "Golden Retriever checkup", span: "md:col-span-2 md:row-span-2" },
    { src: "/images/gallery_2.png", alt: "Vet with white cat", span: "md:col-span-1 md:row-span-1" },
    { src: "/images/gallery_3.png", alt: "Happy family waiting room", span: "md:col-span-1 md:row-span-1" },
    { src: "/images/gallery_4.png", alt: "Modern veterinary surgery room", span: "md:col-span-1 md:row-span-2" },
    { src: "/images/gallery_5.png", alt: "Pet dog grooming", span: "md:col-span-1 md:row-span-1" },
    { src: "/images/gallery_6.png", alt: "Vet holding dog paw", span: "md:col-span-2 md:row-span-1" },
  ];

  return (
    <section className="py-20 lg:py-32 bg-[var(--color-dark-gray)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[var(--color-pet-green)] font-bold tracking-wider text-sm uppercase">Clinic Gallery</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-6">
            Take a Look Inside
          </h2>
          <p className="text-lg text-gray-400">
            A clean, modern, and stress-free environment designed specifically for the comfort of your pets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4">
          {images.map((img, i) => (
            <div 
              key={i} 
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.span}`}
              onClick={() => setSelectedImg(img.src)}
            >
              <Image 
                src={img.src} 
                alt={img.alt} 
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[var(--color-medical-blue)] text-white flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
                  <ZoomIn className="w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImg && (
          <div 
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImg(null)}
          >
            <button 
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); setSelectedImg(null); }}
            >
              <X className="w-6 h-6" />
            </button>
            <div 
              className="relative w-full max-w-5xl aspect-[4/3] md:aspect-[16/9]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image 
                src={selectedImg} 
                alt="Enlarged gallery image" 
                fill
                className="object-contain rounded-lg"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
