import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Accordion } from "@/components/ui/Accordion";
import { WELLNESS_FACILITIES, WELLNESS_TREATMENTS } from "@/data/wellness";
import { Droplet, Sparkles, Waves } from "lucide-react";

export const metadata = {
  title: "Spa & Thalassotherapy Wellness | Kyma Bay Resort & Spa",
  description: "Seawater thalassotherapy pool, cedar steam room, and natural Aegean treatments at Kyma Bay Resort & Spa.",
};

export default function WellnessPage() {
  const treatmentAccordionItems = WELLNESS_TREATMENTS.map((t) => ({
    id: t.id,
    title: `${t.title} (${t.durationMinutes} mins • €${t.priceEuro})`,
    content: (
      <div className="space-y-3 pb-2">
        <p className="text-xs sm:text-sm text-deep-olive/80 leading-relaxed">
          {t.shortDescription}
        </p>
        <div>
          <Link
            href="/contact"
            className="inline-flex items-center text-xs uppercase tracking-wider text-terracotta hover:underline font-sans font-medium"
          >
            Inquire or book this treatment →
          </Link>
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
            Thalassotherapy & Rest
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-deep-olive max-w-3xl mx-auto">
            The Spa at Kyma Bay
          </h1>
          <p className="text-sm sm:text-base text-deep-olive/80 font-sans max-w-xl mx-auto leading-relaxed">
            Restorative sea-water rituals, organic botanicals, and open-air treatment cabanas guided by the therapeutic rhythms of the Aegean.
          </p>
          <div className="pt-6 max-w-5xl mx-auto">
            <ImagePlaceholder
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85"
              caption="Open-air thalassotherapy pool overlooking the quiet sea headland at early morning"
              aspectRatio="21/9"
            />
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
            Our Philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-deep-olive">
            Healing by the Sea
          </h2>
          <p className="text-sm text-deep-olive/80 font-sans leading-relaxed">
            In ancient Greek tradition, <em className="font-serif">thalassotherapy</em> (healing from the sea) utilized mineral-rich sea water, sea silt, and coastal herbs to quiet the nervous system and restore physical vitality. Our spa honors this ancient heritage using pure seawater filtered directly from our cove.
          </p>
        </section>

        {/* FACILITIES GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-sand-grey pb-4">
            <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
              Senses & Spaces
            </span>
            <h2 className="font-serif text-3xl text-deep-olive mt-1">
              Sanctuary Facilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WELLNESS_FACILITIES.map((facility, idx) => (
              <div key={idx} className="bg-sand-light/50 border border-sand-grey p-6 space-y-3">
                {idx === 0 && <Waves className="w-6 h-6 text-terracotta" />}
                {idx === 1 && <Droplet className="w-6 h-6 text-terracotta" />}
                {idx === 2 && <Sparkles className="w-6 h-6 text-terracotta" />}
                {idx === 3 && <Waves className="w-6 h-6 text-terracotta" />}
                <h3 className="font-serif text-xl text-deep-olive">{facility.name}</h3>
                <p className="text-xs font-sans text-deep-olive/75 leading-relaxed">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* TREATMENT MENU ACCORDION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-sans uppercase tracking-[0.25em] text-terracotta font-medium">
              Treatment Menu
            </span>
            <h2 className="font-serif text-3xl text-deep-olive">
              Signature Spa Rituals
            </h2>
          </div>

          <Accordion items={treatmentAccordionItems} defaultOpenId="thalasso-signature-body-wrap" />

          <div className="text-center pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-8 py-3.5 transition-colors font-sans min-h-[44px]"
            >
              Inquire about spa appointments
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
