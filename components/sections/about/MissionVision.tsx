import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

const items = [
  {
    label: "Mission",
    text: "We want to be the forwarder clients stay with for years. We learn each client's business well enough that they can get on with their own work while their goods move quickly and without trouble.",
  },
  {
    label: "Vision",
    text: "We want to be your local partner for logistics anywhere in the world, and to keep building on the client relationships the business stands on.",
  },
];

/** Two cards: the mission and the vision. */
export function MissionVision() {
  return (
    <section className="mt-16">
      <Container className="grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className={`${cardClasses} p-6 sm:p-8`}>
            <h2 className="text-2xl">{item.label}</h2>
            <p className="mt-3 text-lg">{item.text}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
