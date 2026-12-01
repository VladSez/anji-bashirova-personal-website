import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Analytics } from "@vercel/analytics/next";

import { SITE_NAME, SITE_URL } from "@/lib/site";

import "./globals.css";

// Inter is self-hosted and preloaded by next/font. "block" hides text for the
// split second it takes to arrive instead of flashing the fallback font first.
const inter = Inter({ subsets: ["latin"], display: "block", preload: true });

export const metadata: Metadata = {
  title:
    "Anzhelika Bashirova Portfolio | Illustrations, Graphic Design, Art and more",
  description:
    "Anzhelika Bashirova creative portfolio website with illustrations, graphic design, art and more",
  keywords: [
    "portfolio",
    "creative",
    "design",
    "illustration",
    "art",
    "graphic design",
    "digital art",
    "artwork",
    "UI/UX",
    "Anzhelika Bashirova",
    "Anzhelika Bashirova portfolio",
    "Anzhelika Bashirova creative",
    "Anzhelika Bashirova design",
    "Anzhelika Bashirova illustrator",
    "Anzhelika Bashirova graphic design",
    "Anzhelika Bashirova art",
    "Anzhelika Bashirova digital art",
    "bashirova",
    "mebashirova",
    "Bashirova",
    "mebashirova.com",
    "Anzhelika Bashirova, Illustration, Character Design, Comic, Animation",
  ],
  authors: [{ name: "Anzhelika Bashirova" }],
  creator: "Anzhelika Bashirova",
  publisher: "Anzhelika Bashirova",
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Anzhelika Bashirova | Creative Portfolio",
    description:
      "Anzhelika Bashirova creative portfolio website with illustrations, graphic design, art and more",
    siteName: "Anzhelika Bashirova",
    url: "https://mebashirova.com",
    images: [
      {
        url: "/assets/og-images/nina-og.jpg",
        width: 1200,
        height: 630,
        alt: "Anzhelika Bashirova | Creative Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anzhelika Bashirova | Creative Portfolio",
    description:
      "Anzhelika Bashirova creative portfolio website with illustrations, graphic design, art and more",
    images: [
      {
        url: "/assets/og-images/nina-og.jpg",
        width: 1200,
        height: 630,
        alt: "Anzhelika Bashirova | Creative Portfolio",
      },
    ],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/assets/anji-bio.png`,
  jobTitle: "Illustrator and Graphic Artist",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Warsaw",
    addressCountry: "PL",
  },
  sameAs: [
    "https://www.behance.net/anzhelibashiro",
    "https://dribbble.com/Bashirova",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        <main className="bg-white">{children}</main>
        <Footer />
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
