import { homeSections, type HomeSection } from "@/content/home";
import {
  siteConfig,
  type FeatureKey,
  type SiteFeatures,
} from "@/content/site-config";

export function isFeatureEnabled(
  key: FeatureKey,
  features: SiteFeatures = siteConfig.features,
): boolean {
  return features[key];
}

export function filterByFeature<T extends { feature?: FeatureKey }>(
  items: readonly T[],
  features: SiteFeatures = siteConfig.features,
): T[] {
  return items.filter(
    (item) => item.feature === undefined || features[item.feature],
  );
}

export function getEnabledHomeSections(
  features: SiteFeatures = siteConfig.features,
): HomeSection[] {
  return filterByFeature(homeSections, features);
}
