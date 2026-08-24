import { describe, expect, it } from "vitest";
import { getEnabledHomeSections } from "@/lib/features";
import { getPrimaryNav } from "@/content/navigation";
import { getCarePaths } from "@/content/services";
import { siteConfig, type SiteFeatures } from "@/content/site-config";
import { filterByFeature, isFeatureEnabled } from "@/lib/features";

const allEnabled: SiteFeatures = {
  birthSupportNetwork: true,
  nurtureShop: true,
  testimonials: true,
};

const allDisabled: SiteFeatures = {
  birthSupportNetwork: false,
  nurtureShop: false,
  testimonials: false,
};

describe("feature configuration", () => {
  it("keeps later-phase features disabled by default", () => {
    expect(isFeatureEnabled("birthSupportNetwork")).toBe(false);
    expect(isFeatureEnabled("nurtureShop")).toBe(false);
    expect(isFeatureEnabled("testimonials")).toBe(false);
    expect(siteConfig.features).toEqual(allDisabled);
  });

  it("filters items through a single helper instead of scattered conditionals", () => {
    const items = [
      { id: "always" },
      { id: "shop", feature: "nurtureShop" as const },
    ];

    expect(filterByFeature(items, allDisabled).map((item) => item.id)).toEqual([
      "always",
    ]);
    expect(filterByFeature(items, allEnabled).map((item) => item.id)).toEqual([
      "always",
      "shop",
    ]);
  });

  it("omits disabled features from navigation", () => {
    expect(
      getPrimaryNav(allDisabled).map((item) => item.label),
    ).toEqual(["Care", "Education", "About"]);

    expect(
      getPrimaryNav(allEnabled).map((item) => item.label),
    ).toEqual(["Care", "Education", "Birth Support", "About"]);
  });

  it("omits disabled care paths from the homepage list", () => {
    const paths = getCarePaths(allDisabled);

    expect(paths.map((path) => path.id)).toEqual([
      "prenatal-postpartum",
      "childbirth-education",
    ]);
    expect(paths.map((path) => path.number)).toEqual(["01", "02"]);
  });

  it("includes flagged care paths and keeps their links", () => {
    const paths = getCarePaths(allEnabled);

    expect(paths).toHaveLength(4);
    expect(paths.find((path) => path.id === "birth-support")?.href).toBe(
      "/birth-support",
    );
    expect(paths.find((path) => path.id === "nurture")?.href).toBe("/nurture");
  });

  it("only enables flagged homepage sections when turned on", () => {
    const disabledIds = getEnabledHomeSections(allDisabled).map(
      (section) => section.id,
    );
    const enabledIds = getEnabledHomeSections(allEnabled).map(
      (section) => section.id,
    );

    expect(disabledIds).not.toContain("birth-support");
    expect(disabledIds).not.toContain("testimonials");
    expect(disabledIds).not.toContain("nurture");
    expect(enabledIds).toContain("birth-support");
    expect(enabledIds).toContain("testimonials");
    expect(enabledIds).toContain("nurture");
  });
});
