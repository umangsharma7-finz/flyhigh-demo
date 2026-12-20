import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** Underlined blue link, e.g. "How we ship for…". */
export function TextLink({ href, children, className = "" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center font-semibold text-blue-deep underline decoration-[1.5px] underline-offset-[3px] hover:text-navy ${className}`}
    >
      {children}
    </Link>
  );
}
