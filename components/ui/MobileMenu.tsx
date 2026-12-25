"use client";

import { useEffect, useRef, useState } from "react";
import { NavLink } from "@/components/ui/NavLink";

type MobileMenuProps = {
  links: { label: string; href: string }[];
};

/** Hamburger + dropdown menu, shown below the lg breakpoint (1024px). */
export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    // Lock page scroll while the menu is open.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={wrapperRef} className="relative lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-line"
      >
        <span aria-hidden="true" className="relative block h-3.5 w-5">
          <span className="absolute inset-x-0 top-0 h-0.5 bg-ink" />
          <span className="absolute inset-x-0 top-1.5 h-0.5 bg-ink" />
          <span className="absolute inset-x-0 top-3 h-0.5 bg-ink" />
        </span>
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Menu"
          className="absolute top-[54px] right-0 w-[min(280px,calc(100vw-40px))] rounded-2xl border border-line bg-card p-2 shadow-xl"
        >
          {links.map(({ label, href }) => (
            <NavLink
              key={label}
              href={href}
              label={label}
              onClick={close}
              className="flex min-h-12 items-center rounded-lg px-4 text-base font-medium hover:bg-blue-wash"
            />
          ))}
          <a
            href="tel:+919322627766"
            onClick={close}
            className="flex min-h-12 items-center rounded-lg px-4 font-mono text-sm hover:bg-blue-wash"
          >
            +91 93226 27766
          </a>
        </nav>
      )}
    </div>
  );
}
