import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-[10px] border-[1.5px] font-semibold transition-colors active:translate-y-px";

const variants = {
  primary: "border-transparent bg-blue-deep text-white hover:bg-navy",
  secondary: "border-ink bg-transparent text-ink hover:bg-ink hover:text-white",
};

const sizes = {
  md: "min-h-12 px-[22px] text-base", // 48px, hero / page buttons
  sm: "min-h-11 px-4 text-[15px]", // 44px, header button
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
