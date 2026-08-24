import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTone = "bone" | "oat" | "aubergine" | "ink";
type SectionPadding = "default" | "compact" | "none";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: SectionTone;
  padding?: SectionPadding;
  "data-section"?: string;
};

const tones: Record<SectionTone, string> = {
  bone: "bg-bone text-ink",
  oat: "bg-oat text-ink",
  aubergine: "bg-aubergine text-ivory",
  ink: "bg-ink text-ivory",
};

const paddings: Record<SectionPadding, string> = {
  default: "py-14 md:py-20 lg:py-24",
  compact: "py-10 md:py-14",
  none: "py-0",
};

export function Section({
  id,
  children,
  className,
  tone = "bone",
  padding = "default",
  "data-section": dataSection,
}: SectionProps) {
  return (
    <section
      id={id}
      data-section={dataSection ?? id}
      className={cn(tones[tone], paddings[padding], className)}
    >
      {children}
    </section>
  );
}
