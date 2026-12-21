import { Container } from "@/components/ui/Container";
import { QuoteCard } from "@/components/ui/QuoteCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/testimonials";

const quotes = [testimonials.ameeth, testimonials.suchi];

export function Testimonials() {
  return (
    <section className="mt-24">
      <Container>
        <SectionHeading eyebrow="In their words" title="What two clients said" />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {quotes.map((q) => (
            <QuoteCard key={q.name} name={q.name} quote={q.quote} />
          ))}
        </div>
      </Container>
    </section>
  );
}
