import { ClientMarquee } from "@/components/ui/ClientMarquee";
import { Container } from "@/components/ui/Container";
import { AlsoShippedCard, IndustryBlock } from "@/components/ui/IndustryBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";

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

const industries = [
  {
    label: "01 · 9 clients",
    title: "Film and entertainment",
    text: "Shoot equipment out of India and back, on an ATA Carnet.",
    clients: [
      "Viacom 18 Media Pvt Ltd",
      "Star India Ltd",
      "Panorama Studios P. Ltd",
      "Kabir Khan Films Pvt Ltd",
      "Rohit Shetty Picturez LLP",
      "Salman Khan Films",
      "Madras Talkies",
      "Chalkboard Entertainment LLP",
      "E-factor Adventures",
    ],
    linkText: "How we ship for film and entertainment",
    scene: "3D: film set",
  },
  {
    label: "02 · 8 clients",
    title: "Engineering goods",
    text: "Machinery and industrial goods, imported and exported.",
    clients: [
      "Galco Extrusions Pvt Ltd",
      "Orange Electrodes Industries",
      "Amararaja Battery",
      "Fuji Electric Consul Neowatt P. Ltd",
      "Vama Industries Ltd",
      "Shalaka Shafts Pvt Ltd",
      "AR Power Solutions India",
      "NHB Ball & Roller Ltd",
    ],
    linkText: "How we ship for engineering goods",
    scene: "3D: factory",
  },
  {
    label: "03 · 5 clients",
    title: "Chemicals and pharmaceuticals",
    text: "Regulated goods, with paperwork that has to be right first time.",
    clients: [
      "Atul Ltd",
      "Vertellus Specialties Pvt Ltd",
      "PI Industries Ltd",
      "Gem Aromatics Pvt Ltd",
      "Rajiv Plastic Industries",
    ],
    linkText: "How we ship for chemicals and pharmaceuticals",
    scene: "3D: chemical plant",
  },
];

const alsoShipped = [
  {
    title: "Auto parts",
    text: "Parts and components for exporters and importers.",
    linkText: "How we ship auto parts",
    scene: "3D: auto parts",
  },
  {
    title: "Garments and merchandise",
    text: "Seasonal goods that have to reach the shelf on a date.",
    linkText: "How we ship garments and merchandise",
    scene: "3D: garments",
  },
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
        <div className="mt-8 grid gap-5">
          {industries.map((industry, i) => (
            <IndustryBlock key={industry.title} {...industry} sceneRight={i % 2 === 1} />
          ))}
          <div className="grid gap-5 md:grid-cols-2">
            {alsoShipped.map((card) => (
              <AlsoShippedCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
