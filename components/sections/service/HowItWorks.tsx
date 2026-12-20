import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { TickList } from "@/components/ui/TickList";
import type { Service } from "@/lib/services";

/** "How it works" paragraphs beside the "What is covered" card. */
export function HowItWorks({ service }: { service: Service }) {
  return (
    <section className="mt-16">
      <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-3xl sm:text-4xl">How it works</h2>
          {service.howItWorks.map((para) => (
            <p key={para} className="mt-5 max-w-[65ch] text-lg text-soft">
              {para}
            </p>
          ))}
        </div>
        <div className={`${cardClasses} p-6 sm:p-8`}>
          <h2 className="text-2xl">What is covered</h2>
          <TickList items={service.covered} className="mt-4" />
        </div>
      </Container>
    </section>
  );
}
