import { expect, test } from "@playwright/test";

test("homepage loads and exposes the primary booking CTA", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/The Manger Birth/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Support for pregnancy, birth & everything after.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Book a Visit" }).first(),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Primary" }).getByRole("link", {
      name: "About",
    }),
  ).toHaveAttribute("href", "/about");
  await expect(
    page.getByRole("link", { name: "Explore education" }),
  ).toHaveAttribute("href", "/care/childbirth-education");
});
