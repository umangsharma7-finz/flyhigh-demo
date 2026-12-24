import { IndustryRows } from "@/components/sections/IndustryRows";
import { ClientMarquee } from "@/components/ui/ClientMarquee";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { allClients } from "@/lib/industries";

export function Industries() {
  return (
    <section className="mt-24 lg:mt-32">
      <Container>
        <SectionHeading
          title="Film sets, factories and chemical plants"
          intro="22 companies in film, engineering and chemicals have shipped with FlyHigh."
        />
        <div className="mt-8">
          <ClientMarquee names={allClients} />
        </div>
        <div className="mt-12 lg:mt-16">
          <IndustryRows headingLevel="h3" />
        </div>
      </Container>
    </section>
  );
}
