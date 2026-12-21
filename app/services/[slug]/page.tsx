import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Cta } from "@/components/sections/Cta";
import { DetailSection } from "@/components/sections/DetailSection";
import { LinkCardSection } from "@/components/sections/LinkCardSection";
import { PageHeroSkeleton } from "@/components/sections/PageHero";
import { OtherServices } from "@/components/sections/service/OtherServices";
import { ServiceHero } from "@/components/sections/service/ServiceHero";
import { WhatToSend } from "@/components/sections/service/WhatToSend";
import { TickList } from "@/components/ui/TickList";
import { getIndustry, industryHref } from "@/lib/industries";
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
      <Suspense fallback={<PageHeroSkeleton eyebrow="Service" />}>
        <ServiceContent params={params} />
      </Suspense>
      <Cta />
    </main>
  );
}

async function ServiceContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const usedBy = service.usedBy.map((slug) => getIndustry(slug)!);

  return (
    <>
      <ServiceHero service={service} />
      <DetailSection
        title="How it works"
        paragraphs={service.howItWorks}
        aside={{ title: "What is covered", content: <TickList items={service.covered} className="mt-4" /> }}
      />
      <WhatToSend items={service.sendUs} />
      <LinkCardSection
        title="Who uses it"
        items={usedBy.map((i) => ({ href: industryHref(i.slug), title: i.name, text: i.summary }))}
      />
      <OtherServices current={service.slug} />
    </>
  );
}
