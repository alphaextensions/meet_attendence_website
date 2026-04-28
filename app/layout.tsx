import type { Metadata } from "next";
import { Geist, Instrument_Serif, Caveat } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Trackr — finally, attendance takes itself",
  description:
    "A small browser add-on that quietly notes who showed up to your Google Meet — joins, leaves, late arrivals, drift. Built for teachers, coaches, therapists, and anyone who keeps a roster.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${instrumentSerif.variable} ${caveat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
