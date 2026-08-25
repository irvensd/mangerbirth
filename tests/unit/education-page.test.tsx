import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { EducationPage } from "@/components/care/education/EducationPage";
import { Header } from "@/components/layout/Header";

describe("Childbirth Education page", () => {
  it("renders the education heading, worldwide availability, and coaching price", () => {
    render(<EducationPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Preparation with room for real questions.",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Worldwide").length).toBeGreaterThan(0);
    expect(screen.getAllByText("$110").length).toBeGreaterThan(0);
    expect(screen.getByText("Available Now")).toBeInTheDocument();
    expect(
      screen.getByText("Video Course — In Production"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Personal preparation for your questions, your plans, and your birth.",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("1:1 Birth Prep Coaching").length).toBeGreaterThan(
      0,
    );
    expect(
      screen.getAllByRole("link", { name: "Book 1:1 Coaching" }).length,
    ).toBeGreaterThan(0);
  });

  it("renders education topics and in-production video course status", () => {
    render(<EducationPage />);

    expect(screen.getAllByText("Childbirth Essentials").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Comfort Techniques").length).toBeGreaterThan(0);
    expect(
      screen.getAllByText("Informed Decision-Making").length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText("Breastfeeding Readiness").length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByText("Newborn Care").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Birth Preparation").length).toBeGreaterThan(0);
    expect(
      screen.getByText("Video Course — In Production"),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/currently in production/i).length,
    ).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { name: "Questions" })).toBeInTheDocument();
  });

  it("does not present the recorded course as available or priced", () => {
    render(<EducationPage />);

    const amounts = screen.getAllByText(/\$\d/);
    for (const amount of amounts) {
      expect(amount.textContent).toMatch(/\$110/);
    }

    expect(screen.queryByText(/enroll now/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/available for purchase/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /enroll/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/TODO/i)).not.toBeInTheDocument();
  });

  it("does not render prenatal clinical sections", () => {
    render(<EducationPage />);

    expect(
      screen.queryByRole("heading", {
        name: "More room for questions, preparation, and support.",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        name: "Choose the level of support that fits your season.",
      }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("$2,400")).not.toBeInTheDocument();
  });

  it("reveals a confirmed FAQ answer", async () => {
    const user = userEvent.setup();
    render(<EducationPage />);

    const question = screen.getByRole("button", {
      name: "Is the recorded childbirth course available now?",
    });
    expect(question).toHaveAttribute("aria-expanded", "false");

    await user.click(question);

    expect(question).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(
        /The recorded childbirth education course is currently in production/i,
      ),
    ).toBeVisible();
  });
});

describe("Education navigation", () => {
  it("links Education to the childbirth education page", () => {
    render(<Header />);

    const nav = screen.getByRole("navigation", { name: "Primary" });
    expect(within(nav).getByRole("link", { name: "Education" })).toHaveAttribute(
      "href",
      "/care/childbirth-education",
    );
  });
});
