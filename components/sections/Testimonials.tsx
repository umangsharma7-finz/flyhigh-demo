import { Container } from "@/components/ui/Container";
import { QuoteCard } from "@/components/ui/QuoteCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const quotes = [
  {
    name: "Ameeth Deshpande",
    quote:
      "We wanted to import India's 1st fastest polymer machine from China which was absolutely delicate to handle to keep the machine precision intact. We approached, Mr. Warris Sayed from Fly High Freight Services into the category of International Logistics and the way they handled the entire shipment for door to door delivery was seamless and painless. We are absolutely thankful and happy with the way they handle the business.",
  },
  {
    name: "Suchi Agrawal",
    quote:
      "Warris is exceptional at his work! He and his team efficiently manage logistics from India to our Ajman office, handling customs fees and coordinating every detail seamlessly. Their expertise ensures smooth transactions every time",
  },
];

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
