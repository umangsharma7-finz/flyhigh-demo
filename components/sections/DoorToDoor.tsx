import { Container } from "@/components/ui/Container";
import { ScenePlaceholder } from "@/components/ui/ScenePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepColumn } from "@/components/ui/StepColumn";

const steps = [
  { title: "Pickup", text: "Round the clock, by closed-body truck." },
  { title: "Clearance out", text: "Export documents and customs at origin." },
  { title: "Flight or sailing", text: "Booked space, by air or by sea." },
  { title: "Clearance in", text: "Customs at the destination." },
  { title: "Delivery", text: "To the consignee's door." },
];

export function DoorToDoor() {
  return (
    <section className="mt-24">
      <Container>
        <SectionHeading
          eyebrow="Door to door"
          title="One company answerable from pickup to delivery"
          intro="A shipment goes through the five steps below, and you deal with the same team at each one."
        />
        <ScenePlaceholder
          label="3D: road with 5 steps"
          className="mt-6 aspect-[2/1] md:aspect-[16/6]"
        />
        <ol className="mt-4 grid gap-x-4 gap-y-5 sm:grid-cols-2 md:grid-cols-5">
          {steps.map((s, i) => (
            <StepColumn key={s.title} step={i + 1} title={s.title} text={s.text} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
