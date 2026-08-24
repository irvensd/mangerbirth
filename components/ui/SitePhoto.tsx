import Image from "next/image";
import { cn } from "@/lib/utils";

type SitePhotoProps = {
  src?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function SitePhoto({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: SitePhotoProps) {
  const hasImage = Boolean(src);

  return (
    <div
      className={cn("relative overflow-hidden bg-oat", className)}
      {...(hasImage ? {} : { role: "img", "aria-label": alt })}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : null}
    </div>
  );
}
