import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inamore Joyería Fina Monterrey · Anillos de Compromiso y Argollas en Oro",
  description: "Joyería fina en Monterrey. Anillos de compromiso, argollas de matrimonio y churumbelas en oro. Desde $10,000 el par. Cumbres 3er Sector, N.L.",
  keywords: "joyería Monterrey, anillos de compromiso Monterrey, argollas de matrimonio Monterrey, joyería fina Monterrey, solitarios oro Monterrey, argollas boda Nuevo León",
  openGraph: {
    title: "Inamore Joyería Fina · Monterrey",
    description: "Anillos de compromiso y argollas de matrimonio en oro. Más de 500 modelos. Desde $10,000 el par. Cumbres 3er Sector, Monterrey.",
    siteName: "Inamore Joyería Fina",
    locale: "es_MX",
    type: "website",
    url: "https://www.inamore.com.mx",
  },
  alternates: {
    canonical: "https://www.inamore.com.mx",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "JewelryStore",
      "@id": "https://www.inamore.com.mx/#business",
      "name": "Inamore Joyería Fina",
      "alternateName": "InAmore Joyería",
      "url": "https://www.inamore.com.mx",
      "description": "Joyería fina en Monterrey especializada en anillos de compromiso, argollas de matrimonio, churumbelas y medallas en oro. Más de 500 modelos. Cumbres 3er Sector.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Av Paseo de los Leones 2737, Local 7, Cumbres 3er Sector",
        "addressLocality": "Monterrey",
        "addressRegion": "Nuevo León",
        "postalCode": "64610",
        "addressCountry": "MX",
      },
      "telephone": "+528116787567",
      "hasMap": "https://share.google/GYIgenqF17Y4dJaUQ",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "10:30",
          "closes": "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Saturday"],
          "opens": "11:00",
          "closes": "16:00",
        },
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+528116787567",
        "contactType": "sales",
        "availableLanguage": "Spanish",
      },
      "sameAs": [
        "https://www.facebook.com/inamorejoyeria",
        "https://www.instagram.com/inamorejoyeria",
        "https://www.tiktok.com/@inamore.joyeria",
      ],
      "priceRange": "$$",
      "currenciesAccepted": "MXN",
      "areaServed": { "@type": "State", "name": "Nuevo León" },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Catálogo Inamore 2025",
        "itemListElement": [
          { "@type": "OfferCatalog", "name": "Anillos de Compromiso Solitarios", "url": "https://www.inamore.com.mx/solitarios" },
          { "@type": "OfferCatalog", "name": "Argollas de Matrimonio", "url": "https://www.inamore.com.mx/argollas" },
          { "@type": "OfferCatalog", "name": "Churumbelas", "url": "https://www.inamore.com.mx/churumbelas" },
          { "@type": "OfferCatalog", "name": "Medallas y Dijes", "url": "https://www.inamore.com.mx/medallas" },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.inamore.com.mx/#website",
      "url": "https://www.inamore.com.mx",
      "name": "Inamore Joyería Fina",
      "inLanguage": "es-MX",
      "publisher": { "@id": "https://www.inamore.com.mx/#business" },
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Dónde está Inamore Joyería en Monterrey?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Estamos en Av Paseo de los Leones 2737, Local 7, Cumbres 3er Sector, Monterrey, N.L. Lunes a Viernes 10:30-18:00, Sábados 11:00-16:00.",
          },
        },
        {
          "@type": "Question",
          "name": "¿Cuánto cuestan las argollas de matrimonio en Inamore?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Las argollas de matrimonio en Inamore comienzan desde $10,000 MXN el par en oro 10K, y desde $13,000 MXN el par en oro 14K. Tenemos más de 185 modelos disponibles.",
          },
        },
        {
          "@type": "Question",
          "name": "¿Tienen anillos de compromiso en oro en Monterrey?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí, contamos con más de 220 modelos de anillos de compromiso solitarios elaborados en oro. Puedes visitarnos en Cumbres o cotizar por WhatsApp al +52 811 678 7567.",
          },
        },
        {
          "@type": "Question",
          "name": "¿Puedo cotizar por WhatsApp?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí, escríbenos al +52 811 678 7567. Te atendemos de Lunes a Viernes 10:30-18:00 y Sábados 11:00-16:00.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
