import { DoorToDoorScene } from "@/components/three/DoorToDoorScene";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepColumn } from "@/components/ui/StepColumn";

const steps = [
  { title: "Pickup", text: "We collect round the clock in a closed-body truck." },
  { title: "Clearance out", text: "We prepare the documents and arrange export customs." },
  { title: "Flight or sailing", text: "Your cargo flies or sails in space we've booked." },
  { title: "Clearance in", text: "We arrange it, and our partners clear customs at the destination." },
  { title: "Delivery", text: "Your goods arrive at the buyer's door." },
];

export function DoorToDoor() {
  return (
    <section className="mt-24 lg:mt-32">
      <Container>
        <SectionHeading
          title="One company answerable from pickup to delivery"
          intro="A shipment goes through the five steps below, and you deal with the same team at each one."
        />
        <DoorToDoorScene className="mt-6 aspect-[2/1] md:aspect-[16/6]" />
        <ol className="relative mt-4 grid gap-x-4 gap-y-5 sm:grid-cols-2 md:-mt-2 md:grid-cols-5 lg:-mt-8">
          {steps.map((s, i) => (
            <StepColumn key={s.title} step={i + 1} title={s.title} text={s.text} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
