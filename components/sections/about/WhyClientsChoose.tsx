import Link from "next/link";
import type { ReactNode } from "react";
import {
  EndToEndIllustration,
  GlobeIllustration,
  ParcelIllustration,
  ShieldIllustration,
} from "@/components/illustrations/AboutIllustrations";
import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { linkTextClasses } from "@/components/ui/TextLink";

const reasons: { title: string; text: string; art: ReactNode }[] = [
  {
    title: "Fast worldwide delivery",
    text: "Delivered to your door, factory or warehouse, in Africa, Europe or anywhere else you name.",
    art: <GlobeIllustration />,
  },
  {
    title: "End-to-end",
    text: "More than one mode of transport on a job, from origin to destination.",
    art: <EndToEndIllustration />,
  },
  {
    title: "Safety and compliance",
    text: "Trained people handle every package, so it travels and arrives safe.",
    art: <ShieldIllustration />,
  },
  {
    title: "Customer satisfaction",
    text: "Cost-effective service, done with care. It's one of the main reasons the business has grown.",
    art: <ParcelIllustration />,
  },
];

export function WhyClientsChoose() {
  return (
    <section className="mt-16">
      <Container>
        <h2 className="text-3xl sm:text-4xl">Why clients choose FlyHigh</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {reasons.map((r) => (
            <div
              key={r.title}
              className={`${cardClasses} grid items-center gap-5 p-4 sm:grid-cols-[150px_1fr] sm:p-5`}
            >
              {r.art}
              <div>
                <h3 className="text-xl">{r.title}</h3>
                <p className="mt-2 text-soft">{r.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-soft">
          FlyHigh is a certified member of IATA, and is on the panel of FICCI for obtaining ATA
          Carnets.{" "}
          <Link href="/services/carnet" className={linkTextClasses}>
            Read about ATA Carnet shipments
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
