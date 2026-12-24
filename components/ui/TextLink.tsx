import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** The underlined blue link look, for a <span> inside a larger link (e.g. "Read more" in a card). */
export const linkTextClasses =
  "font-semibold text-blue-deep underline decoration-[1.5px] underline-offset-[3px] hover:text-navy-ink";

/** Underlined blue link, e.g. "How we ship for…". */
export function TextLink({ href, children, className = "" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center ${linkTextClasses} ${className}`}
    >
      {children}
    </Link>
  );
}
