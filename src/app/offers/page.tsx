import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { OFFERS } from "@/data/offers";
import { Calendar, Clock, Check, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Seasonal Offers & Packages | Kyma Bay Resort & Spa",
  description: "Curated Aegean escape packages including thalassotherapy wellness, romance honeymoons, and autumn olive harvest stays.",
};

export default function OffersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />

      <main className="flex-1 space-y-16 md:space-y-24 pb-24">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 text-center space-y-4">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-terracotta font-medium">
            Special Stays
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-deep-olive max-w-3xl mx-auto">
            Seasonal Packages
          </h1>
          <p className="text-sm sm:text-base text-deep-olive/80 font-sans max-w-xl mx-auto leading-relaxed">
            Thoughtfully combined experiences for wellness seekers, couples, and autumn food lovers.
          </p>
        </section>

        {/* OFFERS LIST */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {OFFERS.map((offer, idx) => (
            <div
              key={offer.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-sand-light/40 border border-sand-grey p-6 sm:p-10 ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap items-center gap-3 text-xs font-sans text-terracotta">
                  <span className="flex items-center space-x-1 border border-terracotta/30 px-2.5 py-1 bg-white/60">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{offer.validDates}</span>
                  </span>
                  <span className="flex items-center space-x-1 border border-sand-grey px-2.5 py-1 text-deep-olive/70">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Min {offer.minimumStay}</span>
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive">
                    {offer.title}
                  </h2>
                  <p className="text-xs font-sans text-deep-olive/70 font-medium uppercase tracking-wider">
                    {offer.subtitle}
                  </p>
                </div>

                <p className="text-sm text-deep-olive/80 font-sans leading-relaxed">
                  {offer.description}
                </p>

                <div className="space-y-2 border-t border-sand-grey/60 pt-4">
                  <h3 className="font-serif text-lg text-deep-olive">Package Inclusions</h3>
                  <ul className="space-y-2">
                    {offer.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs font-sans text-deep-olive/80">
                        <Check className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <Link
                    href={`/book?offer=${offer.slug}&room=${offer.recommendedRoomSlug}`}
                    className="inline-flex items-center justify-center bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-6 py-3.5 transition-colors font-sans text-center min-h-[44px]"
                  >
                    Check dates for this package
                  </Link>
                  <Link
                    href={`/rooms/${offer.recommendedRoomSlug}`}
                    className="inline-flex items-center justify-center text-xs uppercase tracking-wider text-deep-olive hover:text-terracotta font-sans space-x-1 py-3 text-center"
                  >
                    <span>Recommended Suite</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ImagePlaceholder
                  src={offer.imageUrl}
                  caption={offer.imageCaption}
                  aspectRatio="4/3"
                />
              </div>
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
