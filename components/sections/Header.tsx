import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const links = ["Services", "Industries", "Where we ship", "About", "Contact"];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <Container className="flex h-[76px] items-center justify-between gap-4">
        {/* Logo placeholder: wordmark instead of the reference image */}
        <Link
          href="#"
          aria-label="FlyHigh Freight Services, home"
          className="flex shrink-0 items-center font-display text-[26px] font-bold tracking-[-0.02em] text-navy"
        >
          Fly<span className="text-tan">High</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((label) => (
            <Link
              key={label}
              href="#"
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-ink hover:bg-blue-wash"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Button href="#" size="sm">
          Get a quote
        </Button>
      </Container>
    </header>
  );
}
