import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomeSections } from "@/components/home/HomeSections";

describe("homepage sections", () => {
  it("renders the core structural sections", () => {
    render(<HomeSections />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Support for pregnancy, birth & everything after.",
      }),
    ).toBeInTheDocument();
    expect(document.querySelector('[data-section="hero"]')).toBeInTheDocument();
    expect(
      document.querySelector('[data-section="care-paths"]'),
    ).toBeInTheDocument();
    expect(document.querySelector('[data-section="about"]')).toBeInTheDocument();
    expect(
      document.querySelector('[data-section="philosophy"]'),
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-section="prenatal-postpartum"]'),
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-section="childbirth-education"]'),
    ).toBeInTheDocument();
    expect(document.querySelector('[data-section="visit"]')).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: "Book a Visit" }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByRole("heading", {
        name: "Find the support that fits your season.",
      }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/will live here/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Draft supporting/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/will be added here/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Four distinct paths/i)).not.toBeInTheDocument();
  });

  it("does not render disabled feature sections", () => {
    render(<HomeSections />);

    expect(
      document.querySelector('[data-section="birth-support"]'),
    ).not.toBeInTheDocument();
    expect(
      document.querySelector('[data-section="testimonials"]'),
    ).not.toBeInTheDocument();
    expect(
      document.querySelector('[data-section="nurture"]'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: "A dedicated path for doula matching.",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Words from families." }),
    ).not.toBeInTheDocument();
  });

  it("renders flagged sections when those features are enabled", () => {
    render(
      <HomeSections
        features={{
          birthSupportNetwork: true,
          nurtureShop: true,
          testimonials: true,
        }}
      />,
    );

    expect(
      document.querySelector('[data-section="birth-support"]'),
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-section="testimonials"]'),
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-section="nurture"]'),
    ).toBeInTheDocument();
  });

  it("lists only enabled care paths", () => {
    render(<HomeSections />);

    expect(screen.getByText("Prenatal + Postpartum")).toBeInTheDocument();
    expect(screen.getByText("Childbirth Education")).toBeInTheDocument();
    expect(screen.queryByText("Birth Support Network")).not.toBeInTheDocument();
    expect(screen.queryByText("Nurture Shop")).not.toBeInTheDocument();
  });
});
