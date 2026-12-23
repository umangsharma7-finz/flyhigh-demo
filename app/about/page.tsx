import { MissionVision } from "@/components/sections/about/MissionVision";
import { WhyClientsChoose } from "@/components/sections/about/WhyClientsChoose";
import { Cta } from "@/components/sections/Cta";
import { DetailSection } from "@/components/sections/DetailSection";
import { PageHero } from "@/components/sections/PageHero";
import { cardClasses } from "@/components/ui/Card";
import { Portrait } from "@/components/ui/Portrait";
import { HeroScene } from "@/components/three/HeroScene";
import { pageMetadata } from "@/lib/site";

const title = "About | FlyHigh Freight Services";
const description =
  "FlyHigh Freight Services was formed in 2017 in Mumbai. It offers exporters and importers a single window for their supply chain, by air and by sea.";

export const metadata = pageMetadata({ title, description, path: "/about" });

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="Since 2017"
        title="A Mumbai forwarder with partners around the world"
        intro="Formed in 2017, FlyHigh gives exporters and importers one window for the whole supply chain, by air and by sea."
        scene={<HeroScene scene="about" />}
      />
      <DetailSection
        title="What we do"
        paragraphs={[
          "FlyHigh's work is getting a company's products to its buyers faster and at a lower cost. We ship by air and by sea worldwide through agents and partners, and inland locations in Africa, the Gulf and Europe are a speciality.",
          "The office is at Sahar Cargo in Andheri East, next to Mumbai's air cargo complex. Operations run round the clock. We work across India and count among the faster growing logistics companies in the country.",
          "We find out what you need first, then suggest the option that saves the most time. Work starts as soon as the requirement is clear.",
        ]}
        side={
          <div className={`${cardClasses} self-start overflow-hidden`}>
            <Portrait
              caption={
                <div>
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">Warris Sayed</p>
                  <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#e6cf9c]">
                    Runs FlyHigh Freight Services
                  </p>
                </div>
              }
            />
          </div>
        }
      />
      <MissionVision />
      <WhyClientsChoose />
      <Cta />
    </main>
  );
}
