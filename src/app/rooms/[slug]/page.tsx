import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ROOMS } from "@/data/rooms";
import { Users, Maximize, Bed, Check, ArrowRight } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ROOMS.map((room) => ({
    slug: room.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const room = ROOMS.find((r) => r.slug === slug);
  if (!room) return { title: "Room Not Found | Kyma Bay" };

  return {
    title: `${room.name} | Kyma Bay Resort & Spa`,
    description: room.subtitle,
  };
}

export default async function RoomDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const room = ROOMS.find((r) => r.slug === slug);

  if (!room) {
    notFound();
  }

  const relatedRooms = ROOMS.filter((r) => r.slug !== slug).slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />

      <main className="flex-1 space-y-12 md:space-y-16 pb-24">
        {/* ROOM HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-16 space-y-6">
          <div className="space-y-2">
            <Link
              href="/rooms"
              className="text-xs uppercase tracking-widest text-terracotta hover:underline font-sans"
            >
              ← Back to all suites & villas
            </Link>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-sans uppercase tracking-[0.25em] text-deep-olive/70 block">
                  {room.category.toUpperCase()} • {room.viewType}
                </span>
                <h1 className="font-serif text-3xl sm:text-5xl text-deep-olive">
                  {room.name}
                </h1>
              </div>
              <div className="text-left md:text-right font-sans">
                <span className="text-xs uppercase tracking-wider text-deep-olive/70 block">
                  Indicative Rate Range
                </span>
                <span className="font-serif text-2xl text-deep-olive">
                  €{room.indicativeRateEuro.low} – €{room.indicativeRateEuro.high}
                </span>
                <span className="text-[11px] text-deep-olive/60 block">per night (excl. local tax)</span>
              </div>
            </div>
          </div>

          {/* MAIN HERO GALLERY */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8">
              <ImagePlaceholder
                src={room.heroImageUrl}
                caption={room.heroImageCaption}
                aspectRatio="16/9"
                className="w-full h-full min-h-[350px]"
              />
            </div>
            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {room.galleryImages.slice(0, 2).map((imgUrl, idx) => (
                <ImagePlaceholder
                  key={idx}
                  src={imgUrl}
                  caption={room.galleryCaptions[idx] || room.name}
                  aspectRatio="16/9"
                />
              ))}
            </div>
          </div>
        </section>

        {/* OVERVIEW & SPECS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-8">
              {/* SPECS BAR */}
              <div className="grid grid-cols-3 gap-4 border-y border-sand-grey py-4 text-center">
                <div className="space-y-1">
                  <span className="text-[11px] font-sans uppercase tracking-wider text-deep-olive/60 block">
                    Occupancy
                  </span>
                  <div className="flex items-center justify-center space-x-1 text-sm font-sans text-deep-olive">
                    <Users className="w-4 h-4 text-terracotta" />
                    <span>Up to {room.capacity.maxGuests} guests</span>
                  </div>
                </div>

                <div className="space-y-1 border-x border-sand-grey/60">
                  <span className="text-[11px] font-sans uppercase tracking-wider text-deep-olive/60 block">
                    Indoor Space
                  </span>
                  <div className="flex items-center justify-center space-x-1 text-sm font-sans text-deep-olive">
                    <Maximize className="w-4 h-4 text-terracotta" />
                    <span>{room.sizeSqMeters} m²</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-sans uppercase tracking-wider text-deep-olive/60 block">
                    Bed Layout
                  </span>
                  <div className="flex items-center justify-center space-x-1 text-sm font-sans text-deep-olive">
                    <Bed className="w-4 h-4 text-terracotta" />
                    <span>{room.bedConfiguration}</span>
                  </div>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-deep-olive">
                  About this Sanctuary
                </h2>
                <p className="text-sm sm:text-base text-deep-olive/80 font-sans leading-relaxed">
                  {room.description}
                </p>
              </div>

              {/* FEATURES & AMENITIES */}
              <div className="space-y-4 pt-4 border-t border-sand-grey">
                <h2 className="font-serif text-2xl text-deep-olive">
                  Suite Inclusions & Amenities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-sans text-deep-olive/80">
                  {room.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Booking Card */}
            <div className="lg:col-span-4 sticky top-28 bg-sand-light/60 border border-sand-grey p-6 space-y-6">
              <div className="space-y-2 border-b border-sand-grey pb-4">
                <span className="text-xs uppercase tracking-widest text-terracotta font-medium">
                  Stay Request
                </span>
                <h3 className="font-serif text-2xl text-deep-olive">
                  Check Availability
                </h3>
                <p className="text-xs text-deep-olive/70 font-sans">
                  Rates are indicative and confirmed by our reservations team based on season and duration.
                </p>
              </div>

              <div className="space-y-3">
                <Link
                  href={`/book?room=${room.slug}`}
                  className="w-full flex items-center justify-center bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest py-3.5 px-4 transition-colors font-sans min-h-[44px]"
                >
                  Check dates for this room
                </Link>
                <div className="text-center">
                  <Link
                    href="/contact"
                    className="text-xs uppercase tracking-wider text-deep-olive/70 hover:text-deep-olive underline font-sans"
                  >
                    Ask our team a question
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RELATED ROOMS */}
        {relatedRooms.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-12 border-t border-sand-grey">
            <h2 className="font-serif text-2xl text-deep-olive">
              Other Accommodations You May Enjoy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedRooms.map((r) => (
                <div key={r.id} className="border border-sand-grey bg-limewash p-6 flex flex-col justify-between">
                  <div className="space-y-3">
                    <ImagePlaceholder src={r.heroImageUrl} caption={r.heroImageCaption} aspectRatio="16/9" />
                    <span className="text-[11px] uppercase tracking-wider text-terracotta font-sans">
                      {r.viewType} • {r.sizeSqMeters} m²
                    </span>
                    <h3 className="font-serif text-xl text-deep-olive">{r.name}</h3>
                    <p className="text-xs font-sans text-deep-olive/70">{r.subtitle}</p>
                  </div>
                  <div className="pt-4 border-t border-sand-grey/40 mt-4 flex items-center justify-between">
                    <span className="text-xs font-sans text-deep-olive">From €{r.indicativeRateEuro.low} / night</span>
                    <Link
                      href={`/rooms/${r.slug}`}
                      className="text-xs uppercase tracking-wider text-terracotta hover:underline font-sans flex items-center space-x-1"
                    >
                      <span>View suite</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
