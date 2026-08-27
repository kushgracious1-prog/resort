"use client";
import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type CategoryFilter = "all" | "suites" | "grounds" | "dining" | "coastline";

export default function GalleryPage() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = filter === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filter);

  const openLightbox = (item: GalleryItem) => {
    setActiveItem(item);
  };

  const closeLightbox = () => {
    setActiveItem(null);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    if (!activeItem) return;
    const currentIndex = filteredItems.findIndex((i) => i.id === activeItem.id);
    if (currentIndex === -1) return;

    let newIndex = direction === "prev" ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0) newIndex = filteredItems.length - 1;
    if (newIndex >= filteredItems.length) newIndex = 0;

    setActiveItem(filteredItems[newIndex]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />

      <main className="flex-1 space-y-12 pb-24">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 text-center space-y-4">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-terracotta font-medium">
            Visual Journal
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-deep-olive max-w-3xl mx-auto">
            Kyma Bay Gallery
          </h1>
          <p className="text-sm sm:text-base text-deep-olive/80 font-sans max-w-xl mx-auto leading-relaxed">
            A glimpse into life along the Náxima Coast—sunlit suites, quiet gardens, harbor dining, and Aegean coves.
          </p>
        </section>

        {/* CATEGORY FILTERS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 border-b border-sand-grey pb-4">
            {(["all", "suites", "grounds", "dining", "coastline"] as CategoryFilter[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-4 py-2 text-xs uppercase tracking-widest transition-colors font-sans cursor-pointer min-h-[44px]",
                  filter === cat
                    ? "bg-deep-olive text-limewash font-medium"
                    : "bg-transparent text-deep-olive/70 hover:text-deep-olive hover:bg-sand-light/50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* GALLERY GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item)}
                className="cursor-pointer group relative overflow-hidden border border-sand-grey"
              >
                <ImagePlaceholder
                  caption={item.caption}
                  aspectRatio={item.aspectRatio}
                  className="transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-deep-olive/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-xs text-limewash font-sans uppercase tracking-wider bg-deep-olive/80 px-3 py-1">
                    Click to view details
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* LIGHTBOX DIALOG */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-deep-olive/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-limewash hover:text-terracotta p-2 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={() => navigateLightbox("prev")}
            className="absolute left-4 text-limewash hover:text-terracotta p-3 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <div className="max-w-4xl w-full space-y-4 text-center">
            <ImagePlaceholder
              caption={activeItem.caption}
              aspectRatio="16/9"
              className="w-full max-h-[70vh] object-contain border-sand-grey/40"
            />
            <p className="text-sm font-sans text-limewash/90 tracking-wide max-w-xl mx-auto">
              [Photo needed: {activeItem.caption}]
            </p>
          </div>

          <button
            onClick={() => navigateLightbox("next")}
            className="absolute right-4 text-limewash hover:text-terracotta p-3 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Next Image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
}
