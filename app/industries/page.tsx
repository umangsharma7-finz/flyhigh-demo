import { Cta } from "@/components/sections/Cta";
import { IndustryBlocks } from "@/components/sections/IndustryBlocks";
import { PageHero } from "@/components/sections/PageHero";
import { ClientMarquee } from "@/components/ui/ClientMarquee";
import { Container } from "@/components/ui/Container";
import { HeroScene } from "@/components/three/HeroScene";
import { allClients } from "@/lib/industries";
import { pageMetadata } from "@/lib/site";

const title = "Industries | FlyHigh Freight Services";
const description =
  "FlyHigh Freight Services ships for film and entertainment, engineering, chemical and pharmaceutical companies, and takes on auto parts and garments.";

export const metadata = pageMetadata({ title, description, path: "/industries" });

export default function IndustriesPage() {
  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        eyebrow="Industries"
        title="Industries we ship for"
        intro="A camera kit has to come back, a machine can't be jolted and a chemical needs its papers in order. FlyHigh ships for film, engineering, chemical and pharmaceutical companies, and takes on auto parts and garments."
        scene={<HeroScene scene="industries" />}
      />
      <section className="mt-12">
        <Container>
          {/* All 22 clients, as on the reference overview, at its 60s loop. */}
          <ClientMarquee names={allClients} />
          <div className="mt-8">
            <IndustryBlocks headingLevel="h2" />
          </div>
        </Container>
      </section>
      <Cta />
    </main>
  );
}
