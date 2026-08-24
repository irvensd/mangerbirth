import { NavLink } from "@/components/layout/NavLink";
import { BrandMark } from "@/components/layout/BrandMark";
import { MobileNav } from "@/components/layout/MobileNav";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import {
  getPrimaryNav,
  primaryCta,
  type NavItem,
} from "@/content/navigation";
import { cn } from "@/lib/utils";

type HeaderProps = {
  navItems?: NavItem[];
  cta?: NavItem;
  variant?: "light" | "dark";
};

export function Header({
  navItems = getPrimaryNav(),
  cta = primaryCta,
  variant = "light",
}: HeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b",
        variant === "dark"
          ? "border-ivory/15 bg-ink"
          : "border-ink/10 bg-bone",
      )}
    >
      <Container className="relative z-50 flex h-20 items-center justify-between gap-8">
        <BrandMark tone={variant} priority />

        <nav
          className="hidden flex-1 items-center lg:flex"
          aria-label="Primary"
        >
          <div className="flex flex-1 items-center justify-center gap-10">
            {navItems.map((item) => (
              <NavLink key={item.href} href={item.href} variant={variant}>
                {item.label}
              </NavLink>
            ))}
          </div>
          <TextLink href={cta.href} tone={variant === "dark" ? "dark" : "light"}>
            {cta.label}
          </TextLink>
        </nav>

        <MobileNav items={navItems} cta={cta} tone={variant} />
      </Container>
    </header>
  );
}
