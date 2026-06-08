import type { Metadata } from "next";
import { Geist, Instrument_Serif, Caveat } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "./lib/site";
import JsonLd from "./components/JsonLd";
import { organizationSchema, webSiteSchema } from "./lib/schema";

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} – Free Google Meet Attendance Tracker (Chrome Extension)`,
    template: `%s · ${SITE_NAME}`,
  },
  description:
    "Trackr is a free Chrome extension that automatically tracks Google Meet attendance — joins, leaves, late arrivals — then exports to CSV, Google Sheets, or PDF.",
  applicationName: SITE_NAME,
  keywords: [
    "google meet attendance tracker",
    "google meet attendance",
    "track attendance in google meet",
    "attendance chrome extension",
    "meeting attendance tracker",
  ],
  authors: [{ name: SITE_NAME }],
  alternates: {
    canonical: "/",
  },
  // Search Console / Bing Webmaster verification. Drop the tokens into env vars
  // (NEXT_PUBLIC_GSC_VERIFICATION / NEXT_PUBLIC_BING_VERIFICATION) — no code
  // change needed. Omitted from the output entirely when unset.
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : {},
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} – Free Google Meet Attendance Tracker`,
    description:
      "Stop taking attendance by hand. Trackr quietly notes who showed up to your Google Meet and exports it in one click. Free, local-only, no sign-up.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} – Free Google Meet Attendance Tracker`,
    description:
      "A free Chrome extension that tracks who attended your Google Meet and exports to CSV, Sheets, or PDF. Local-only, no sign-up.",
  },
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
      <body>
        <JsonLd schemas={[organizationSchema(), webSiteSchema()]} />
        {children}
      </body>
    </html>
  );
}
