import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

export function Eyebrow({
  children,
  className,
  tone = "light",
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em]",
        tone === "dark" ? "text-ivory/70" : "text-aubergine",
        className,
      )}
    >
      {children}
    </p>
  );
}
