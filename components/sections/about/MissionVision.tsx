import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const items = [
  {
    label: "Mission",
    text: "To be the forwarder clients stay with for years. We learn each client's business well enough that they can get on with their own work while their goods move quickly and without trouble.",
  },
  {
    label: "Vision",
    text: "To be your local partner for logistics anywhere in the world, and to keep building on the client relationships the business stands on.",
  },
];

/** Two cards with no section heading: the mission and the vision. */
export function MissionVision() {
  return (
    <section className="mt-16">
      <Container className="grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className={`${cardClasses} p-6 sm:p-8`}>
            <Eyebrow>{item.label}</Eyebrow>
            <p className="mt-3 text-lg">{item.text}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
