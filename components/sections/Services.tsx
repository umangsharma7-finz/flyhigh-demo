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
import { ServiceCard } from "@/components/ui/ServiceCard";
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
    <section id="services" className="mt-24">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="Six services that add up to one shipment"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard
              key={s.slug}
              number={String(i + 1).padStart(2, "0")}
              title={s.name}
              text={s.summary}
              illustration={illustrations[s.slug]}
              href={serviceHref(s.slug)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
