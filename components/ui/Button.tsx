import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "white" | "outline-light";
  size?: "md" | "sm";
  className?: string;
  /** Opens in a new tab (WhatsApp, Google Maps). */
  external?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-[10px] border-[1.5px] font-semibold transition-colors active:translate-y-px";

const variants = {
  primary: "border-transparent bg-action text-white hover:bg-action-hover",
  secondary: "border-ink bg-transparent text-ink hover:bg-ink hover:text-card",
  // For dark (navy) backgrounds:
  // White in both themes, so its hover is a fixed pale blue.
  white: "border-transparent bg-white text-navy hover:bg-[#e4f2fb]",
  "outline-light": "border-white/40 bg-transparent text-white hover:bg-white/10",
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
  external = false,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
