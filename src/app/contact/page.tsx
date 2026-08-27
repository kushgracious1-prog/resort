"use client";
import React, { useActionState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Accordion } from "@/components/ui/Accordion";
import { sendContactInquiry } from "@/app/actions/contact";
import { Phone, Mail, Clock, MapPin, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [state, formAction, isPending] = useActionState(sendContactInquiry, null);

  const faqItems = [
    {
      id: "faq-1",
      title: "What is the recommended guest age for Kyma Bay?",
      content: "Kyma Bay is an adult-preferred sanctuary recommended for guests aged 16 and older to maintain a tranquil, unhurried atmosphere. Families with younger children are warmly welcomed in our multi-bedroom residences by advance arrangement.",
    },
    {
      id: "faq-[2]",
      title: "How do I reach the resort from the airport or ferry port?",
      content: "We offer private chauffeur transfer directly from Náxima Airport (25 mins) or Náxima Main Harbor Pier (30 mins). Simply share your travel schedule with our team at least 48 hours prior to arrival.",
    },
    {
      id: "faq-3",
      title: "Are dietary preferences accommodated at Taverna Náxima?",
      content: "Yes. Chef Vangelis prepares daily vegetarian, vegan, gluten-free, and pescatarian options using wild coastal herbs and garden produce. Please share any allergies upon booking.",
    },
    {
      id: "faq-4",
      title: "What is your deposit and cancellation policy?",
      content: "Reservations require a 30% deposit to confirm. Cancellations up to 21 days prior to arrival receive a full deposit refund. Full details are included in your written stay confirmation.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />

      <main className="flex-1 space-y-16 md:space-y-24 pb-24">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 text-center space-y-4">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-terracotta font-medium">
            We Are Here
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-deep-olive max-w-3xl mx-auto">
            Contact & Guest Inquiries
          </h1>
          <p className="text-sm sm:text-base text-deep-olive/80 font-sans max-w-xl mx-auto leading-relaxed">
            Whether inquiring about stay dates, private dining events, or airport transfers, our family team looks forward to assisting you.
          </p>
        </section>

        {/* FORM + INFO GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Form */}
            <div className="lg:col-span-7 bg-sand-light/50 border border-sand-grey p-6 sm:p-10 space-y-6">
              <div className="space-y-2 border-b border-sand-grey pb-4">
                <span className="text-xs uppercase tracking-widest text-terracotta font-medium">
                  Direct Message
                </span>
                <h2 className="font-serif text-3xl text-deep-olive">Send an Inquiry</h2>
              </div>

              {state?.success ? (
                <div className="bg-white border border-terracotta/40 p-6 space-y-3 text-center">
                  <CheckCircle className="w-8 h-8 text-terracotta mx-auto" />
                  <h3 className="font-serif text-2xl text-deep-olive">Message Received</h3>
                  <p className="text-xs font-sans text-deep-olive/80 leading-relaxed max-w-md mx-auto">
                    {state.message}
                  </p>
                </div>
              ) : (
                <form action={formAction} className="space-y-4">
                  {state?.message && !state?.success && (
                    <div className="bg-red-50 border border-red-200 p-4 text-xs text-red-700 flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{state.message}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                        placeholder="Elena Kyriakou"
                      />
                      {state?.errors?.name && (
                        <p className="text-xs text-red-600 mt-1">{state.errors.name}</p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="contact-email" className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                        placeholder="elena@example.com"
                      />
                      {state?.errors?.email && (
                        <p className="text-xs text-red-600 mt-1">{state.errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="contact-phone" className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                        placeholder="+30 690 000 0000"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="contact-subject" className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-subject"
                        name="subject"
                        className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[44px]"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Dining Reservation">Taverna Náxima Reservation</option>
                        <option value="Spa Appointment">Thalassotherapy Spa Appointment</option>
                        <option value="Private Event">Private Wedding / Event</option>
                        <option value="Airport Transfer">Airport / Port Transfer</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="block text-xs font-medium uppercase tracking-wider text-deep-olive/80">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      className="w-full bg-white border border-sand-grey px-4 py-3 text-sm text-deep-olive focus:outline-none focus:border-terracotta min-h-[120px]"
                      placeholder="Please share your preferred dates or questions..."
                    />
                    {state?.errors?.message && (
                      <p className="text-xs text-red-600 mt-1">{state.errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest py-4 transition-colors font-sans min-h-[44px] cursor-pointer disabled:opacity-50"
                    >
                      {isPending ? "Sending Inquiry..." : "Submit Inquiry"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-limewash border border-sand-grey p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl text-deep-olive border-b border-sand-grey pb-3">
                  Direct Contact Information
                </h3>

                <div className="space-y-4 text-xs sm:text-sm font-sans text-deep-olive/80 leading-relaxed">
                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-deep-olive block">Telephone:</strong>
                      <span>+30 22840 91000</span>
                      <p className="text-[11px] text-deep-olive/60">Front Desk Hours: 07:30 – 23:00 EEST</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-deep-olive block">Reservations Email:</strong>
                      <span>stay@kymabayresort.com</span>
                      <p className="text-[11px] text-deep-olive/60">Response timeframe: within 24 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-deep-olive block">Location:</strong>
                      <span>Náxima Coastal Road, Aegean Sea, Greece</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-deep-olive block">Front Desk & Concierge:</strong>
                      <span>Daily 07:30 – 23:00</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-sand-light/60 border border-sand-grey p-6 space-y-3">
                <h4 className="font-serif text-xl text-deep-olive">Social & Inspiration</h4>
                <p className="text-xs font-sans text-deep-olive/70 leading-relaxed">
                  Follow daily morning sea vistas and culinary harvest updates on our visual journal @kymabayresort.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-sans uppercase tracking-[0.25em] text-terracotta font-medium">
              Common Questions
            </span>
            <h2 className="font-serif text-3xl text-deep-olive">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion items={faqItems} defaultOpenId="faq-1" />
        </section>
      </main>

      <Footer />
    </div>
  );
}
