import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CarePage } from "@/components/care/CarePage";

describe("Care page", () => {
  it("renders the page heading, photo, and booking CTA", () => {
    render(<CarePage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Support alongside your provider.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "A parent holding a newborn in a sunlit room.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Book a Visit" }),
    ).toHaveAttribute("href", "/book");
    expect(
      screen.getByRole("link", { name: "Childbirth Education" }),
    ).toHaveAttribute("href", "/care/childbirth-education");
  });

  it("presents confirmed service area, offerings, pricing, and booking terms", () => {
    render(<CarePage />);

    expect(screen.getByText("New Jersey")).toBeInTheDocument();
    expect(screen.getByText("North Jersey")).toBeInTheDocument();
    expect(screen.getByText("Worldwide")).toBeInTheDocument();
    expect(
      screen.getByText(/support alongside your OB — not a replacement/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/New Jersey clients only, including telehealth/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/open to anyone, anywhere/i),
    ).toBeInTheDocument();

    expect(screen.getByText("Vitals")).toBeInTheDocument();
    expect(screen.getByText("Fetal heart tones")).toBeInTheDocument();
    expect(screen.getByText("Lab review and education")).toBeInTheDocument();
    expect(
      screen.getByText("Nutrition and birth-prep guidance"),
    ).toBeInTheDocument();
    expect(screen.getByText("Through 12 weeks postpartum")).toBeInTheDocument();
    expect(screen.getByText("Physical recovery check")).toBeInTheDocument();
    expect(
      screen.getByText("Postpartum depression (PPD) screening"),
    ).toBeInTheDocument();
    expect(screen.getByText("Feeding support")).toBeInTheDocument();
    expect(screen.getByText("Newborn wellness discussion")).toBeInTheDocument();

    expect(screen.getByText("45–60 minutes")).toBeInTheDocument();
    expect(screen.getByText("30–45 minutes")).toBeInTheDocument();

    expect(screen.getByText("$125")).toBeInTheDocument();
    expect(screen.getByText("$150")).toBeInTheDocument();
    expect(screen.getByText("$450")).toBeInTheDocument();
    expect(screen.getByText("$550")).toBeInTheDocument();
    expect(screen.getByText("$850")).toBeInTheDocument();
    expect(screen.getByText("$980")).toBeInTheDocument();
    expect(screen.getByText("$2,400")).toBeInTheDocument();
    expect(screen.getByText("$110")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "1:1 Birth Prep Coaching." }),
    ).toBeInTheDocument();

    expect(screen.getByText(/50% deposit/i)).toBeInTheDocument();
    expect(screen.getByText(/balance is due at the visit/i)).toBeInTheDocument();
    expect(screen.getByText(/24 hours' notice/i)).toBeInTheDocument();
    expect(screen.getByText(/No-shows forfeit the deposit/i)).toBeInTheDocument();
    expect(screen.queryByText(/will live here/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/later phase/i)).not.toBeInTheDocument();
  });
});
