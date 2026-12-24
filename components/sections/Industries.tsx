import { IndustryRows } from "@/components/sections/IndustryRows";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Industries() {
  return (
    <section className="mt-24 lg:mt-32">
      <Container>
        <SectionHeading
          title="Film sets, factories and chemical plants"
          intro="22 companies in film, engineering and chemicals have shipped with FlyHigh."
        />
        <div className="mt-10 lg:mt-12">
          <IndustryRows headingLevel="h3" />
        </div>
      </Container>
    </section>
  );
}
