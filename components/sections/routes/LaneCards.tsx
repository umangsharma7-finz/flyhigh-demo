import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { lanes } from "@/lib/lanes";

/** "Lanes our clients use": the homepage lanes as three cards. */
export function LaneCards() {
  return (
    <section className="mt-16">
      <Container>
        <h2 className="text-3xl sm:text-4xl">Lanes our clients use</h2>
        <ul className="mt-8 grid gap-4 lg:grid-cols-3">
          {lanes.map((lane) => (
            <li key={lane.title} className={`${cardClasses} p-6`}>
              <h3 className="text-xl">{lane.title}</h3>
              <p className="mt-2 text-soft">{lane.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
