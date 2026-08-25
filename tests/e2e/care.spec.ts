import { expect, test } from "@playwright/test";

test("care page loads with heading, pricing, and booking CTA", async ({
  page,
}) => {
  await page.goto("/");

  const homeNav = page.getByRole("navigation", { name: "Primary" });
  await expect(homeNav.getByRole("link", { name: "Care" })).toHaveAttribute(
    "href",
    "/care/prenatal-postpartum",
  );

  await page.goto("/care/prenatal-postpartum");

  await expect(page).toHaveTitle(/Prenatal & Postpartum Care/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Support alongside your provider.",
    }),
  ).toBeVisible();
  await expect(page.getByText("$125")).toBeVisible();
  await expect(page.getByText("$2,400")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Book a Visit" }).first(),
  ).toBeVisible();

  const careNav = page.getByRole("navigation", { name: "Primary" });
  await expect(careNav.getByRole("link", { name: "Care" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});
