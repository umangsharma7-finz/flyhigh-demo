import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cta } from "@/components/sections/Cta";
import { HowItWorks } from "@/components/sections/service/HowItWorks";
import { OtherServices } from "@/components/sections/service/OtherServices";
import { ServiceHero } from "@/components/sections/service/ServiceHero";
import { WhatToSend } from "@/components/sections/service/WhatToSend";
import { WhoUsesIt } from "@/components/sections/service/WhoUsesIt";
import { getService, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  // Same pattern as the reference: "<Service> from Mumbai | FlyHigh Freight Services",
  // with the hero intro as the description.
  const title = `${service.name} from Mumbai | FlyHigh Freight Services`;
  return {
    title,
    description: service.intro,
    openGraph: { title, description: service.intro },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <main id="main">
      <ServiceHero service={service} />
      <HowItWorks service={service} />
      <WhatToSend items={service.sendUs} />
      <WhoUsesIt usedBy={service.usedBy} />
      <OtherServices current={service.slug} />
      <Cta />
    </main>
  );
}
