"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "light" | "dark";
};

export function isCurrentPath(pathname: string, href: string): boolean {
  return pathname === href;
}

export function NavLink({ href, children, variant = "light" }: NavLinkProps) {
  const pathname = usePathname();
  const current = isCurrentPath(pathname, href);

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "border-b pb-0.5 font-sans text-[0.8125rem] tracking-[0.12em] motion-safe:transition-colors",
        variant === "dark"
          ? current
            ? "border-ivory/50 text-ivory"
            : "border-transparent text-ivory/80 hover:border-ivory/40 hover:text-ivory focus-visible:border-ivory/50"
          : current
            ? "border-ink/40 text-ink"
            : "border-transparent text-ink/80 hover:border-ink/30 hover:text-ink focus-visible:border-ink/40",
      )}
    >
      {children}
    </Link>
  );
}
