import { IndustryBlocks } from "@/components/sections/IndustryBlocks";
import { ClientMarquee } from "@/components/ui/ClientMarquee";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { allClients } from "@/lib/industries";

// The homepage marquee uses the 9 names from content.md (/industries shows all 22).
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
          <ClientMarquee names={allClients} />
        </div>
        <div className="mt-8">
          <IndustryBlocks headingLevel="h3" />
        </div>
      </Container>
    </section>
  );
}
