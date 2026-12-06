"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { schoolConfig } from "@/config/school";

export default function GalleryClient() {
  const categories = ["All", ...new Set(schoolConfig.campusMedia.map((m) => m.category))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered =
    activeCategory === "All"
      ? schoolConfig.campusMedia
      : schoolConfig.campusMedia.filter((m) => m.category === activeCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              activeCategory === cat
                ? "bg-navy-900 text-gold-400 shadow-md"
                : "bg-white text-navy-800 border border-navy-900/15 hover:border-gold-500"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            className="group text-left bg-white rounded-2xl overflow-hidden border border-navy-900/10 shadow-sm hover:shadow-xl transition-all cursor-pointer"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/35 transition-colors flex items-center justify-center">
                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div className="p-5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                {item.category}
              </span>
              <h3 className="font-serif text-lg font-bold text-navy-900 mt-1">
                {item.title}
              </h3>
              <p className="text-sm text-navy-700 mt-1">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-navy-900/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-navy-900/80 text-white flex items-center justify-center hover:bg-navy-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative aspect-[16/10] bg-navy-900">
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="p-5 bg-white">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                  {selectedItem.category}
                </span>
                <h3 className="font-serif text-xl font-bold text-navy-900 mt-0.5">
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-navy-700 mt-1">{selectedItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
