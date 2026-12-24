import { Container } from "@/components/ui/Container";
import { FaqItem } from "@/components/ui/FaqItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { homepageFaqs } from "@/lib/faq";

export function Faq() {
  return (
    <section className="mt-24 lg:mt-32">
      <Container>
        <SectionHeading title="Questions people ask before a first shipment" />
        <div className="mt-8 max-w-3xl border-t border-rule">
          {homepageFaqs.map((f) => (
            <FaqItem key={f.question} question={f.question} answer={f.answer} />
          ))}
        </div>
        <TextLink href="/resources/faq" className="mt-6 py-2">
          See all questions
        </TextLink>
      </Container>
    </section>
  );
}
