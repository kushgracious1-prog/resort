import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { JsonLdSchema } from "@/components/seo/JsonLdSchema";
import { ROOMS } from "@/data/rooms";
import { EXPERIENCES } from "@/data/experiences";
import { Calendar, Users, ArrowRight, Quote, Compass, Anchor } from "lucide-react";

export default function HomePage() {
  const featuredSuites = ROOMS.slice(0, 3);
  const featuredExperiences = EXPERIENCES.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-limewash selection:bg-terracotta selection:text-white">
      <JsonLdSchema />
      <Header />

      <main className="flex-1 space-y-20 md:space-y-32 pb-24">
        {/* HERO SECTION */}
        <section className="relative px-4 sm:px-6 lg:px-8 pt-8 md:pt-16 max-w-7xl mx-auto w-full">
          <div className="space-y-8 text-center max-w-4xl mx-auto">
            <span className="text-xs font-sans uppercase tracking-[0.3em] text-terracotta font-medium">
              Náxima Coast • Aegean Sea
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-deep-olive leading-[1.1] tracking-tight">
              Mornings that start with the sea.
            </h1>
            <p className="text-base sm:text-lg text-deep-olive/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Quiet, sun-warmed hospitality shaped by three generations of family stewardship. Forty-two suites and villas perched above Aegean blue.
            </p>
          </div>

          {/* Hero Image Slot */}
          <div className="mt-10 md:mt-14">
            <ImagePlaceholder
              src="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=2000&q=90"
              caption="Panoramic view of Kyma Bay suites stepping down the headland toward the sea at morning light"
              aspectRatio="21/9"
              className="w-full shadow-xs"
            />
          </div>

          {/* Availability Widget Teaser */}
          <div className="mt-8 max-w-3xl mx-auto bg-white/90 border border-sand-grey p-4 md:p-6 shadow-xs">
            <form action="/book" method="GET" className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div className="space-y-1 text-left">
                <label className="block text-[11px] font-sans uppercase tracking-wider text-deep-olive/70">
                  Stay Dates
                </label>
                <div className="flex items-center space-x-2 border border-sand-grey px-3 py-2.5 text-xs text-deep-olive bg-limewash/40">
                  <Calendar className="w-4 h-4 text-terracotta" />
                  <span>Select Dates</span>
                </div>
              </div>
              <div className="space-y-1 text-left">
                <label className="block text-[11px] font-sans uppercase tracking-wider text-deep-olive/70">
                  Guests
                </label>
                <div className="flex items-center space-x-2 border border-sand-grey px-3 py-2.5 text-xs text-deep-olive bg-limewash/40">
                  <Users className="w-4 h-4 text-terracotta" />
                  <span>2 Adults</span>
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest py-3 px-4 transition-colors font-sans min-h-[44px]"
                >
                  Check Availability
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* WELCOME / HOST STORY SNIPPET */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
                Our Stewardship
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive leading-tight">
                Barefoot luxury shaped by family, not a playbook.
              </h2>
              <p className="text-sm text-deep-olive/80 font-sans leading-relaxed">
                My grandfather built the first four stone rooms here in 1976 using local Náxima slate. Today, as third-generation hosts, we preserve that same unhurried warmth—where time is measured by the light shifting across the water and afternoon shade under the olive trees.
              </p>
              <div className="pt-2 flex items-center space-x-4">
                <div className="border-l-2 border-terracotta pl-4">
                  <p className="font-serif text-lg text-deep-olive italic">
                    "Nothing to do. Everywhere to be."
                  </p>
                  <p className="text-xs font-sans text-deep-olive/60 uppercase tracking-wider mt-1">
                    — Elena Kyriakou, Host
                  </p>
                </div>
              </div>
              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-deep-olive hover:text-terracotta transition-colors group font-sans"
                >
                  <span>Read our family history</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ImagePlaceholder
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=85"
                caption="Elena Kyriakou pouring fresh olive oil at the outdoor morning terrace"
                aspectRatio="4/3"
                className="w-full"
              />
            </div>
          </div>
        </section>

        {/* FEATURED SUITES TEASER */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-sand-grey pb-6 gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
                Accommodations
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive mt-2">
                Suites & Villas
              </h2>
            </div>
            <Link
              href="/rooms"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-deep-olive hover:text-terracotta font-sans transition-colors"
            >
              <span>Explore all 42 accommodations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredSuites.map((room) => (
              <div key={room.id} className="bg-limewash border border-sand-grey flex flex-col justify-between group">
                <div className="space-y-4">
                  <ImagePlaceholder
                    src={room.heroImageUrl}
                    caption={room.heroImageCaption}
                    aspectRatio="4/3"
                  />
                  <div className="p-6 space-y-3">
                    <span className="text-[11px] font-sans uppercase tracking-wider text-terracotta">
                      {room.viewType} • {room.sizeSqMeters} m²
                    </span>
                    <h3 className="font-serif text-2xl text-deep-olive group-hover:text-terracotta transition-colors">
                      {room.name}
                    </h3>
                    <p className="text-xs text-deep-olive/70 font-sans leading-relaxed">
                      {room.subtitle}
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0 border-t border-sand-grey/40 flex items-center justify-between mt-4">
                  <span className="text-xs font-sans text-deep-olive/80">
                    From €{room.indicativeRateEuro.low} / night
                  </span>
                  <Link
                    href={`/rooms/${room.slug}`}
                    className="text-xs uppercase tracking-wider text-terracotta hover:underline font-sans font-medium"
                  >
                    View this suite
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DINING HIGHLIGHT */}
        <section className="bg-sand-light/60 border-y border-sand-grey py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <ImagePlaceholder
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85"
                  caption="Taverna Náxima long table set under stone arches by the water"
                  aspectRatio="4/3"
                />
              </div>
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
                  Culinary Terroir
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive">
                  Taverna Náxima & Cliffside Wine Bar
                </h2>
                <p className="text-sm text-deep-olive/80 font-sans leading-relaxed">
                  Harbor-side seafood caught by local boats each dawn, served alongside heirloom garden tomatoes and cold-pressed oil from our family olive groves.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-2 border-y border-sand-grey/70 py-4">
                  <div>
                    <span className="font-serif text-3xl text-deep-olive">1976</span>
                    <p className="text-[11px] font-sans text-deep-olive/70 uppercase tracking-wider mt-1">
                      Original harbor taverna founded
                    </p>
                  </div>
                  <div>
                    <span className="font-serif text-3xl text-deep-olive">100%</span>
                    <p className="text-[11px] font-sans text-deep-olive/70 uppercase tracking-wider mt-1">
                      Organic estate oil & local wine
                    </p>
                  </div>
                </div>
                <div>
                  <Link
                    href="/dining"
                    className="inline-flex items-center justify-center bg-deep-olive text-limewash hover:bg-deep-olive/90 text-xs uppercase tracking-widest px-6 py-3 transition-colors font-sans min-h-[44px]"
                  >
                    See tonight's taverna menu
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SPA & EXPERIENCES TEASER */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
              Slow Living
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive">
              Wellness & Aegean Pursuits
            </h2>
            <p className="text-sm text-deep-olive/70 font-sans">
              From heated thalassotherapy seawater pools to sunset kaiki sailing along secluded coves.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredExperiences.map((item) => (
              <div key={item.id} className="border border-sand-grey p-6 space-y-4 bg-limewash flex flex-col justify-between">
                <div className="space-y-3">
                  <ImagePlaceholder src={item.imageUrl} caption={item.imageCaption} aspectRatio="16/9" />
                  <span className="text-[11px] font-sans uppercase tracking-wider text-terracotta block">
                    {item.category} • {item.duration}
                  </span>
                  <h3 className="font-serif text-xl text-deep-olive">
                    {item.title}
                  </h3>
                  <p className="text-xs text-deep-olive/70 font-sans leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
                <div className="pt-4 border-t border-sand-grey/40">
                  <Link
                    href="/experiences"
                    className="text-xs uppercase tracking-wider text-deep-olive hover:text-terracotta transition-colors font-sans flex items-center space-x-1"
                  >
                    <span>Inquire about this experience</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PULL-QUOTE */}
        <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Quote className="w-8 h-8 text-terracotta/40 mx-auto" />
          <p className="font-serif text-2xl sm:text-3xl text-deep-olive leading-relaxed italic">
            "Kyma Bay doesn't feel like a luxury resort; it feels like staying at the private Aegean villa of old friends who happen to run an extraordinary kitchen."
          </p>
          <div className="text-xs font-sans uppercase tracking-widest text-deep-olive/60">
            — Guest Review, Summer 2024
          </div>
        </section>

        {/* LOCATION TEASER */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-sand-grey p-8 md:p-12 bg-sand-light/30 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
                The Náxima Coast
              </span>
              <h2 className="font-serif text-3xl text-deep-olive">
                Quiet waters, forty minutes from the main port.
              </h2>
              <p className="text-sm text-deep-olive/80 font-sans leading-relaxed">
                Tucked away from crowded ferry ports, our cove offers natural shelter and gentle sea breezes. Private airport transfer service arranged upon request.
              </p>
              <div className="pt-2">
                <Link
                  href="/location"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-deep-olive hover:text-terracotta transition-colors font-sans"
                >
                  <Compass className="w-4 h-4 text-terracotta" />
                  <span>View travel directions & local guide</span>
                </Link>
              </div>
            </div>
            <div className="md:col-span-5">
              <ImagePlaceholder
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
                caption="Illustrated coastal map slot showing Náxima bay position and island cove"
                aspectRatio="4/3"
              />
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Anchor className="w-6 h-6 text-terracotta mx-auto" />
          <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive">
            Begin your Aegean journey.
          </h2>
          <p className="text-sm text-deep-olive/70 font-sans max-w-md mx-auto">
            Reserve your stay request directly with our family reservations team.
          </p>
          <div>
            <Link
              href="/book"
              className="inline-flex items-center justify-center bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-8 py-4 transition-colors font-sans min-h-[44px]"
            >
              Request your stay dates
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
