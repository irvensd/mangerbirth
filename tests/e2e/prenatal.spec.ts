import { expect, test } from "@playwright/test";

test("prenatal service page loads from homepage without homepage sections", async ({
  page,
}) => {
  await page.goto("/");

  const homeNav = page.getByRole("navigation", { name: "Primary" });
  await expect(homeNav.getByRole("link", { name: "Care" })).toHaveAttribute(
    "href",
    "/care/prenatal-postpartum",
  );
  await expect(
    page.getByRole("link", { name: "Explore this path" }),
  ).toHaveAttribute("href", "/care/prenatal-postpartum");

  await page.goto("/care/prenatal-postpartum");

  await expect(page).toHaveTitle(/Prenatal & Postpartum Support/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "More room for questions, preparation, and support.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Find the support that fits your season.",
    }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Single Visit" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Trimester Essentials" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Comprehensive Support" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Full Concierge Support" }),
  ).toBeVisible();
  await expect(page.getByText("$125").first()).toBeVisible();
  await expect(page.getByText("$150").first()).toBeVisible();
  await expect(page.getByText("$450").first()).toBeVisible();
  await expect(page.getByText("$550").first()).toBeVisible();
  await expect(page.getByText("$850").first()).toBeVisible();
  await expect(page.getByText("$980").first()).toBeVisible();
  await expect(page.getByText("$2,400")).toBeVisible();
  await expect(page.getByText("$110 / session")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Book a Visit" }).first(),
  ).toBeVisible();

  await page.getByRole("link", { name: "View Pricing" }).click();
  await expect(page).toHaveURL(/#pricing/);
  await expect(page.locator("#pricing")).toBeInViewport({ timeout: 5000 });

  const careNav = page.getByRole("navigation", { name: "Primary" });
  await expect(careNav.getByRole("link", { name: "Care" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});
