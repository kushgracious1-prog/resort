"use client";
import React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // Log non-sensitive error metadata in development context if needed
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col bg-limewash">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24">
        <span className="text-xs font-sans uppercase tracking-[0.25em] text-terracotta mb-3">
          Temporary Interruption
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-deep-olive mb-4">
          Something went wrong
        </h1>
        <p className="max-w-md text-sm text-deep-olive/70 font-sans mb-8 leading-relaxed">
          We encountered an unexpected issue while preparing your view. Please try reloading the page or returning home.
        </p>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => reset()}
            className="bg-deep-olive text-limewash hover:bg-deep-olive/90 text-xs uppercase tracking-widest px-6 py-3 transition-colors cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-6 py-3 transition-colors"
          >
            Return Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
