export const SITE_CONFIG = {
  name: "Craven Sites",
  tagline: "Web Design & Development • Skipton",
  location: "Skipton, North Yorkshire",
  primaryDomain: "cravensites.com",
  mirrorDomains: ["cravensites.co.uk", "www.cravensites.co.uk"],
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cravensites.com",
  email: "tom@cravensites.com",
  description:
    "Craven Sites is a bespoke web design and full-stack development studio based in Skipton, North Yorkshire—crafting fast, high-converting websites and digital storefronts.",
} as const;
