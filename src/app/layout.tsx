import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3, Noto_Sans_Devanagari } from "next/font/google";
import { clinic } from "@/lib/clinic";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source",
  display: "swap",
});

const notoDeva = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-deva",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title:
    "Medicare Diagnostic Centre | 2D Echo, Sonography & X-Ray in Girgaon, Mumbai",
  description:
    "Medicare Diagnostic Centre in Khetwadi, Girgaon, Mumbai. 2D Echo, Colour Doppler, Ultrasonography, Digital X-Ray, Sonomammography and ECG. Fast same-visit reports, rated 4.9 from 446 reviews. Mon to Sat, by appointment.",
  keywords: [
    "2D Echo Girgaon",
    "Colour Doppler Mumbai",
    "diagnostic centre Khetwadi",
    "ultrasonography Girgaon",
    "digital X-ray Mumbai",
    "sonomammography Girgaon",
    "ECG Khetwadi Mumbai",
  ],
  openGraph: {
    title: "Medicare Diagnostic Centre | 2D Echo & Imaging, Girgaon, Mumbai",
    description:
      "Mumbai's neighbourhood heart and imaging centre. 2D Echo, Colour Doppler, Sonography and Digital X-Ray. Rated 4.9 from 446 reviews.",
    url: clinic.url,
    siteName: clinic.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/storefront.jpg", width: 519, height: 287, alt: clinic.name }],
  },
  alternates: { canonical: clinic.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DiagnosticLab",
  name: clinic.name,
  url: clinic.url,
  telephone: clinic.phone,
  image: `${clinic.url}/images/storefront.jpg`,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinic.address.line1}, ${clinic.address.line2}`,
    addressLocality: "Girgaon, Mumbai",
    addressRegion: clinic.address.state,
    postalCode: clinic.address.zip,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.lat,
    longitude: clinic.geo.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:30",
      closes: "20:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.rating,
    reviewCount: clinic.reviews,
    bestRating: "5",
    worstRating: "1",
  },
  availableService: [
    "2D Echocardiography",
    "Colour Doppler",
    "Ultrasonography",
    "Digital X-Ray",
    "Sonomammography",
    "ECG",
  ].map((s) => ({ "@type": "MedicalTest", name: s })),
  paymentAccepted: "Debit cards, Credit cards, NFC mobile payments",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${sourceSans.variable} ${notoDeva.variable} font-body antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
