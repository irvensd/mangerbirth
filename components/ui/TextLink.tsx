import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type TextLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

export function TextLink({
  children,
  className,
  tone = "light",
  ...props
}: TextLinkProps) {
  return (
    <Link
      {...props}
      className={cn(
        "group inline-flex items-center gap-1.5 font-sans text-[0.8125rem] font-medium uppercase tracking-[0.16em]",
        tone === "dark" ? "text-ivory" : "text-ink",
        className,
      )}
    >
      <span className="border-b border-current/0 pb-0.5 motion-safe:transition-colors group-hover:border-current">
        {children}
      </span>
      <span aria-hidden="true" className="motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        ↗
      </span>
    </Link>
  );
}
