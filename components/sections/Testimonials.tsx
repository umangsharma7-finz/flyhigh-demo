import { Container } from "@/components/ui/Container";
import { ClientQuote } from "@/components/ui/ClientQuote";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/testimonials";

const quotes = [testimonials.ameeth, testimonials.suchi];

export function Testimonials() {
  return (
    <section className="mt-24 lg:mt-32">
      <Container>
        <SectionHeading title="What two clients said" />
        <div className="mt-10 grid gap-12">
          {quotes.map((q) => (
            <ClientQuote key={q.name} name={q.name} quote={q.quote} />
          ))}
        </div>
      </Container>
    </section>
  );
}
