import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cta } from "@/components/sections/Cta";
import { DetailSection } from "@/components/sections/DetailSection";
import { RelatedLinks } from "@/components/sections/service/RelatedLinks";
import { ServiceHero } from "@/components/sections/service/ServiceHero";
import { WhatToSend } from "@/components/sections/service/WhatToSend";
import { TickList } from "@/components/ui/TickList";
import { plainText } from "@/lib/glossary";
import { getService, quoteHref, serviceHref, services, serviceWhatsappHref } from "@/lib/services";
import { pageMetadata } from "@/lib/site";

export const ensureStatic = "navigation";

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
  return pageMetadata({ title, description: plainText(service.intro), path: serviceHref(service.slug) });
}

/*
 * Every slug is listed in generateStaticParams and ensureStatic = "navigation" makes
 * the whole route static, so the page can await params directly: each page is
 * prerendered in full at build time (h1 and text in the HTML, no Suspense swap).
 * An unknown slug is rendered on its first request before anything is sent, so
 * notFound() gives a real 404 status straight away.
 */
export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <main id="main">
      <ServiceHero service={service} />
      <DetailSection
        className="mt-24"
        title="How it works"
        gridClassName="gap-x-16 lg:grid-cols-[1.2fr_1fr]"
        plainAside
        paragraphs={service.howItWorks}
        aside={{ title: "What is covered", content: <TickList items={service.covered} className="mt-4" /> }}
      />
      <WhatToSend service={service} />
      <RelatedLinks service={service} />
      <Cta quoteHref={quoteHref(service)} whatsappHref={serviceWhatsappHref(service)} />
    </main>
  );
}
