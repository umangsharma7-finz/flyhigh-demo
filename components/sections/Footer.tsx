import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ScenePlaceholder } from "@/components/ui/ScenePlaceholder";
import { industries, industryHref } from "@/lib/industries";
import { serviceHref, services } from "@/lib/services";

type FooterLink = { label: string; href: string };

const serviceLinks: FooterLink[] = services.map((s) => ({ label: s.name, href: serviceHref(s.slug) }));
const industryLinks: FooterLink[] = industries.map((i) => ({ label: i.name, href: industryHref(i.slug) }));

// Pages that don't exist yet point to "#".
const toHash = (labels: string[]): FooterLink[] => labels.map((label) => ({ label, href: "#" }));

const columns = [
  { title: "Services", links: serviceLinks },
  { title: "Industries", links: industryLinks },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Where we ship", href: "/routes" },
      { label: "Track a shipment", href: "/track" },
      ...toHash(["Questions", "Glossary"]),
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24">
      {/* "Everything we do" band */}
      <section aria-labelledby="everything" className="bg-gradient-to-b from-paper to-blue-wash pt-16">
        <Container>
          <Eyebrow>Everything we do</Eyebrow>
          <h2 id="everything" className="mt-3 max-w-3xl text-3xl sm:text-5xl">
            One forwarder for the airport, the port and the road between
          </h2>
          <p className="mt-5 max-w-[62ch] text-[1.125rem] text-soft">
            Air, sea, customs, warehousing, carnets and transport, run by one team out of Sahar Cargo.
          </p>
          {/* Mobile only: from md up the reference shows these as pins on its 3D scene. */}
          <ul className="mt-6 flex flex-wrap gap-2 md:hidden">
            {serviceLinks.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-full border border-ink/25 bg-white px-4 text-[15px] font-semibold hover:border-ink"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
        <div className="mx-auto max-w-[1500px] px-2">
          <ScenePlaceholder
            label="3D: footer scene"
            className="aspect-[3/2] sm:aspect-video lg:aspect-[16/7]"
          />
        </div>
      </section>

      <div className="bg-navy text-white">
        <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-bold">FlyHigh Freight Services</p>
            <p className="mt-3 max-w-xs text-white/75">
              Freight forwarding from Mumbai since 2017. Air, sea, customs, warehousing and transport.
            </p>
            <address className="mt-5 leading-7 not-italic text-white/85">
              Arjun House, Sahar Cargo
              <br />
              Andheri East, Mumbai 400099
            </address>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <Eyebrow className="text-white/60!">{col.title}</Eyebrow>
              <ul className="mt-3">
                {col.links.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="flex min-h-10 items-center text-white/85 hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </Container>

        <div className="border-t border-white/15">
          <Container className="flex flex-col gap-3 py-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
            <p>© 2026 FlyHigh Freight Services</p>
            <p className="flex flex-wrap gap-x-5 gap-y-2">
              <a href="tel:+919322627766" className="py-3 hover:text-white">+91 93226 27766</a>
              <a href="mailto:flyhighfreightservices@gmail.com" className="py-3 break-all hover:text-white">
                flyhighfreightservices@gmail.com
              </a>
              <Link href="#" className="py-3 hover:text-white">Privacy</Link>
              <Link href="#" className="py-3 hover:text-white">Terms</Link>
            </p>
          </Container>
        </div>
      </div>
    </footer>
  );
}
