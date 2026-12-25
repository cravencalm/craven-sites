import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SITE_CONFIG } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b101e",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  applicationName: SITE_CONFIG.name,
  title: {
    default: SITE_CONFIG.defaultTitle,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "web design Skipton",
    "web designer Skipton",
    "web design North Yorkshire",
    "web development Skipton",
    "website design Craven",
    "bespoke business websites UK",
    "ecommerce website design North Yorkshire",
    "online shop builder Skipton",
    "Next.js web developer UK",
    "Craven Sites",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  category: "Web Design & Development",
  alternates: {
    canonical: "/",
    languages: {
      "en-GB": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.url}/logo-full.png`,
          width: 500,
          height: 306,
        },
        image: `${SITE_CONFIG.url}/logo-banner.jpg`,
        sameAs: ["https://cravensites.co.uk"],
        email: SITE_CONFIG.email,
        description: SITE_CONFIG.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Skipton",
          addressRegion: "North Yorkshire",
          addressCountry: "GB",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 53.9609,
          longitude: -2.0174,
        },
        areaServed: SITE_CONFIG.areasServed.map((area) => ({
          "@type": area === "United Kingdom" ? "Country" : "AdministrativeArea",
          name: area,
        })),
        knowsAbout: [
          "Web Design",
          "Web Development",
          "E-Commerce Websites",
          "Website Redesigns",
          "Technical SEO",
          "Next.js Development",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Web Design & Development Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Web Design & Build",
                description:
                  "Clean, modern business websites built to load fast and work seamlessly across mobile, tablet, and desktop.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Online Shops & E-Commerce",
                description:
                  "Custom online stores and secure payment checkouts for physical products, bookings, and digital downloads.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Domains, Hosting & Website Care",
                description:
                  "End-to-end setup including domains, SSL security, technical SEO foundations, and ongoing support.",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.description,
        inLanguage: "en-GB",
        publisher: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_CONFIG.url}/#webpage`,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.defaultTitle,
        description: SITE_CONFIG.description,
        inLanguage: "en-GB",
        isPartOf: {
          "@id": `${SITE_CONFIG.url}/#website`,
        },
        about: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_CONFIG.url}/#portfolio`,
        name: "Recent Websites Built by Craven Sites",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "WebSite",
              name: "Craven Calm",
              url: "https://www.cravencalm.com",
              description:
                "Custom-built ambient music, wall art, and digital download store featuring built-in audio streaming and online checkout.",
              creator: {
                "@id": `${SITE_CONFIG.url}/#organization`,
              },
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "WebSite",
              name: "Widow's Crow",
              url: "https://widowscrow.com",
              description:
                "Official artist website for gothic and alternative act Widow's Crow, showcasing digital albums, singles, and music videos.",
              creator: {
                "@id": `${SITE_CONFIG.url}/#organization`,
              },
            },
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.url}/#faq`,
        mainEntity: SITE_CONFIG.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <html
      lang="en-GB"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
