import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-aubergine text-ivory hover:bg-ink",
  secondary:
    "border border-ink bg-transparent text-ink hover:bg-ink hover:text-ivory",
  ghost: "bg-transparent text-ink hover:text-aubergine",
  inverse:
    "border border-ivory/70 bg-transparent text-ivory hover:bg-ivory hover:text-ink",
  light: "bg-ivory text-aubergine hover:bg-bone",
} as const;

const sizes = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-11 px-5 text-sm",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
};

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children" | "href"> & {
    href: string;
  };

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: never;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const baseClassName =
  "inline-flex items-center justify-center rounded-sm font-sans text-[0.8125rem] font-medium uppercase tracking-[0.14em] motion-safe:transition-colors motion-safe:duration-200";

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  withArrow = false,
  ...props
}: ButtonProps) {
  const classes = cn(baseClassName, variants[variant], sizes[size], className);

  const content = (
    <>
      {children}
      {withArrow ? (
        <span aria-hidden="true" className="ml-2 text-[0.95em]">
          ↗
        </span>
      ) : null}
    </>
  );

  if (isLinkProps(props)) {
    const { href, ...linkProps } = props;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = props;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}

function isLinkProps(props: Omit<ButtonProps, keyof CommonProps>): props is Omit<
  ButtonAsLink,
  keyof CommonProps
> {
  return "href" in props && typeof props.href === "string";
}
