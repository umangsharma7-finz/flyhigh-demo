import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

const factors = [
  { title: "Urgency", text: "How much time there is before the goods must arrive." },
  { title: "The product", text: "What is being shipped, and how it has to be handled." },
  { title: "Place of delivery", text: "Where it is going, and what reaches that place." },
  { title: "Budget", text: "What the shipment can afford to spend on freight." },
];

export function AirOrSea() {
  return (
    <section className="mt-24 lg:mt-32">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            title="Four things decide how your cargo travels"
            intro="We ask about these before we quote, then suggest the mode that fits."
          />
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/quote">Get a quote</Button>
            <TextLink href="/services/air">Air freight</TextLink>
            <TextLink href="/services/sea">Sea freight</TextLink>
          </div>
        </div>
        <ul className="grid content-start gap-x-8 border-t border-rule sm:grid-cols-2">
          {factors.map((f) => (
            <li key={f.title} className="border-t border-line py-6 first:border-t-0 sm:nth-2:border-t-0">
              <h3 className="text-lg">{f.title}</h3>
              <p className="mt-2 text-soft">{f.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
