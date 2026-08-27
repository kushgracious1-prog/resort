"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { EXPERIENCES, Experience } from "@/data/experiences";
import { Clock, Users, Check, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type CategoryFilter = "all" | "sailing" | "culinary" | "wellness" | "excursion";

export default function ExperiencesPage() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [activeItem, setActiveItem] = useState<Experience | null>(null);

  const filteredItems = filter === "all"
    ? EXPERIENCES
    : EXPERIENCES.filter((item) => item.category === filter);

  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />

      <main className="flex-1 space-y-12 pb-24">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 text-center space-y-4">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-terracotta font-medium">
            Aegean Pursuits
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-deep-olive max-w-3xl mx-auto">
            Curated Experiences
          </h1>
          <p className="text-sm sm:text-base text-deep-olive/80 font-sans max-w-xl mx-auto leading-relaxed">
            Private kaiki sunset sails, estate olive harvesting, hands-on taverna cooking classes, and ancient trail walks.
          </p>
        </section>

        {/* CATEGORY FILTER */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 border-b border-sand-grey pb-4">
            {(["all", "sailing", "culinary", "wellness", "excursion"] as CategoryFilter[]).map((cat) => (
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

        {/* GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-limewash border border-sand-grey flex flex-col justify-between group p-6 space-y-4"
              >
                <div className="space-y-4">
                  <ImagePlaceholder src={item.imageUrl} caption={item.imageCaption} aspectRatio="16/9" />
                  <span className="text-[11px] font-sans uppercase tracking-wider text-terracotta block">
                    {item.category}
                  </span>
                  <h2 className="font-serif text-2xl text-deep-olive group-hover:text-terracotta transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-deep-olive/75 font-sans leading-relaxed">
                    {item.subtitle}
                  </p>

                  <div className="pt-2 flex items-center space-x-4 text-xs font-sans text-deep-olive/70 border-t border-sand-grey/40">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-terracotta" />
                      <span>{item.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5 text-terracotta" />
                      <span>{item.groupSize}</span>
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-sand-grey/40 flex items-center justify-between">
                  <button
                    onClick={() => setActiveItem(item)}
                    className="text-xs uppercase tracking-wider text-deep-olive hover:text-terracotta font-sans font-medium flex items-center space-x-1 cursor-pointer"
                  >
                    <span>View Details & Highlights</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* DETAIL MODAL */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-deep-olive/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-limewash border border-sand-grey max-w-2xl w-full p-6 md:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 text-deep-olive hover:text-terracotta p-2 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-terracotta font-medium">
                {activeItem.category} • {activeItem.duration}
              </span>
              <h3 className="font-serif text-3xl text-deep-olive">{activeItem.title}</h3>
              <p className="text-xs text-deep-olive/70 font-sans">{activeItem.subtitle}</p>
            </div>

            <ImagePlaceholder src={activeItem.imageUrl} caption={activeItem.imageCaption} aspectRatio="16/9" />

            <div className="space-y-3 font-sans text-xs sm:text-sm text-deep-olive/80 leading-relaxed">
              <p>{activeItem.description}</p>
            </div>

            <div className="space-y-3 border-t border-sand-grey pt-4">
              <h4 className="font-serif text-lg text-deep-olive">Experience Highlights</h4>
              <ul className="space-y-2">
                {activeItem.highlights.map((h, i) => (
                  <li key={i} className="flex items-start space-x-2 text-xs font-sans text-deep-olive/80">
                    <Check className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-sand-grey flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-sans text-deep-olive/70">
                Group size: {activeItem.groupSize}
              </span>
              <Link
                href={`/contact?subject=${encodeURIComponent(activeItem.title)}`}
                className="bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-6 py-3 transition-colors font-sans w-full sm:w-auto text-center min-h-[44px]"
              >
                Inquire about availability
              </Link>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
