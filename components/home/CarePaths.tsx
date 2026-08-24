"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { homeContent } from "@/content/home";
import { getCarePaths, type CarePath } from "@/content/services";
import { cn } from "@/lib/utils";

export function CarePaths() {
  const paths = getCarePaths();
  const { carePaths } = homeContent;
  const [activeId, setActiveId] = useState(paths[0]?.id ?? "");

  return (
    <Section id="care-paths" className="border-t border-ink/10">
      <Container>
        <div className="grid items-end gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-aubergine">
              {carePaths.eyebrow}
            </p>
            <h2 className="mt-4 max-w-[18ch] font-sans text-display font-medium text-ink">
              {carePaths.title}
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm leading-relaxed text-ink/65 lg:col-span-5 lg:justify-self-end">
            {carePaths.description}
          </p>
        </div>

        <div className="mt-8 grid lg:mt-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <ul className="lg:col-span-7">
            {paths.map((path) => (
              <li
                key={path.id}
                className="border-t border-ink/15 last:border-b"
                onMouseEnter={() => setActiveId(path.id)}
                onFocusCapture={() => setActiveId(path.id)}
              >
                <CarePathRow path={path} />
              </li>
            ))}
          </ul>

          {paths.length > 0 ? (
            <div className="relative hidden h-full min-h-0 lg:col-span-4 lg:col-start-9 lg:block">
              {paths.map((path) => (
                <SitePhoto
                  key={path.id}
                  src={path.image.src}
                  alt={path.image.alt}
                  sizes="(min-width: 1024px) 28vw, 100vw"
                  className={cn(
                    "absolute inset-0 h-full w-full motion-safe:transition-opacity motion-safe:duration-500",
                    activeId === path.id ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}

function CarePathRow({ path }: { path: CarePath }) {
  return (
    <Link
      href={path.href}
      className="block motion-safe:transition-colors hover:bg-oat/40"
    >
      <div className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-4 py-7 md:grid-cols-[4.5rem_minmax(0,1fr)_auto] md:gap-8 md:py-8">
        <span className="font-sans text-[0.75rem] tracking-[0.18em] text-aubergine">
          {path.number}
        </span>
        <div>
          <h3 className="font-sans text-xl font-medium tracking-[-0.02em] text-ink md:text-2xl">
            {path.title}
          </h3>
          <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-ink/60">
            {path.description}
          </p>
        </div>
        <span className="hidden items-center gap-1 font-sans text-[0.75rem] uppercase tracking-[0.16em] text-ink md:inline-flex md:motion-safe:transition-transform md:group-hover:translate-x-1">
          {path.ctaLabel}
          <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}
