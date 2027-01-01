import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";

export const metadata: Metadata = {
  icons: {
    icon: "/evoke-favicon.svg",
    shortcut: "/evoke-favicon.svg",
    apple: "/evoke-favicon.svg",
  },
  title: "EVOKE Wellness | Integrated Healing & Herbal Apothecary in Colorado Springs, CO",
  description:
    "EVOKE Wellness is a growing, locally owned integrated-healing practice in Old Colorado City, Colorado Springs — herbal apothecary, handcrafted teas and botanical products, whole-person wellness support, and community through Rooted in Integration. Not affiliated with any addiction-treatment chain.",
  keywords: "integrated healing Colorado Springs, herbal apothecary Colorado Springs, holistic wellness Colorado Springs, Old Colorado City wellness, herbal teas Colorado Springs, Rooted in Integration, EVOKE Wellness Colorado Springs",
  verification: {
    google: "zZx8AG3bstcotHPPV7yeaFetQqLymFDlaMe60jc_jmc",
  },
  openGraph: {
    title: "EVOKE Wellness | Integrated Healing & Herbal Apothecary in Colorado Springs, CO",
    description: "Growing integrated-healing practice in Old Colorado City, Colorado Springs — herbal apothecary, whole-person wellness, and community. Not affiliated with any addiction-treatment chain.",
    url: "https://evokewellness.net",
    siteName: "EVOKE Wellness",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
    "@id": "https://evokewellness.net/#business",
    "name": "EVOKE Wellness — The Modern Apothecary",
    "alternateName": ["EVOKE Wellness", "The Modern Apothecary"],
    "description": "EVOKE Wellness is a growing, locally owned integrated-healing practice in Old Colorado City, Colorado Springs — herbal apothecary, handcrafted teas and botanical products, whole-person wellness support, and community through Rooted in Integration. Not affiliated with any addiction-treatment chain.",
    "url": "https://evokewellness.net",
    "logo": "https://evokewellness.net/evoke-logo-primary.svg",
    "email": "evokewellness719@gmail.com",
    "founder": {
      "@type": "Person",
      "@id": "https://evokewellness.net/#joe-olivarez",
      "name": "Joe Olivarez",
      "jobTitle": "Herbalist and founder",
      "identifier": {
        "@type": "PropertyValue",
        "propertyID": "NPI Type 1",
        "value": "1346198488"
      }
    },
    "areaServed": "Colorado Springs",
    "telephone": "(719) 323-4691",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2627 W Colorado Ave",
      "addressLocality": "Colorado Springs",
      "addressRegion": "CO",
      "postalCode": "80904",
      "addressCountry": "US"
    },
    "sameAs": [
      "https://www.instagram.com/evoke_wellness719/",
      "https://www.facebook.com/profile.php?id=61580707843038",
      "https://shopevoke.net/"
    ]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
