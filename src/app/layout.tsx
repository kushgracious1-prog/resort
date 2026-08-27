import type { Metadata } from "next";
import { Newsreader, Karla } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kyma Bay Resort & Spa | Náxima Coast, Aegean Greece",
  description: "Boutique 42-suite resort on the Náxima Coast. Sun-warmed Aegean hospitality shaped by three generations of family stewardship.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${karla.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-limewash text-deep-olive selection:bg-terracotta selection:text-white">
        {children}
      </body>
    </html>
  );
}
