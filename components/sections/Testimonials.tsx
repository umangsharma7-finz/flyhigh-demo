import { Container } from "@/components/ui/Container";
import { ClientQuote } from "@/components/ui/ClientQuote";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/testimonials";

const quotes = [testimonials.ameeth, testimonials.suchi];

/** The one full-width band in the middle of the page: a pause between the industries and the globe. */
export function Testimonials() {
  return (
    <section className="mt-24 bg-blue-wash py-16 lg:mt-32 lg:py-24">
      <Container>
        <SectionHeading title="What two clients said" />
        <div className="mt-10 grid gap-10 lg:gap-12">
          {quotes.map((q) => (
            <ClientQuote key={q.name} name={q.name} quote={q.quote} />
          ))}
        </div>
      </Container>
    </section>
  );
}
