import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { MapPin, Plane, Ship, Compass, Sun, Shield } from "lucide-react";

export const metadata = {
  title: "Location & Travel Guide | Kyma Bay Resort & Spa",
  description: "Getting to Kyma Bay on the Náxima Coast. Airport transfer details, ferry ports, local area guide, and best times to visit.",
};

export default function LocationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />

      <main className="flex-1 space-y-16 md:space-y-24 pb-24">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 text-center space-y-6">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-terracotta font-medium">
            Náxima Coast • Aegean Sea
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-deep-olive max-w-4xl mx-auto leading-tight">
            Finding Your Way to the Coast
          </h1>
          <p className="text-sm sm:text-base text-deep-olive/80 font-sans max-w-2xl mx-auto leading-relaxed">
            Kyma Bay is situated on the quiet western headland of Náxima, shielded from main ferry harbors yet conveniently connected by private transfer.
          </p>
        </section>

        {/* MAP EMBED SLOT & ADDRESS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8">
              <ImagePlaceholder
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85"
                caption="Interactive coastal map embed showing Náxima cove, airport route, and harbor access"
                aspectRatio="16/9"
                className="w-full h-full min-h-[350px]"
              />
            </div>
            <div className="lg:col-span-4 bg-sand-light/50 border border-sand-grey p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-sans uppercase tracking-widest text-terracotta font-medium">
                  Property Address
                </span>
                <h2 className="font-serif text-2xl text-deep-olive">
                  Kyma Bay Resort & Spa
                </h2>
                <div className="text-xs text-deep-olive/80 font-sans space-y-2 leading-relaxed">
                  <p className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                    <span>Náxima Coastal Road, Headland Cove, 84400 Aegean Islands, Greece</span>
                  </p>
                  <p>GPS Coordinates: 37.0850° N, 25.1500° E</p>
                </div>
              </div>
              <div className="pt-4 border-t border-sand-grey/60">
                <p className="text-xs font-sans text-deep-olive/70 mb-3">
                  Need private arrival transfer arranged?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-terracotta text-white text-xs uppercase tracking-widest px-5 py-2.5 w-full text-center transition-colors font-sans min-h-[44px]"
                >
                  Request Airport Transfer
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* GETTING THERE DETAILS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="border-b border-sand-grey pb-4">
            <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
              Arrival Options
            </span>
            <h2 className="font-serif text-3xl text-deep-olive mt-1">
              Getting Here
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-limewash border border-sand-grey p-6 space-y-3">
              <Plane className="w-6 h-6 text-terracotta" />
              <h3 className="font-serif text-xl text-deep-olive">By Air</h3>
              <p className="text-xs text-deep-olive/80 font-sans leading-relaxed">
                Fly into Náxima Island Airport (JNX) or nearby Mykonos/Santorini airports. Direct domestic flights run daily from Athens (35 mins). Private driver pickup available at JNX (25 mins drive).
              </p>
            </div>

            <div className="bg-limewash border border-sand-grey p-6 space-y-3">
              <Ship className="w-6 h-6 text-terracotta" />
              <h3 className="font-serif text-xl text-deep-olive">By Sea Ferry</h3>
              <p className="text-xs text-deep-olive/80 font-sans leading-relaxed">
                High-speed catamarans operate daily from Piraeus Port (Athens, 3.5 hrs) to Náxima Main Harbor. Our private chauffeur meets guests directly at the ferry pier (30 mins drive).
              </p>
            </div>

            <div className="bg-limewash border border-sand-grey p-6 space-y-3">
              <Compass className="w-6 h-6 text-terracotta" />
              <h3 className="font-serif text-xl text-deep-olive">Private Boat Transfer</h3>
              <p className="text-xs text-deep-olive/80 font-sans leading-relaxed">
                Arriving from a neighboring Cycladic island? Our private wooden kaiki or express RIB boat can pick up guests directly from nearby harbor docks.
              </p>
            </div>
          </div>
        </section>

        {/* BEST TIME TO VISIT & LOCAL AREA GUIDE */}
        <section className="bg-sand-light/60 border-y border-sand-grey py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
                  Seasonal Guidance
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive">
                  Best Times to Visit Náxima
                </h2>
                <div className="space-y-4 text-xs sm:text-sm text-deep-olive/80 font-sans leading-relaxed">
                  <div className="flex items-start space-x-3">
                    <Sun className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-deep-olive">Late Spring (May – June):</strong>
                      <p>Warm sunshine, flowering hillsides, quiet beaches, ideal for hiking and thalassotherapy.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Sun className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-deep-olive">High Summer (July – August):</strong>
                      <p>Vibrant Aegean atmosphere, perfect sea temperatures, light coastal meltemi breezes.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-deep-olive">Autumn Harvest (September – October):</strong>
                      <p>Warm sea waters, grape and olive harvesting in the family grove, peaceful sunsets.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6">
                <ImagePlaceholder
                  src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=85"
                  caption="Sun-drenched Aegean headland path with olive trees overlooking quiet blue water"
                  aspectRatio="4/3"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
