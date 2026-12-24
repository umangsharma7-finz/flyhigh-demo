import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { linkTextClasses } from "@/components/ui/TextLink";
import { HeroPortScene } from "@/components/three/HeroPortScene";

const facts = [
  { label: "Pickup", text: "Across India, round the clock" },
  { label: "Freight", text: "By air and sea, worldwide" },
  { label: "Membership", text: "Certified IATA member" },
  { label: "ATA Carnets", text: "On the FICCI panel" },
];

export function Hero() {
  return (
    <section>
      <Container className="pt-10 sm:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h1 className="text-[2.6rem] sm:text-6xl lg:text-[4.25rem]">
              Freight forwarding from Mumbai, door to door.
            </h1>
            <p className="mt-6 max-w-[62ch] text-[1.125rem] text-soft">
              Since 2017, FlyHigh Freight Services has moved export and import
              cargo by air and sea from Sahar Cargo, Mumbai. One team picks it
              up, arranges customs at both ends and delivers it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/quote">Get a quote</Button>
              <Button href="/services" variant="secondary">
                See the services
              </Button>
            </div>
          </div>

          {/* 3D port scene (placeholder panel until it has drawn) */}
          <HeroPortScene className="aspect-[4/3] lg:aspect-[5/4]" />
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-rule pt-6 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-semibold">{fact.label}</dt>
              <dd className="mt-1 text-soft">{fact.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-soft">
          An{" "}
          <Link href="/resources/glossary#ata-carnet" className={linkTextClasses}>
            ATA Carnet
          </Link>{" "}
          is a customs document for goods that leave the country for a short time and come back.
        </p>
      </Container>
    </section>
  );
}
