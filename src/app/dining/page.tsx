import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Tabs } from "@/components/ui/Tabs";
import { DINING_VENUES } from "@/data/dining";
import { Clock, Utensils, Heart } from "lucide-react";

export const metadata = {
  title: "Dining & Culinary Terroir | Kyma Bay Resort & Spa",
  description: "Taverna Náxima and Ákron Wine Bar. Harbor-side sea dining, organic estate olive oil, and rare Cycladic volcanic wines.",
};

export default function DiningPage() {
  const menuTabs = DINING_VENUES.map((venue) => ({
    id: venue.id,
    label: venue.name,
    content: (
      <div className="space-y-8 pt-4">
        <div className="space-y-2 border-b border-sand-grey pb-4">
          <h3 className="font-serif text-2xl text-deep-olive">{venue.name} Sample Seasonal Menu</h3>
          <p className="text-xs text-deep-olive/70 font-sans">{venue.concept} • {venue.hours}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {venue.menuHighlights.map((cat, idx) => (
            <div key={idx} className="space-y-4">
              <h4 className="font-serif text-xl text-terracotta border-b border-sand-grey/60 pb-2">
                {cat.category}
              </h4>
              <div className="space-y-4">
                {cat.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="space-y-1">
                    <div className="flex items-baseline justify-between">
                      <h5 className="font-serif text-lg text-deep-olive">{item.name}</h5>
                      <span className="font-sans text-xs text-deep-olive font-medium ml-4">
                        €{item.priceEuro}
                      </span>
                    </div>
                    <p className="text-xs font-sans text-deep-olive/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />

      <main className="flex-1 space-y-16 md:space-y-24 pb-24">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 text-center space-y-4">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-terracotta font-medium">
            Culinary Terroir
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-deep-olive max-w-3xl mx-auto">
            Taverna Náxima & Cliffside Wine Bar
          </h1>
          <p className="text-sm sm:text-base text-deep-olive/80 font-sans max-w-xl mx-auto leading-relaxed">
            Authentic Aegean cuisine shaped by daily catches, organic estate olive oil, and rare island wines.
          </p>
        </section>

        {/* VENUES SHOWCASE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {DINING_VENUES.map((venue, idx) => (
            <div
              key={venue.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-sans uppercase tracking-widest text-terracotta font-medium">
                  {venue.concept}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive">
                  {venue.name}
                </h2>
                <p className="text-sm text-deep-olive/80 font-sans leading-relaxed">
                  {venue.description}
                </p>

                <div className="space-y-2 text-xs font-sans text-deep-olive/80 border-y border-sand-grey py-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-terracotta" />
                    <span><strong>Hours:</strong> {venue.hours}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Utensils className="w-4 h-4 text-terracotta" />
                    <span><strong>Atmosphere:</strong> {venue.ambiance}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-6 py-3 transition-colors font-sans min-h-[44px]"
                  >
                    Reserve a table
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ImagePlaceholder
                  src={venue.heroImageUrl}
                  caption={venue.heroImageCaption}
                  aspectRatio="4/3"
                />
              </div>
            </div>
          ))}
        </section>

        {/* MENUS TABS */}
        <section className="bg-sand-light/60 border-y border-sand-grey py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-sans uppercase tracking-[0.25em] text-terracotta font-medium">
                Seasonal Offerings
              </span>
              <h2 className="font-serif text-3xl text-deep-olive">
                Explore Our Menus
              </h2>
            </div>

            <Tabs items={menuTabs} />
          </div>
        </section>

        {/* HOST / CHEF STORY */}
        <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Heart className="w-6 h-6 text-terracotta mx-auto" />
          <h2 className="font-serif text-3xl text-deep-olive">
            "Food served as if you are family sitting at our own kitchen table."
          </h2>
          <p className="text-xs sm:text-sm font-sans text-deep-olive/80 leading-relaxed max-w-xl mx-auto">
            Chef Vangelis sources seafood from three fisherman brothers who dock each morning right at the resort pier. Vegetables are picked daily from our kitchen garden.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
