import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { FaqItem } from "@/components/ui/FaqItem";
import { faqs } from "@/lib/faq";

const title = "Questions and answers | FlyHigh Freight Services";
const description =
  "Answers about FlyHigh Freight Services: air or sea, container sizes, customs, ATA Carnets, pickup hours, storage and how to get a quote.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function FaqPage() {
  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Questions" }]}
        eyebrow="Questions"
        title="Questions and answers"
        intro="What exporters and importers ask before they send a first shipment with FlyHigh."
      />
      <section>
        <Container>
          <div className="mt-10 max-w-3xl border-t border-line">
            {faqs.map((f) => (
              <FaqItem key={f.question} question={f.question} answer={f.answer} />
            ))}
          </div>
        </Container>
      </section>
      <Cta
        title="Didn't find your question?"
        text="Ask the team. Someone who handles shipments every day will answer."
      />
    </main>
  );
}
