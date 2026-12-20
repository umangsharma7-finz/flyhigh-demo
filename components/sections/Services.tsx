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

const services = [
  {
    title: "Air freight",
    text: "Space on most airlines, booked from Mumbai's cargo complex.",
    illustration: <PlaneIllustration />,
  },
  {
    title: "Sea freight",
    text: "20 and 40 foot containers, part loads, break bulk and special equipment.",
    illustration: <ShipIllustration />,
  },
  {
    title: "Customs clearance",
    text: "Documents, examination and brokers for imports and exports.",
    illustration: <CustomsIllustration />,
  },
  {
    title: "Warehousing",
    text: "Insured storage, space at inland depots, and temperature-controlled rooms.",
    illustration: <WarehouseIllustration />,
  },
  {
    title: "ATA Carnet",
    text: "Film, event and exhibition equipment out of India and back on one document.",
    illustration: <CarnetIllustration />,
  },
  {
    title: "Transport",
    text: "Our own closed-body trucks, with pickup round the clock.",
    illustration: <TruckIllustration />,
  },
];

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
              key={s.title}
              number={String(i + 1).padStart(2, "0")}
              title={s.title}
              text={s.text}
              illustration={s.illustration}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
