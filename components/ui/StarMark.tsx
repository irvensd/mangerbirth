import { cn } from "@/lib/utils";

type StarMarkProps = {
  className?: string;
};

export function StarMark({ className }: StarMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("h-3 w-3 shrink-0", className)}
    >
      <path
        d="M12 1.5 L13.15 10.85 L22.5 12 L13.15 13.15 L12 22.5 L10.85 13.15 L1.5 12 L10.85 10.85 Z"
        fill="currentColor"
      />
    </svg>
  );
}
