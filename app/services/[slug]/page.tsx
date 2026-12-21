import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Cta } from "@/components/sections/Cta";
import { HowItWorks } from "@/components/sections/service/HowItWorks";
import { OtherServices } from "@/components/sections/service/OtherServices";
import { ServiceHero, ServiceHeroSkeleton } from "@/components/sections/service/ServiceHero";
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

/*
 * cacheComponents is on, so `params` is URL data. Reading it at the top of the page
 * would tie the shared navigation shell to one URL. Instead the page passes the
 * promise down and only <ServiceContent> awaits it, inside <Suspense>.
 * generateStaticParams still prerenders all 6 pages in full, so the fallback is only
 * a brief stand-in during a client navigation.
 */
export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <main id="main">
      <Suspense fallback={<ServiceHeroSkeleton />}>
        <ServiceContent params={params} />
      </Suspense>
      <Cta />
    </main>
  );
}

async function ServiceContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <>
      <ServiceHero service={service} />
      <HowItWorks service={service} />
      <WhatToSend items={service.sendUs} />
      <WhoUsesIt usedBy={service.usedBy} />
      <OtherServices current={service.slug} />
    </>
  );
}
