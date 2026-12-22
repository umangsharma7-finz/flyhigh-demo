import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FactorCard } from "@/components/ui/FactorCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const factors = [
  { title: "Urgency", text: "How much time there is before the goods must arrive." },
  { title: "The product", text: "What is being shipped, and how it has to be handled." },
  { title: "Place of delivery", text: "Where it is going, and what reaches that place." },
  { title: "Budget", text: "What the shipment can afford to spend on freight." },
];

export function AirOrSea() {
  return (
    <section className="mt-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Air or sea"
            title="Four things decide how your cargo travels"
            intro="We ask about these before we quote, then suggest the mode that fits."
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/services/air" variant="secondary">
              Air freight
            </Button>
            <Button href="/services/sea" variant="secondary">
              Sea freight
            </Button>
          </div>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {factors.map((f, i) => (
            <FactorCard
              key={f.title}
              number={String(i + 1).padStart(2, "0")}
              title={f.title}
              text={f.text}
            />
          ))}
        </ol>
      </Container>
    </section>
  );
}
