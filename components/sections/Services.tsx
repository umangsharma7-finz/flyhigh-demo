import { serviceIllustrations } from "@/components/illustrations/ServiceIllustrations";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceRow } from "@/components/ui/ServiceRow";
import { serviceHref, services } from "@/lib/services";

export function Services() {
  return (
    <section id="services" className="mt-24 lg:mt-32">
      <Container>
        <SectionHeading title="Six services that add up to one shipment" />
        <ul className="mt-10 grid gap-x-12 border-t border-rule lg:grid-cols-2">
          {services.map((s) => (
            <ServiceRow
              key={s.slug}
              title={s.name}
              text={s.summary}
              illustration={serviceIllustrations[s.slug]}
              href={serviceHref(s.slug)}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
