import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Terms & Conditions | Kyma Bay Resort & Spa",
  description: "Resort policies, stay terms, and reservation conditions for Kyma Bay Resort & Spa.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-deep-olive font-sans">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-terracotta">Guest Agreement</span>
          <h1 className="font-serif text-3xl sm:text-4xl mt-2 mb-6">Terms & Conditions</h1>
          <p className="text-xs text-deep-olive/60">Updated: October 2024</p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-deep-olive/80 border-t border-sand-grey pt-6">
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-deep-olive">1. Reservation Inquiries</h2>
            <p>
              Submitting an availability form on this website constitutes a formal stay request. Your stay is confirmed only after receiving a written reservation confirmation and deposit receipt directly from the Kyma Bay reservations office.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-deep-olive">2. Adult-Preferred Environment</h2>
            <p>
              Kyma Bay Resort & Spa offers a peaceful sanctuary atmosphere recommended primarily for guests aged 16 and older. Select multi-bedroom villas (such as the Náxima Coast Residence) accommodate families with younger children upon advance request.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-deep-olive">3. Check-In & Check-Out</h2>
            <p>
              Check-in begins at 15:00. Check-out is strictly by 11:00 to allow our housekeeping team to prepare suites. Late check-out may be requested with our front desk team subject to availability.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-deep-olive">4. Cancellation Policy</h2>
            <p>
              Cancellations received up to 21 days prior to arrival receive a full deposit refund. Cancellations within 21 days may incur fee deductions according to your seasonal rate tier.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
