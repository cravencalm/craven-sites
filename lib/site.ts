const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.cravensites.com"
).replace(/\/+$/, "");

// Normalize apex -> www so canonical tags, sitemap, and JSON-LD always match
// Vercel's 200 OK primary domain rather than the 308-redirecting apex URL.
const canonicalSiteUrl =
  rawSiteUrl === "https://cravensites.com" ? "https://www.cravensites.com" : rawSiteUrl;

export const SITE_CONFIG = {
  name: "Craven Sites",
  defaultTitle: "Craven Sites | Web Design in Skipton & North Yorkshire",
  tagline: "Web Design & Development • Skipton, North Yorkshire",
  location: "Skipton, North Yorkshire",
  primaryDomain: "cravensites.com",
  mirrorDomains: ["cravensites.co.uk", "www.cravensites.co.uk"],
  url: canonicalSiteUrl,
  email: "tom@cravensites.com",
  description:
    "Bespoke web design, online shops, and fast modern websites for businesses in Skipton, Craven, and North Yorkshire. Clean builds, SEO setup, and ongoing care.",
  areasServed: [
    "Skipton",
    "Craven",
    "Settle",
    "Grassington",
    "Ilkley",
    "Keighley",
    "Harrogate",
    "North Yorkshire",
    "United Kingdom",
  ],
  faqs: [
    {
      question: "How long does it take to design and build a new website?",
      answer:
        "Most standard business websites are ready to launch within two to four weeks, depending on the number of pages and features like online shops or custom integrations.",
    },
    {
      question: "Do you work with businesses outside Skipton and North Yorkshire?",
      answer:
        "Yes. While Craven Sites is based in Skipton and works closely with businesses across the Craven district and North Yorkshire, we design and build websites for clients anywhere in the UK.",
    },
    {
      question: "Can you redesign or speed up my existing website?",
      answer:
        "Absolutely. If your current website feels dated, loads slowly on mobile, or is awkward to update, we can rebuild or refresh it while keeping your existing domain name and search rankings.",
    },
    {
      question: "Will my website show up on Google and work well on mobile phones?",
      answer:
        "Every website we build is mobile-first, fast-loading, secured with HTTPS, and set up with clean technical SEO foundations—including search titles, structured data, XML sitemaps, and Google indexing readiness.",
    },
    {
      question: "Can you help with domains, hosting, and ongoing updates?",
      answer:
        "Yes. We can take care of domain connection, SSL security, fast cloud hosting, and ongoing content or feature updates whenever your business needs a hand.",
    },
  ],
} as const;
