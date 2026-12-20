import { Container } from "@/components/ui/Container";
import { ScenePlaceholder } from "@/components/ui/ScenePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

const lanes = [
  {
    title: "China to India",
    text: "Imports of machinery, door to door. One was a polymer machine for a client in engineering.",
  },
  {
    title: "India to Ajman, UAE",
    text: "Regular export logistics for a client's Ajman office, with customs fees handled.",
  },
  {
    title: "Africa, the Gulf and Europe",
    text: "Air and sea freight to inland locations in these regions is a speciality.",
  },
];

export function WhereWeShip() {
  return (
    <section className="mt-24">
      <Container className="grid items-center gap-8 lg:grid-cols-2">
        <ScenePlaceholder
          label="3D: globe"
          className="mx-auto aspect-square max-w-[520px]"
        />
        <div>
          <SectionHeading
            eyebrow="Where we ship"
            title="Out of Mumbai, to wherever the buyer is"
            intro="FlyHigh ships worldwide through a network of agents and partners. These are lanes our clients have told us about."
          />
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {lanes.map((lane) => (
              <li key={lane.title} className="py-4">
                <p className="font-display text-lg font-bold">{lane.title}</p>
                <p className="text-soft">{lane.text}</p>
              </li>
            ))}
          </ul>
          <TextLink href="#" className="mt-6 inline-block py-2">
            See where we ship
          </TextLink>
        </div>
      </Container>
    </section>
  );
}
