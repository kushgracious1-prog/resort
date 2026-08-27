"use client";
import React, { useState, useTransition, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ROOMS, Room } from "@/data/rooms";
import { sendStayRequest } from "@/app/actions/booking";
import { Calendar as CalendarIcon, Users, CheckCircle, Info, Shield, ArrowRight, ArrowLeft } from "lucide-react";

function BookingContent() {
  const searchParams = useSearchParams();
  const preselectedRoomSlug = searchParams.get("room") || "";

  // Step state: 1: Search, 2: Results, 3: Guest details, 4: Confirmation
  const [step, setStep] = useState<number>(1);

  // Search Form State
  const [checkIn, setCheckIn] = useState<string>("2025-06-10");
  const [checkOut, setCheckOut] = useState<string>("2025-06-15");
  const [guests, setGuests] = useState<number>(2);

  // Selected Room
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(() => {
    return ROOMS.find((r) => r.slug === preselectedRoomSlug) || null;
  });

  // Guest Details Form State
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isPending, startTransition] = useTransition();

  // Client-side availability filtering function
  const isRoomAvailable = (room: Room) => {
    if (!room.blockedDateRanges || room.blockedDateRanges.length === 0) return true;
    for (const range of room.blockedDateRanges) {
      if (checkIn <= range.end && checkOut >= range.start) {
        return false;
      }
    }
    return true;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (new Date(checkOut) <= new Date(checkIn)) {
      alert("Check-out date must be after check-in date.");
      return;
    }
    setStep(2);
  };

  const handleSelectRoom = (room: Room) => {
    setSelectedRoom(room);
    setStep(3);
  };

  const handleGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!guestName.trim() || guestName.trim().length < 2) {
      newErrors.name = "Please enter your full name.";
    }
    if (!guestEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!guestPhone.trim() || guestPhone.trim().length < 5) {
      newErrors.phone = "Please enter a valid telephone number.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    startTransition(async () => {
      const formData = new FormData();
      formData.append("name", guestName);
      formData.append("email", guestEmail);
      formData.append("phone", guestPhone);
      formData.append("roomName", selectedRoom?.name || "Suite");
      formData.append("checkIn", checkIn);
      formData.append("checkOut", checkOut);
      formData.append("guests", guests.toString());
      formData.append("specialRequests", specialRequests);

      await sendStayRequest(null, formData);
      setStep(4);
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* STEPPER PROGRESS HEADER */}
      <div className="border-b border-sand-grey pb-6">
        <div className="flex items-center justify-between text-xs font-sans uppercase tracking-widest text-deep-olive/60">
          <span className={step >= 1 ? "text-terracotta font-semibold" : ""}>1. Dates & Guests</span>
          <span>→</span>
          <span className={step >= 2 ? "text-terracotta font-semibold" : ""}>2. Select Accommodation</span>
          <span>→</span>
          <span className={step >= 3 ? "text-terracotta font-semibold" : ""}>3. Guest Details</span>
          <span>→</span>
          <span className={step === 4 ? "text-terracotta font-semibold" : ""}>4. Confirmation</span>
        </div>
      </div>

      {/* STEP 1: SEARCH DATES & GUESTS */}
      {step === 1 && (
        <div className="bg-sand-light/50 border border-sand-grey p-6 sm:p-10 space-y-6">
          <div className="space-y-2 border-b border-sand-grey pb-4">
            <span className="text-xs uppercase tracking-widest text-terracotta font-medium">Step 1</span>
            <h1 className="font-serif text-3xl sm:text-4xl text-deep-olive">Search Stay Dates</h1>
            <p className="text-xs text-deep-olive/70 font-sans">
              Select your intended check-in and check-out dates along with total guest count.
            </p>
          </div>

          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                  Check-in Date
                </label>
                <div className="relative flex items-center">
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                  Check-out Date
                </label>
                <div className="relative flex items-center">
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                  Guests Count
                </label>
                <div className="flex items-center space-x-3 bg-white border border-sand-grey px-4 py-2 min-h-[44px]">
                  <Users className="w-4 h-4 text-terracotta shrink-0" />
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="px-2 py-1 bg-sand-light text-deep-olive font-bold text-xs cursor-pointer min-h-[30px] min-w-[30px]"
                  >
                    -
                  </button>
                  <span className="text-sm font-sans font-medium text-deep-olive px-2">
                    {guests} {guests === 1 ? "Guest" : "Guests"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(8, g + 1))}
                    className="px-2 py-1 bg-sand-light text-deep-olive font-bold text-xs cursor-pointer min-h-[30px] min-w-[30px]"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-8 py-3.5 transition-colors font-sans min-h-[44px] cursor-pointer"
              >
                Find Available Suites →
              </button>
            </div>
          </form>
        </div>
      )}

      {/* STEP 2: RESULTS */}
      {step === 2 && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-sand-grey pb-4 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-terracotta font-medium">Step 2</span>
              <h2 className="font-serif text-3xl text-deep-olive">Select Your Accommodation</h2>
              <p className="text-xs text-deep-olive/70 font-sans mt-1">
                Showing options for {guests} {guests === 1 ? "guest" : "guests"} from {checkIn} to {checkOut}.
              </p>
            </div>
            <button
              onClick={() => setStep(1)}
              className="inline-flex items-center space-x-1 text-xs uppercase tracking-wider text-deep-olive/70 hover:text-deep-olive font-sans"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Change search dates</span>
            </button>
          </div>

          {/* INDICATIVE RATE DISCLOSURE BANNER */}
          <div className="bg-white border border-sand-grey p-4 flex items-start space-x-3 text-xs text-deep-olive/80 font-sans">
            <Info className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
            <p>
              <strong>Please Note:</strong> Rates listed below are indicative range estimates. Final room selection and total stay costs are formally reviewed and confirmed by our family reservations team based on season and specific length of stay.
            </p>
          </div>

          {/* ROOMS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ROOMS.filter((room) => room.capacity.maxGuests >= guests).map((room) => {
              const available = isRoomAvailable(room);
              return (
                <div
                  key={room.id}
                  className={`bg-limewash border border-sand-grey p-6 flex flex-col justify-between space-y-4 ${
                    !available ? "opacity-75 bg-sand-light/30" : ""
                  }`}
                >
                  <div className="space-y-3">
                    <ImagePlaceholder caption={room.heroImageCaption} aspectRatio="16/9" />
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-sans uppercase tracking-wider text-terracotta">
                        {room.viewType} • {room.sizeSqMeters} m²
                      </span>
                      {available ? (
                        <span className="text-[10px] uppercase font-sans tracking-wider bg-green-100 text-green-800 px-2 py-0.5">
                          Available
                        </span>
                      ) : (
                        <span className="text-[10px] uppercase font-sans tracking-wider bg-amber-100 text-amber-800 px-2 py-0.5">
                          Blocked for dates
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-2xl text-deep-olive">{room.name}</h3>
                    <p className="text-xs text-deep-olive/75 font-sans leading-relaxed">
                      {room.subtitle}
                    </p>
                    <div className="text-xs text-deep-olive/70 font-sans">
                      Max Capacity: Up to {room.capacity.maxGuests} guests ({room.bedConfiguration})
                    </div>
                  </div>

                  <div className="pt-4 border-t border-sand-grey/40 flex items-center justify-between">
                    <div>
                      <span className="text-xs uppercase text-deep-olive/60 block">Indicative Rate</span>
                      <span className="font-serif text-lg text-deep-olive">
                        €{room.indicativeRateEuro.low} – €{room.indicativeRateEuro.high}
                      </span>
                      <span className="text-[10px] text-deep-olive/60 block">/ night</span>
                    </div>

                    {available ? (
                      <button
                        onClick={() => handleSelectRoom(room)}
                        className="bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-6 py-2.5 transition-colors font-sans min-h-[44px] cursor-pointer"
                      >
                        Select Room
                      </button>
                    ) : (
                      <button
                        disabled
                        className="bg-sand-grey/50 text-deep-olive/50 text-xs uppercase tracking-widest px-6 py-2.5 font-sans min-h-[44px] cursor-not-allowed"
                      >
                        Fully Booked
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 3: GUEST DETAILS FORM */}
      {step === 3 && selectedRoom && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-sand-light/50 border border-sand-grey p-6 sm:p-10 space-y-6">
            <div className="space-y-2 border-b border-sand-grey pb-4">
              <span className="text-xs uppercase tracking-widest text-terracotta font-medium">Step 3</span>
              <h2 className="font-serif text-3xl text-deep-olive">Guest Information</h2>
              <p className="text-xs text-deep-olive/70 font-sans">
                Please provide your contact details so our reservations team can follow up with your stay confirmation.
              </p>
            </div>

            <form onSubmit={handleGuestSubmit} className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="guest-name" className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                  Full Name *
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                  placeholder="Elena Kyriakou"
                />
                {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="guest-email" className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                    Email Address *
                  </label>
                  <input
                    id="guest-email"
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                    placeholder="elena@example.com"
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                <div className="space-y-1">
                  <label htmlFor="guest-phone" className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                    Phone Number *
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                    placeholder="+30 690 000 0000"
                  />
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="special-requests" className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                  Special Requests / Notes
                </label>
                <textarea
                  id="special-requests"
                  rows={4}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[100px]"
                  placeholder="Dietary preferences, arrival transfer requests, or celebration notes..."
                />
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs uppercase tracking-wider text-deep-olive/70 hover:text-deep-olive"
                >
                  ← Back to results
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-8 py-3.5 transition-colors font-sans min-h-[44px] cursor-pointer disabled:opacity-50"
                >
                  {isPending ? "Submitting Request..." : "Submit Stay Request"}
                </button>
              </div>
            </form>
          </div>

          {/* RECAP CARD */}
          <div className="lg:col-span-5 bg-limewash border border-sand-grey p-6 space-y-6">
            <h3 className="font-serif text-2xl text-deep-olive border-b border-sand-grey pb-3">
              Stay Summary
            </h3>

            <div className="space-y-4">
              <ImagePlaceholder caption={selectedRoom.heroImageCaption} aspectRatio="16/9" />
              <div>
                <span className="text-[11px] font-sans uppercase tracking-wider text-terracotta">
                  {selectedRoom.viewType}
                </span>
                <h4 className="font-serif text-xl text-deep-olive">{selectedRoom.name}</h4>
              </div>

              <div className="space-y-2 text-xs font-sans text-deep-olive/80 border-t border-sand-grey/60 pt-3">
                <div className="flex justify-between">
                  <span>Check-in:</span>
                  <strong>{checkIn}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Check-out:</span>
                  <strong>{checkOut}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Total Guests:</span>
                  <strong>{guests} {guests === 1 ? "Guest" : "Guests"}</strong>
                </div>
                <div className="flex justify-between border-t border-sand-grey/40 pt-2 text-deep-olive">
                  <span>Indicative Rate Tier:</span>
                  <strong>€{selectedRoom.indicativeRateEuro.low} – €{selectedRoom.indicativeRateEuro.high} / night</strong>
                </div>
              </div>

              <div className="bg-sand-light/60 p-3 text-[11px] font-sans text-deep-olive/70 leading-relaxed">
                * No payment is processed at this stage. Our team will verify dates and contact you with deposit and confirmation details.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: CONFIRMATION SCREEN */}
      {step === 4 && (
        <div className="bg-white border border-sand-grey p-8 sm:p-12 text-center space-y-6 max-w-2xl mx-auto shadow-xs">
          <CheckCircle className="w-12 h-12 text-terracotta mx-auto" />
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-medium">
              Request Received
            </span>
            <h1 className="font-serif text-4xl text-deep-olive">
              Your Stay Request Has Been Received
            </h1>
          </div>

          <p className="text-sm font-sans text-deep-olive/80 leading-relaxed">
            Thank you, <strong className="text-deep-olive">{guestName}</strong>. Our reservations team at Kyma Bay Resort & Spa has received your inquiry for the{" "}
            <strong className="text-deep-olive">{selectedRoom?.name}</strong> for the dates <strong className="text-deep-olive">{checkIn}</strong> to <strong className="text-deep-olive">{checkOut}</strong>.
          </p>

          <div className="bg-sand-light/50 border border-sand-grey p-4 text-xs font-sans text-deep-olive/75 space-y-2 text-left">
            <div className="flex items-start space-x-2">
              <Shield className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
              <div>
                <strong>Next Steps:</strong>
                <p>
                  Our team will review inventory availability and respond to your email (<strong>{guestEmail}</strong>) within 24 hours to confirm rates, deposit details, and answer any special requests.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="bg-deep-olive text-limewash hover:bg-deep-olive/90 text-xs uppercase tracking-widest px-8 py-3.5 transition-colors font-sans w-full sm:w-auto min-h-[44px] flex items-center justify-center"
            >
              Return to Homepage
            </Link>
            <Link
              href="/rooms"
              className="text-xs uppercase tracking-wider text-terracotta hover:underline font-sans py-3"
            >
              Explore other accommodations
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookPage() {
  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />
      <main className="flex-1 pb-24">
        <Suspense fallback={<div className="p-12 text-center text-xs text-deep-olive/60 font-sans">Loading booking simulator...</div>}>
          <BookingContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
