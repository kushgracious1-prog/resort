import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Heart, ShieldCheck, Sun, Compass } from "lucide-react";

export const metadata = {
  title: "Our Story & Family Stewardship | Kyma Bay Resort & Spa",
  description: "Learn about the Kyriakou family history, our 1976 origins, and our barefoot luxury philosophy on the Náxima Coast.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />

      <main className="flex-1 space-y-16 md:space-y-24 pb-24">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 text-center space-y-6">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-terracotta font-medium">
            Since 1976 • Náxima Coast
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-deep-olive max-w-4xl mx-auto leading-tight">
            Three Generations of Aegean Stewardship
          </h1>
          <p className="text-sm sm:text-base text-deep-olive/80 font-sans max-w-2xl mx-auto leading-relaxed">
            Kyma Bay began as a modest four-room guest house built from local stone. Today, it remains a family sanctuary dedicated to quiet luxury, warm hospitality, and deep respect for the coastline.
          </p>
          <div className="pt-4 max-w-5xl mx-auto">
            <ImagePlaceholder
              src="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=2000&q=85"
              caption="Archive photograph of original stone guest rooms built by Nikos Kyriakou in 1976 alongside current restored resort headland"
              aspectRatio="21/9"
            />
          </div>
        </section>

        {/* PROPERTY HISTORY & THE FAMILY */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
                Our Origins
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive">
                From fisherman's shelter to boutique haven.
              </h2>
              <div className="space-y-4 text-sm text-deep-olive/80 font-sans leading-relaxed">
                <p>
                  In the summer of 1976, Nikos Kyriakou built four simple stone rooms overlooking Náxima harbor to host traveling artists and sea navigators. His wife Sophia cooked daily meals using olives from their family trees and morning fish from local boats.
                </p>
                <p>
                  In 2016, third-generation host Elena Kyriakou oversaw a comprehensive restoration. Expanding thoughtfully to 42 suites and villas, the architectural project prioritized Cycladic plaster techniques, low-profile stone structures, and passive cooling principles.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ImagePlaceholder
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=85"
                caption="Elena Kyriakou standing under the shade of the restored family olive grove"
                aspectRatio="4/3"
              />
            </div>
          </div>
        </section>

        {/* BRAND PILLARS */}
        <section className="bg-sand-light/60 border-y border-sand-grey py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
                Our Values
              </span>
              <h2 className="font-serif text-3xl text-deep-olive">
                The Four Pillars of Kyma Bay
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-limewash border border-sand-grey p-6 space-y-3">
                <Sun className="w-6 h-6 text-terracotta" />
                <h3 className="font-serif text-xl text-deep-olive">Coastal Serenity</h3>
                <p className="text-xs text-deep-olive/70 font-sans leading-relaxed">
                  Low-density footprint designed to blend into the cliffside with minimal visual impact on the Aegean horizon.
                </p>
              </div>

              <div className="bg-limewash border border-sand-grey p-6 space-y-3">
                <Heart className="w-6 h-6 text-terracotta" />
                <h3 className="font-serif text-xl text-deep-olive">Culinary Terroir</h3>
                <p className="text-xs text-deep-olive/70 font-sans leading-relaxed">
                  Every dish is rooted in local agriculture—estate olive oil, wild mountain herbs, and daily catches.
                </p>
              </div>

              <div className="bg-limewash border border-sand-grey p-6 space-y-3">
                <ShieldCheck className="w-6 h-6 text-terracotta" />
                <h3 className="font-serif text-xl text-deep-olive">Sustainability</h3>
                <p className="text-xs text-deep-olive/70 font-sans leading-relaxed">
                  Solar thermal heating, greywater recycling for botanical gardens, and zero single-use plastics across all 42 suites.
                </p>
              </div>

              <div className="bg-limewash border border-sand-grey p-6 space-y-3">
                <Compass className="w-6 h-6 text-terracotta" />
                <h3 className="font-serif text-xl text-deep-olive">Family Stewardship</h3>
                <p className="text-xs text-deep-olive/70 font-sans leading-relaxed">
                  Unpretentious, attentive hospitality where guests are welcomed as returning friends.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY GUESTS RETURN */}
        <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
            Guest Experience
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive">
            Why Guests Return Year After Year
          </h2>
          <p className="text-sm text-deep-olive/80 font-sans leading-relaxed max-w-2xl mx-auto">
            "Over 60% of our guests have stayed with us before. They return for the stillness of the mornings, the authentic flavor of Chef Vangelis’s dishes, and the feeling that time moves slower here."
          </p>
          <div className="pt-4">
            <Link
              href="/rooms"
              className="inline-flex items-center justify-center bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-8 py-3.5 transition-colors font-sans min-h-[44px]"
            >
              Explore our accommodations
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
