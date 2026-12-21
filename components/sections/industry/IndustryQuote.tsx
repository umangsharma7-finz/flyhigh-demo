import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import type { Testimonial } from "@/lib/testimonials";

/** A single client quote on an industry page (only engineering has one). */
export function IndustryQuote({ quote }: { quote: Testimonial }) {
  return (
    <section className="mt-16">
      <Container>
        <figure className={`${cardClasses} p-6 sm:p-10`}>
          <blockquote className="max-w-[70ch] text-lg leading-8">“{quote.quote}”</blockquote>
          <figcaption className="mt-5 font-display text-lg font-bold">{quote.name}</figcaption>
        </figure>
      </Container>
    </section>
  );
}
