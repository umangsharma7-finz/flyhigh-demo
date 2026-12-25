import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { GlossaryText } from "@/components/ui/GlossaryText";
import { linkTextClasses } from "@/components/ui/TextLink";
import { serviceHref, services } from "@/lib/services";

/**
 * One ruled row per service: name and "Read more" on the left, intro on the right.
 * "Read more" is the link and its ::after covers the row, so the whole row is clickable
 * while a glossary link in the intro still works.
 */
export function ServiceList() {
  return (
    <section className="mt-24">
      <Container>
        <ul className="divide-y divide-line border-t border-rule">
          {services.map((s) => (
            <li key={s.slug} className="py-2">
              <div className="group relative -mx-3 grid gap-3 rounded-xl px-3 py-6 transition-colors hover:bg-card has-[.row-link:focus-visible]:bg-card has-[.row-link:focus-visible]:outline-2 has-[.row-link:focus-visible]:outline-blue-deep md:grid-cols-[1fr_1.4fr] md:gap-10">
                <h2 className="text-2xl transition-colors group-hover:text-blue-deep">{s.name}</h2>
                <div>
                  <p className="max-w-[62ch] text-[1.125rem] text-soft">
                    <GlossaryText text={s.intro} />
                  </p>
                  <Link
                    href={serviceHref(s.slug)}
                    className={`row-link mt-3 inline-block outline-none after:absolute after:inset-0 after:rounded-xl group-hover:text-navy-ink ${linkTextClasses}`}
                  >
                    Read more<span className="sr-only"> about {s.name}</span>
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
