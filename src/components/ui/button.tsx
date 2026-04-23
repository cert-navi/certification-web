import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const variants = {
  primary:
    "bg-[var(--color-accent)] text-white shadow-[0_14px_30px_rgba(13,92,182,0.22)] hover:bg-[var(--color-accent-strong)]",
  secondary:
    "bg-white text-[var(--color-ink)] ring-1 ring-[var(--color-line-strong)] hover:bg-[var(--color-surface-2)]",
  ghost:
    "bg-transparent text-[var(--color-ink)] ring-1 ring-transparent hover:bg-[var(--color-surface-2)]",
  soft:
    "bg-[var(--color-accent-soft)] text-[var(--color-accent-strong)] hover:bg-[#d9ebff]"
} as const;

const sizes = {
  sm: "h-10 rounded-2xl px-4 text-sm font-semibold",
  md: "h-11 rounded-2xl px-5 text-sm font-semibold",
  lg: "h-12 rounded-2xl px-5 text-sm font-semibold"
} as const;

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/40 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  className,
  variant = "primary",
  size = "md",
  href
}: ButtonProps & { href: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/40",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
