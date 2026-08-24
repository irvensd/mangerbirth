import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutPage } from "@/components/about/AboutPage";

describe("About page", () => {
  it("renders the page heading, portrait slot, and booking CTA", () => {
    render(<AboutPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Care grounded in knowledge. Centered on you.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Professional portrait of Jenee, licensed midwife at The Manger Birth.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Book a Visit" }),
    ).toHaveAttribute("href", "/book");
    expect(
      screen.getByRole("link", { name: "Explore Care" }),
    ).toHaveAttribute("href", "/#care-paths");
  });

  it("presents confirmed biography and credentials without extras", () => {
    render(<AboutPage />);

    expect(screen.getByText("Meet Jenee")).toBeInTheDocument();
    expect(screen.getByText("St. Lucia")).toBeInTheDocument();
    expect(screen.getAllByText("New Jersey").length).toBeGreaterThan(0);
    expect(screen.getByText(/also known as BirthJen/i)).toBeInTheDocument();
    expect(
      screen.getByText("Licensed Midwife — New Jersey"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Certified Professional Midwife (CPM)"),
    ).toBeInTheDocument();
    expect(screen.getByText("Physical")).toBeInTheDocument();
    expect(screen.getByText("Emotional")).toBeInTheDocument();
    expect(screen.getByText("Spiritual")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Education." })).toBeInTheDocument();
    expect(screen.queryByText(/will live here/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("img", { name: /pregnant person/i }),
    ).not.toBeInTheDocument();
  });
});
