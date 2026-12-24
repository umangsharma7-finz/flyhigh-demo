import { LaneGlobe } from "@/components/three/LaneGlobe";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { lanes } from "@/lib/lanes";

export function WhereWeShip() {
  return (
    <section className="mt-24 lg:mt-32">
      <Container className="grid items-center gap-8 lg:grid-cols-2">
        <LaneGlobe className="mx-auto aspect-square max-w-[520px]" />
        <div>
          <SectionHeading
            title="Out of Mumbai, to wherever the buyer is"
            intro="FlyHigh ships worldwide through a network of agents and partners. These are lanes our clients have told us about."
          />
          <ul className="mt-6 divide-y divide-line border-t border-rule">
            {lanes.map((lane) => (
              <li key={lane.title} className="py-4">
                <h3 className="text-lg">{lane.title}</h3>
                <p className="mt-1.5 text-soft">{lane.text}</p>
              </li>
            ))}
          </ul>
          <TextLink href="/routes" className="mt-6 py-2">
            See where we ship
          </TextLink>
        </div>
      </Container>
    </section>
  );
}
