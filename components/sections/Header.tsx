import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { NavLink } from "@/components/ui/NavLink";
import { ThemeSwitch } from "@/components/ui/ThemeSwitch";

const links = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Where we ship", href: "/routes" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur">
      <Container className="flex h-[76px] items-center justify-between gap-3 sm:gap-4">
        {/* Logo placeholder: wordmark instead of the reference image */}
        <Link
          href="/"
          aria-label="FlyHigh Freight Services, home"
          className="flex min-h-11 shrink-0 items-center font-display text-[26px] font-bold tracking-[-0.02em] text-navy-ink"
        >
          Fly<span className="text-tan">High</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map(({ label, href }) => (
            <NavLink
              key={label}
              href={href}
              label={label}
              className="rounded-lg px-3 py-3 text-[15px] font-medium hover:bg-blue-wash"
            />
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeSwitch />
          <Button href="/quote" size="sm" className="max-sm:px-3">
            Get a quote
          </Button>
          <MobileMenu links={links} />
        </div>
      </Container>
    </header>
  );
}
