import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  tone?: "light" | "dark";
  priority?: boolean;
};

export function BrandMark({
  className,
  tone = "light",
  priority = false,
}: BrandMarkProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, home`}
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src={siteConfig.logo.src}
        alt=""
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
        priority={priority}
        sizes="180px"
        className={cn(
          "h-10 w-auto max-w-[10.5rem] object-contain object-left sm:h-11 sm:max-w-[12rem]",
          tone === "dark" && "brightness-0 invert",
        )}
      />
    </Link>
  );
}
