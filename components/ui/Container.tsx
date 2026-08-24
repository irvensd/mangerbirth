import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerWidth = "default" | "narrow" | "prose";

type ContainerProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  width?: ContainerWidth;
};

const widths: Record<ContainerWidth, string> = {
  default: "max-w-[1360px]",
  narrow: "max-w-[72rem]",
  prose: "max-w-[65ch]",
};

export function Container({
  as: Component = "div",
  children,
  className,
  width = "default",
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-6 sm:px-8 lg:px-12",
        widths[width],
        className,
      )}
    >
      {children}
    </Component>
  );
}
