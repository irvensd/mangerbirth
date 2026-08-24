export const siteConfig = {
  name: "The Manger Birth",
  shortName: "Manger Birth",
  wordmark: {
    primary: "THE MANGER",
    secondary: "BIRTH",
  },
  logo: {
    src: "/brand/logo.png",
    width: 2172,
    height: 724,
  },
  /**
   * Placeholder until the production domain is confirmed.
   * Used for metadataBase, Open Graph, robots, and sitemap.
   */
  url: "http://localhost:3000",
  /**
   * Draft description for metadata only. Replace with approved copy
   * before launch. Do not treat as marketing language.
   */
  description:
    "The Manger Birth offers prenatal and postpartum support, childbirth education, and related maternal-care services.",
  locale: "en_US",
  features: {
    birthSupportNetwork: false,
    nurtureShop: false,
    testimonials: false,
  },
} as const;

export type SiteConfig = typeof siteConfig;
export type FeatureKey = keyof SiteConfig["features"];
export type SiteFeatures = Record<FeatureKey, boolean>;
