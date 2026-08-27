import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24">
        <span className="text-xs font-sans uppercase tracking-[0.25em] text-terracotta mb-3">
          404 — Page Not Found
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-deep-olive mb-4">
          Lost Along the Coast
        </h1>
        <p className="max-w-md text-sm text-deep-olive/70 font-sans mb-8 leading-relaxed">
          The requested page could not be located on our coast. Return to our sanctuary homepage or contact our team for assistance.
        </p>
        <Link
          href="/"
          className="bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-8 py-3.5 transition-colors"
        >
          Return to Kyma Bay
        </Link>
      </main>
      <Footer />
    </div>
  );
}
