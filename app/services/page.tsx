import type { Metadata } from "next";
import { Cta } from "@/components/sections/Cta";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceList } from "@/components/sections/services/ServiceList";
import { WhatClientsGet } from "@/components/sections/services/WhatClientsGet";

const title = "Services | FlyHigh Freight Services";
const description =
  "Air freight, sea freight, customs clearance, warehousing, ATA Carnet and transport from FlyHigh Freight Services, Mumbai.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Services"
        title="Six freight services from one Mumbai forwarder"
        intro="Import and export freight forwarding, by air and sea. Take one service, or hand over the whole movement door to door."
        scene="3D: services overview"
      />
      <ServiceList />
      <WhatClientsGet />
      <Cta />
    </main>
  );
}
