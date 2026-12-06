import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingEnquiryPill from "@/components/ui/FloatingEnquiryPill";
import { schoolConfig } from "@/config/school";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://castleviewacademy.in"),
  title: {
    default: "Castle View Academy, Gargoti | Est. 1992 | KG to Class 12",
    template: "%s | Castle View Academy, Gargoti",
  },
  description:
    "Castle View Academy in Hanbarwadi, Gargoti, Maharashtra (Est. 1992). Offering Kindergarten to Class 10 and Classes 11–12 across CBSE, SSC, and HSC with JEE, NEET, NDA, MHT-CET & Latur Pattern preparation.",
  keywords: [
    "Castle View Academy Gargoti",
    "School in Gargoti",
    "Best School in Gargoti",
    "CBSE School in Gargoti",
    "Schools in Kolhapur District",
    "Higher Secondary School in Gargoti",
    "JEE Coaching in Gargoti",
    "NEET Preparation in Gargoti",
    "NDA Preparation in Gargoti",
    "MHT-CET Preparation in Gargoti",
    "School Admissions in Gargoti",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Castle View Academy, Gargoti",
    title: "Castle View Academy, Gargoti | Est. 1992",
    description:
      "Where Knowledge Builds Character, and Dreams Become Reality. Quality education from KG to Class 12 in Gargoti, Maharashtra.",
    images: [
      {
        url: "/images/campus/main-building-blue.jpg",
        width: 1200,
        height: 630,
        alt: "Castle View Academy Campus in Gargoti",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Castle View Academy, Gargoti | Est. 1992",
    description:
      "Quality education from KG to Class 12 with CBSE, SSC, HSC, and JEE/NEET/NDA/MHT-CET preparation.",
    images: ["/images/campus/main-building-blue.jpg"],
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: schoolConfig.name,
    foundingDate: String(schoolConfig.established),
    description:
      "Castle View Academy in Hanbarwadi, Gargoti, Maharashtra, established in 1992, offering Kindergarten to Class 12 education and competitive exam preparation.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Hanbarwadi",
      addressLocality: "Gargoti",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-ivory text-navy-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <FloatingEnquiryPill />
        <Footer />
      </body>
    </html>
  );
}
