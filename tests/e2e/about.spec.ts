import { expect, test } from "@playwright/test";

test("about page loads with heading, booking CTA, and current navigation", async ({
  page,
}) => {
  await page.goto("/");

  const homeNav = page.getByRole("navigation", { name: "Primary" });
  await expect(homeNav.getByRole("link", { name: "About" })).toHaveAttribute(
    "href",
    "/about",
  );

  await page.goto("/about");

  await expect(page).toHaveTitle(/About/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Care grounded in knowledge. Centered on you.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Book a Visit" }).first(),
  ).toBeVisible();

  const aboutNav = page.getByRole("navigation", { name: "Primary" });
  await expect(aboutNav.getByRole("link", { name: "About" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});
