import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PrenatalPage } from "@/components/care/prenatal/PrenatalPage";
import { Header } from "@/components/layout/Header";

describe("Prenatal + Postpartum page", () => {
  it("renders the service-page heading, booking CTA, and availability", () => {
    render(<PrenatalPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "More room for questions, preparation, and support.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "View Pricing" }),
    ).toHaveAttribute("href", "#pricing");
    expect(
      screen.getAllByRole("link", { name: "Book a Visit" }).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText("New Jersey clients")).toBeInTheDocument();
    expect(screen.getAllByText("North Jersey").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Worldwide").length).toBeGreaterThan(0);
    expect(screen.getByText("Through 12 weeks postpartum")).toBeInTheDocument();
    expect(screen.getByText("45–60 minutes")).toBeInTheDocument();
    expect(screen.getByText("30–45 minutes")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();
    expect(screen.getByText("Deposit to reserve")).toBeInTheDocument();
    expect(screen.getByText("24 hours")).toBeInTheDocument();
    expect(
      screen.getByText("Notice to cancel or reschedule"),
    ).toBeInTheDocument();
    expect(screen.getByText("No-shows")).toBeInTheDocument();
    expect(screen.getByText("Deposit forfeited")).toBeInTheDocument();
    expect(
      screen.getByText("The remaining balance is due at the visit."),
    ).toBeInTheDocument();
  });

  it("does not render homepage-only sections", () => {
    render(<PrenatalPage />);

    expect(
      screen.queryByRole("heading", {
        name: "Find the support that fits your season.",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: "Support for pregnancy, birth & everything after.",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: /A considered way of/,
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: "Professional care, offered personally.",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: "Continuity through pregnancy and after.",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: "Preparation with room to ask questions.",
      }),
    ).not.toBeInTheDocument();
  });

  it("renders confirmed pricing including coaching and unlabeled concierge", () => {
    render(<PrenatalPage />);

    expect(
      screen.getByRole("heading", { name: "Single Visit" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Trimester Essentials" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Comprehensive Support" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Full Concierge Support" }),
    ).toBeInTheDocument();
    expect(screen.getByText("$125")).toBeInTheDocument();
    expect(screen.getByText("$150")).toBeInTheDocument();
    expect(screen.getByText("$450")).toBeInTheDocument();
    expect(screen.getByText("$550")).toBeInTheDocument();
    expect(screen.getByText("$850")).toBeInTheDocument();
    expect(screen.getByText("$980")).toBeInTheDocument();
    expect(screen.getByText("$2,400")).toBeInTheDocument();
    expect(screen.getByText("$110 / session")).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: "Book a Visit" }).length,
    ).toBeGreaterThan(0);

    const concierge = screen
      .getByRole("heading", { name: "Full Concierge Support" })
      .closest("article");
    expect(concierge).not.toBeNull();
    expect(within(concierge as HTMLElement).getByText("$2,400")).toBeInTheDocument();
    expect(
      within(concierge as HTMLElement).queryByText("Telehealth"),
    ).not.toBeInTheDocument();
    expect(
      within(concierge as HTMLElement).queryByText("In Person"),
    ).not.toBeInTheDocument();
  });

  it("renders the FAQ and reveals a confirmed answer", async () => {
    const user = userEvent.setup();
    render(<PrenatalPage />);

    const question = screen.getByRole("button", {
      name: "Does this replace my OB or maternity provider?",
    });
    expect(question).toHaveAttribute("aria-expanded", "false");

    await user.click(question);

    expect(question).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(
        /Your primary maternity provider remains responsible for delivery care/i,
      ),
    ).toBeVisible();
  });

  it("does not render internal developer notes", () => {
    render(<PrenatalPage />);

    expect(screen.queryByText(/TODO/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Confirm how the 50% deposit/i),
    ).not.toBeInTheDocument();
  });
});

describe("Care navigation", () => {
  it("links Care to the prenatal and postpartum page", () => {
    render(<Header />);

    const nav = screen.getByRole("navigation", { name: "Primary" });
    expect(within(nav).getByRole("link", { name: "Care" })).toHaveAttribute(
      "href",
      "/care/prenatal-postpartum",
    );
  });
});
