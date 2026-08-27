"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ROOMS } from "@/data/rooms";
import { Users, Maximize, ArrowRight } from "lucide-react";

export default function RoomsPage() {
  const [selectedView, setSelectedView] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredRooms = ROOMS.filter((room) => {
    if (selectedView !== "all" && room.viewType !== selectedView) return false;
    if (selectedCategory !== "all" && room.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />

      <main className="flex-1 space-y-12 pb-24">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 text-center space-y-4">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-terracotta font-medium">
            Accommodations
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-deep-olive max-w-3xl mx-auto">
            Suites & Villas
          </h1>
          <p className="text-sm sm:text-base text-deep-olive/80 font-sans max-w-xl mx-auto leading-relaxed">
            Forty-two sanctuary spaces built from local stone and limewash plaster, framing the Aegean horizon.
          </p>
        </section>

        {/* FILTERS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-sand-light/50 border border-sand-grey p-4 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <div className="space-y-1">
                <label className="block text-[11px] font-sans uppercase tracking-wider text-deep-olive/70">
                  Accommodation Type
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-white border border-sand-grey px-3 py-2 text-xs text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                >
                  <option value="all">All Accommodations</option>
                  <option value="suite">Suites</option>
                  <option value="villa">Villas</option>
                  <option value="residence">Residences</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-sans uppercase tracking-wider text-deep-olive/70">
                  Coastal View
                </label>
                <select
                  value={selectedView}
                  onChange={(e) => setSelectedView(e.target.value)}
                  className="bg-white border border-sand-grey px-3 py-2 text-xs text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                >
                  <option value="all">All Coastal Views</option>
                  <option value="Panoramic Aegean View">Panoramic Aegean View</option>
                  <option value="Sea View">Sea View</option>
                  <option value="Garden & Coast View">Garden & Coast View</option>
                </select>
              </div>
            </div>

            <div className="text-xs text-deep-olive/70 font-sans">
              Showing {filteredRooms.length} of {ROOMS.length} spaces
            </div>
          </div>
        </section>

        {/* ROOMS GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRooms.map((room) => (
              <div
                key={room.id}
                className="bg-limewash border border-sand-grey flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <ImagePlaceholder
                    src={room.heroImageUrl}
                    caption={room.heroImageCaption}
                    aspectRatio="4/3"
                  />
                  <div className="p-6 space-y-3">
                    <span className="text-[11px] font-sans uppercase tracking-wider text-terracotta">
                      {room.viewType}
                    </span>
                    <h2 className="font-serif text-2xl text-deep-olive group-hover:text-terracotta transition-colors">
                      {room.name}
                    </h2>
                    <p className="text-xs text-deep-olive/75 font-sans leading-relaxed line-clamp-2">
                      {room.subtitle}
                    </p>

                    <div className="pt-2 flex items-center space-x-4 text-xs font-sans text-deep-olive/70 border-t border-sand-grey/40">
                      <span className="flex items-center space-x-1">
                        <Users className="w-3.5 h-3.5 text-terracotta" />
                        <span>Up to {room.capacity.maxGuests} guests</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Maximize className="w-3.5 h-3.5 text-terracotta" />
                        <span>{room.sizeSqMeters} m²</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-sand-grey/40 flex items-center justify-between mt-4">
                  <span className="text-xs font-sans text-deep-olive/80">
                    €{room.indicativeRateEuro.low} – €{room.indicativeRateEuro.high} / night
                  </span>
                  <Link
                    href={`/rooms/${room.slug}`}
                    className="inline-flex items-center space-x-1 text-xs uppercase tracking-wider text-terracotta hover:underline font-sans font-medium"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
