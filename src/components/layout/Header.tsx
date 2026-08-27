"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Compass } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/rooms", label: "Suites & Villas" },
  { href: "/dining", label: "Dining" },
  { href: "/wellness", label: "Spa & Wellness" },
  { href: "/experiences", label: "Experiences" },
  { href: "/offers", label: "Offers" },
  { href: "/gallery", label: "Gallery" },
  { href: "/location", label: "Location" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-limewash/95 backdrop-blur-md border-b border-sand-grey/70 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col group">
          <span className="font-serif text-2xl tracking-tight text-deep-olive group-hover:text-terracotta transition-colors">
            Kyma Bay
          </span>
          <span className="text-[10px] tracking-[0.25em] uppercase text-deep-olive/60 font-sans -mt-1">
            Resort & Spa • Náxima
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center space-x-6">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-xs font-sans tracking-widest uppercase py-2 transition-colors relative min-h-[44px] flex items-center",
                  isActive
                    ? "text-terracotta font-medium"
                    : "text-deep-olive/80 hover:text-terracotta"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA / Contact & Mobile Toggle */}
        <div className="flex items-center space-x-4">
          <Link
            href="/contact"
            className="hidden sm:flex items-center space-x-1 text-xs uppercase tracking-wider text-deep-olive/70 hover:text-deep-olive mr-2"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+30 22840 91000</span>
          </Link>

          <Link
            href="/book"
            className="hidden sm:inline-flex items-center justify-center bg-terracotta text-white hover:bg-terracotta-hover text-xs uppercase tracking-widest px-5 py-2.5 transition-colors min-h-[44px]"
          >
            Check Availability
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden p-2 text-deep-olive hover:text-terracotta focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="xl:hidden border-b border-sand-grey bg-limewash px-6 py-8 space-y-6 animate-in slide-in-from-top-2">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-sm font-sans tracking-widest uppercase py-2 transition-colors",
                    isActive ? "text-terracotta font-medium" : "text-deep-olive/80 hover:text-terracotta"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-4 border-t border-sand-grey space-y-3">
            <Link
              href="/book"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center bg-terracotta text-white text-xs uppercase tracking-widest py-3 font-medium min-h-[44px]"
            >
              Check Availability
            </Link>
            <div className="flex items-center justify-center text-xs text-deep-olive/70 space-x-2 pt-2">
              <Compass className="w-4 h-4 text-terracotta" />
              <span>Náxima Coast, Aegean Sea, Greece</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
