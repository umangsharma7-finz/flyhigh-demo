import Link from "next/link";
import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { linkTextClasses } from "@/components/ui/TextLink";
import { serviceHref, services } from "@/lib/services";

/** One full-width card per service: name + "Read more" | intro. */
export function ServiceList() {
  return (
    <section className="mt-16">
      <Container className="grid gap-4">
        {services.map((s) => (
          <Link
            key={s.slug}
            href={serviceHref(s.slug)}
            className={`${cardClasses} grid gap-4 p-6 sm:p-8 md:grid-cols-[1fr_1.4fr] md:items-start`}
          >
            <div>
              <h2 className="text-2xl sm:text-3xl">{s.name}</h2>
              <span className={`mt-3 inline-block ${linkTextClasses}`}>Read more</span>
            </div>
            <p className="text-soft">{s.intro}</p>
          </Link>
        ))}
      </Container>
    </section>
  );
}
