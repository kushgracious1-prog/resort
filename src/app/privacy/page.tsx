import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Privacy Policy | Kyma Bay Resort & Spa",
  description: "Privacy policy and data handling guidelines for Kyma Bay Resort & Spa guests and website visitors.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-deep-olive font-sans">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-terracotta">Legal & Transparency</span>
          <h1 className="font-serif text-3xl sm:text-4xl mt-2 mb-6">Privacy Policy</h1>
          <p className="text-xs text-deep-olive/60">Effective Date: October 2024</p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-deep-olive/80 border-t border-sand-grey pt-6">
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-deep-olive">1. Information We Collect</h2>
            <p>
              When you submit a booking inquiry or contact form at Kyma Bay Resort & Spa, we collect your name, email address, phone number, stay preferences, and special requests. We collect only what is strictly necessary to process your stay request or respond to your inquiries.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-deep-olive">2. How We Use Your Data</h2>
            <p>
              Your contact details are used exclusively by our reservations team to confirm room availability, tailor your arrival details, and answer your questions. We do not sell, rent, or trade your personal data with third-party advertisers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-deep-olive">3. Static Site & Payment Processing</h2>
            <p>
              This website serves as an informational showcase and reservation inquiry portal. We do not collect credit card details or process real-time payments directly on this website. All financial transactions are finalized through verified bank transfer or upon arrival at our front desk.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-deep-olive">4. Contact Us</h2>
            <p>
              If you have questions regarding your data or wish to request data deletion, please email our reservations team at <strong className="text-deep-olive">privacy@kymabayresort.com</strong> or call +30 22840 91000.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
