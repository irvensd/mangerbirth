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
        unoptimized
        className={cn(
          "h-14 w-[7.75rem] object-cover object-center sm:h-16 sm:w-[8.7rem]",
          tone === "dark" && "brightness-0 invert",
        )}
      />
    </Link>
  );
}
