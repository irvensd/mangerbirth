import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/ui/Button";

describe("Button", () => {
  it("renders a button element by default", () => {
    render(<Button>Send</Button>);

    const button = screen.getByRole("button", { name: "Send" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("bg-aubergine");
  });

  it("renders a link when href is provided", () => {
    render(<Button href="/book">Book a Visit</Button>);

    const link = screen.getByRole("link", { name: "Book a Visit" });
    expect(link).toHaveAttribute("href", "/book");
  });

  it("applies the secondary variant", () => {
    render(<Button variant="secondary">Explore Care</Button>);

    expect(screen.getByRole("button", { name: "Explore Care" })).toHaveClass(
      "border-ink",
    );
  });

  it("applies the light variant for dark surfaces", () => {
    render(<Button variant="light">Book a Visit</Button>);

    expect(screen.getByRole("button", { name: "Book a Visit" })).toHaveClass(
      "bg-ivory",
    );
  });
});
