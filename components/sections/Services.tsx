import type { ReactNode } from "react";
import {
  CarnetIllustration,
  CustomsIllustration,
  PlaneIllustration,
  ShipIllustration,
  TruckIllustration,
  WarehouseIllustration,
} from "@/components/illustrations/ServiceIllustrations";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceRow } from "@/components/ui/ServiceRow";
import { serviceHref, services } from "@/lib/services";

const illustrations: Record<string, ReactNode> = {
  air: <PlaneIllustration />,
  sea: <ShipIllustration />,
  customs: <CustomsIllustration />,
  warehouse: <WarehouseIllustration />,
  carnet: <CarnetIllustration />,
  road: <TruckIllustration />,
};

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
              illustration={illustrations[s.slug]}
              href={serviceHref(s.slug)}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
