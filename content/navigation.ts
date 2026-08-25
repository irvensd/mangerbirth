import { siteConfig, type FeatureKey, type SiteFeatures } from "@/content/site-config";
import { filterByFeature } from "@/lib/features";

export type NavItem = {
  label: string;
  href: string;
  feature?: FeatureKey;
};

export const primaryNav: NavItem[] = [
  { label: "Care", href: "/care/prenatal-postpartum" },
  { label: "Education", href: "/care/childbirth-education" },
  { label: "Birth Support", href: "/birth-support", feature: "birthSupportNetwork" },
  { label: "About", href: "/about" },
];

export const primaryCta: NavItem = {
  label: "Book a Visit",
  href: "/book",
};

export const coachingCta: NavItem = {
  label: "Book 1:1 Coaching",
  href: "/book",
};

export const footerNav: NavItem[] = [
  ...primaryNav,
  { label: "Nurture Shop", href: "/nurture", feature: "nurtureShop" },
];

export const legalNav: NavItem[] = [
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function getPrimaryNav(
  features: SiteFeatures = siteConfig.features,
): NavItem[] {
  return filterByFeature(primaryNav, features);
}

export function getFooterNav(
  features: SiteFeatures = siteConfig.features,
): NavItem[] {
  return filterByFeature(footerNav, features);
}
