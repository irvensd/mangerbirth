import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/ui/Container";
import { getFooterNav, legalNav } from "@/content/navigation";
import { siteConfig } from "@/content/site-config";

export function Footer() {
  const navItems = getFooterNav();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 bg-bone">
      <Container className="py-10 md:py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-16">
          <div className="max-w-xs">
            <BrandMark />
            <p className="mt-4 text-sm leading-relaxed text-ink/65">
              Maternal care across pregnancy, birth preparation, and postpartum.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-16">
            <div>
              <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-aubergine">
                Visit
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink/80 hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-aubergine">
                Details
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {legalNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink/80 hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-ink/10 pt-5 text-[0.6875rem] tracking-[0.08em] uppercase text-ink/45">
          © {year} {siteConfig.name}
        </p>
      </Container>
    </footer>
  );
}
