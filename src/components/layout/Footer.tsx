import React from "react";
import Link from "next/link";
import { Compass, Phone, Mail, Camera } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-deep-olive text-limewash border-t border-sand-grey/30 pt-16 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-limewash tracking-tight">
              Kyma Bay Resort & Spa
            </h3>
            <p className="text-xs text-limewash/70 font-sans leading-relaxed">
              Quiet, sun-warmed hospitality on the Náxima Coast. Forty-two suites and villas shaped by three generations of family stewardship since 1976.
            </p>
            <div className="pt-2 text-xs text-terracotta font-serif italic">
              "Barefoot luxury without formality."
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-sans uppercase tracking-widest text-limewash/50 font-semibold">
              Explore
            </h4>
            <ul className="space-y-2 text-xs font-sans tracking-wide">
              <li>
                <Link href="/rooms" className="text-limewash/80 hover:text-terracotta transition-colors">
                  Suites & Villas
                </Link>
              </li>
              <li>
                <Link href="/dining" className="text-limewash/80 hover:text-terracotta transition-colors">
                  Taverna Náxima & Wine Bar
                </Link>
              </li>
              <li>
                <Link href="/wellness" className="text-limewash/80 hover:text-terracotta transition-colors">
                  Thalassotherapy Spa
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="text-limewash/80 hover:text-terracotta transition-colors">
                  Curated Island Experiences
                </Link>
              </li>
              <li>
                <Link href="/offers" className="text-limewash/80 hover:text-terracotta transition-colors">
                  Seasonal Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Host & Location */}
          <div className="space-y-3">
            <h4 className="text-xs font-sans uppercase tracking-widest text-limewash/50 font-semibold">
              Location & Host
            </h4>
            <div className="space-y-2 text-xs text-limewash/80 font-sans leading-relaxed">
              <p className="flex items-start space-x-2">
                <Compass className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                <span>Náxima Coast, Aegean Sea, Greece</span>
              </p>
              <p>Host: Elena Kyriakou</p>
              <p className="text-limewash/60 text-[11px]">Recommended for guests aged 16+</p>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-sans uppercase tracking-widest text-limewash/50 font-semibold">
              Reservations Team
            </h4>
            <div className="space-y-2 text-xs text-limewash/80 font-sans">
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-terracotta shrink-0" />
                <span>+30 22840 91000</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-terracotta shrink-0" />
                <span>stay@kymabayresort.com</span>
              </p>
              <div className="pt-2 flex items-center space-x-4 text-limewash/70">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-terracotta transition-colors flex items-center space-x-1" aria-label="Instagram">
                  <Camera className="w-4 h-4" />
                  <span className="text-[11px]">@kymabayresort</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-sand-grey/20 flex flex-col sm:flex-row items-center justify-between text-[11px] text-limewash/50 font-sans space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} Kyma Bay Resort & Spa. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="hover:text-limewash transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-limewash transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
