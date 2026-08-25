import { expect, test } from "@playwright/test";

test("education page loads from homepage with coaching and in-production status", async ({
  page,
}) => {
  await page.goto("/");

  const homeNav = page.getByRole("navigation", { name: "Primary" });
  await expect(homeNav.getByRole("link", { name: "Education" })).toHaveAttribute(
    "href",
    "/care/childbirth-education",
  );
  await expect(
    page.getByRole("link", { name: "Explore education" }),
  ).toHaveAttribute("href", "/care/childbirth-education");

  await page.getByRole("link", { name: "Explore education" }).click();
  await expect(page).toHaveURL(/\/care\/childbirth-education/);

  await expect(page).toHaveTitle(/Childbirth Education & Birth Prep Coaching/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Preparation with room for real questions.",
    }),
  ).toBeVisible();
  await expect(page.getByText("$110").first()).toBeVisible();
  await expect(page.getByText("Worldwide").first()).toBeVisible();
  await expect(
    page.getByText("Video Course — In Production"),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Book 1:1 Coaching" }).first(),
  ).toBeVisible();

  await page.getByRole("link", { name: "Explore the Video Course" }).click();
  await expect(page).toHaveURL(/#video-course/);
  await expect(page.locator("#video-course")).toBeInViewport({ timeout: 5000 });

  const educationNav = page.getByRole("navigation", { name: "Primary" });
  await expect(
    educationNav.getByRole("link", { name: "Education" }),
  ).toHaveAttribute("aria-current", "page");
});
