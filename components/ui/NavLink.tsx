"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  label: string;
  className: string;
  onClick?: () => void;
};

/** A main menu link that is underlined on its own page and on the pages below it. */
export function NavLink({ href, label, className, onClick }: NavLinkProps) {
  const path = usePathname();
  const current = path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined;
  return (
    <Link
      href={href}
      aria-current={current}
      onClick={onClick}
      className={`${className} ${current ? "text-blue-deep underline decoration-2 underline-offset-[6px]" : ""}`}
    >
      {label}
    </Link>
  );
}
