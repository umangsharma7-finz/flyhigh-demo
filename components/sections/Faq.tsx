import { Container } from "@/components/ui/Container";
import { FaqItem } from "@/components/ui/FaqItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

// TODO: placeholder answers, written from facts elsewhere on the page.
// Replace with the real answers once we have them.
const faqs = [
  {
    question: "What does FlyHigh Freight Services do?",
    answer: "Freight forwarding from Mumbai: air and sea freight, customs clearance, warehousing, ATA Carnets and transport.",
  },
  {
    question: "Where is the office?",
    answer: "Arjun House, Sahar Cargo, Andheri East, Mumbai 400099.",
  },
  {
    question: "Do you handle both imports and exports?",
    answer: "Yes. We move export and import cargo, with customs clearance at both ends.",
  },
  {
    question: "How do I choose between air and sea?",
    answer: "Urgency, the product, the place of delivery and the budget decide it. We ask about these, then suggest a mode.",
  },
  {
    question: "Which container sizes do you offer?",
    answer: "20 and 40 foot containers, part loads, break bulk and special equipment.",
  },
  {
    question: "Can you collect cargo at night or on a holiday?",
    answer: "Yes. Pickup runs round the clock, in our own closed-body trucks.",
  },
];

export function Faq() {
  return (
    <section className="mt-24">
      <Container>
        <SectionHeading eyebrow="Questions" title="Asked before a first shipment" />
        <div className="mt-8 max-w-3xl border-t border-line">
          {faqs.map((f) => (
            <FaqItem key={f.question} question={f.question} answer={f.answer} />
          ))}
        </div>
        <TextLink href="#" className="mt-6 inline-block py-2">
          See all questions
        </TextLink>
      </Container>
    </section>
  );
}
