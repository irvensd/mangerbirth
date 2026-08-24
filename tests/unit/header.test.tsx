import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "@/components/layout/Header";
import { isCurrentPath } from "@/components/layout/NavLink";

describe("Header", () => {
  it("renders primary navigation without disabled features", () => {
    render(<Header />);

    const nav = screen.getByRole("navigation", { name: "Primary" });

    expect(within(nav).getByRole("link", { name: "Care" })).toHaveAttribute(
      "href",
      "/care/prenatal-postpartum",
    );
    expect(within(nav).getByRole("link", { name: "Education" })).toHaveAttribute(
      "href",
      "/care/childbirth-education",
    );
    expect(within(nav).getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(
      within(nav).queryByRole("link", { name: "Birth Support" }),
    ).not.toBeInTheDocument();
    expect(
      within(nav).getByRole("link", { name: "Book a Visit" }),
    ).toHaveAttribute("href", "/book");
  });

  it("links About to /about and treats that path as current", () => {
    render(<Header />);

    const nav = screen.getByRole("navigation", { name: "Primary" });
    expect(within(nav).getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(isCurrentPath("/about", "/about")).toBe(true);
    expect(isCurrentPath("/", "/about")).toBe(false);
  });

  it("renders the brand logo linking home", () => {
    render(<Header />);

    const home = screen.getByRole("link", { name: "The Manger Birth, home" });
    expect(home).toHaveAttribute("href", "/");
    expect(home.querySelector("img")).toHaveAttribute("src", "/brand/logo.png");
  });

  it("includes an accessible mobile menu control", () => {
    render(<Header />);

    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
