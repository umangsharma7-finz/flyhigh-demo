import { IndustryBlocks } from "@/components/sections/IndustryBlocks";
import { ClientMarquee } from "@/components/ui/ClientMarquee";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// The homepage marquee uses the 9 names from content.md (/industries shows all 22).
const marqueeNames = [
  "Kabir Khan Films Pvt Ltd",
  "Rohit Shetty Picturez LLP",
  "Madras Talkies",
  "Chalkboard Entertainment LLP",
  "Galco Extrusions Pvt Ltd",
  "Orange Electrodes Industries",
  "Shalaka Shafts Pvt Ltd",
  "AR Power Solutions India",
  "Vertellus Specialties Pvt Ltd",
];

export function Industries() {
  return (
    <section className="mt-24">
      <Container>
        <SectionHeading
          eyebrow="Who we ship for"
          title="Film sets, factories and chemical plants"
          intro="22 companies in film, engineering and chemicals have shipped with FlyHigh."
        />
        <div className="mt-8">
          <ClientMarquee names={marqueeNames} />
        </div>
        <div className="mt-8">
          <IndustryBlocks headingLevel="h3" />
        </div>
      </Container>
    </section>
  );
}
