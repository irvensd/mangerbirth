"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/layout/BrandMark";
import { isCurrentPath } from "@/components/layout/NavLink";
import { TextLink } from "@/components/ui/TextLink";
import type { NavItem } from "@/content/navigation";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  items: NavItem[];
  cta: NavItem;
  tone?: "light" | "dark";
};

export function MobileNav(props: MobileNavProps) {
  const pathname = usePathname();

  return <MobileNavPanel key={pathname} pathname={pathname} {...props} />;
}

function MobileNavPanel({
  items,
  cta,
  tone = "light",
  pathname,
}: MobileNavProps & { pathname: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) {
        setOpen(false);
      }
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const panel = panelRef.current;
    const toggle = toggleRef.current;
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () => {
      if (!panel) {
        return [];
      }

      return Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute("disabled"));
    };

    getFocusable()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const elements = getFocusable();
      const first = elements[0];
      const last = elements[elements.length - 1];

      if (!first || !last) {
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;

      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      } else {
        toggle?.focus();
      }
    };
  }, [open]);

  const overlay = open
    ? createPortal(
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col bg-ink text-ivory"
        >
          <div className="flex items-center justify-between px-6 py-5 sm:px-8">
            <span onClick={() => setOpen(false)}>
              <BrandMark tone="dark" />
            </span>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-end font-sans text-[0.8125rem] font-medium tracking-[0.16em] uppercase text-ivory"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col justify-center px-6 pb-16 sm:px-8"
          >
            <ul className="flex flex-col">
              {items.map((item, index) => {
                const current = isCurrentPath(pathname, item.href);

                return (
                  <li key={item.href} className="border-b border-ivory/15 first:border-t">
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between gap-6 py-5"
                    >
                      <span
                        className={cn(
                          "font-sans text-3xl font-medium tracking-[-0.03em] sm:text-4xl",
                          current ? "text-ivory" : "text-ivory/85",
                        )}
                      >
                        {item.label}
                      </span>
                      <span className="font-sans text-[0.6875rem] tracking-[0.18em] text-ivory/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-12">
              <TextLink href={cta.href} tone="dark" onClick={() => setOpen(false)}>
                {cta.label}
              </TextLink>
            </div>
          </nav>
        </div>,
        document.body,
      )
    : null;

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        className={cn(
          "inline-flex min-h-11 min-w-11 items-center justify-end font-sans text-[0.8125rem] font-medium tracking-[0.16em] uppercase",
          tone === "dark" ? "text-ivory" : "text-ink",
        )}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      >
        Menu
      </button>
      {overlay}
    </div>
  );
}
