import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cta } from "@/components/sections/Cta";
import { DetailSection } from "@/components/sections/DetailSection";
import { IndustryQuote } from "@/components/sections/industry/IndustryQuote";
import { LinkCardSection } from "@/components/sections/LinkCardSection";
import { PageHero } from "@/components/sections/PageHero";
import { IndustryScene } from "@/components/three/IndustryScene";
import { Button } from "@/components/ui/Button";
import { getIndustry, industries, industryHref } from "@/lib/industries";
import { getService, serviceHref } from "@/lib/services";
import { pageMetadata } from "@/lib/site";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const industry = getIndustry((await params).slug);
  if (!industry) return {};
  // Reference pattern: "Freight forwarding for <industry, lower case> | FlyHigh Freight Services",
  // with the hero intro as the description.
  const title = `Freight forwarding for ${industry.name.toLowerCase()} | FlyHigh Freight Services`;
  return pageMetadata({ title, description: industry.intro, path: industryHref(industry.slug) });
}

/*
 * Every slug is listed in generateStaticParams and ensureStatic = "navigation" makes
 * the whole route static, so the page can await params directly: each page is
 * prerendered in full at build time (h1 and text in the HTML, no Suspense swap).
 * An unknown slug is rendered on its first request before anything is sent, so
 * notFound() gives a real 404 status straight away.
 */
export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();

  const services = industry.services.map((slug) => getService(slug)!);

  return (
    <main id="main">
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
        eyebrow="Industry"
        title={industry.name}
        intro={industry.intro}
        scene={<IndustryScene scene={industry.scene} className="aspect-[4/3]" />}
        actions={<Button href="/quote">Get a quote</Button>}
        actionsClassName=""
      />
      <DetailSection
        title="How we handle it"
        paragraphs={industry.howWeHandleIt}
        aside={
          industry.clients.length > 0
            ? {
                title: "Clients in this industry",
                content: (
                  <ul className="mt-4 divide-y divide-line">
                    {industry.clients.map((name) => (
                      <li key={name} className="py-2.5">
                        {name}
                      </li>
                    ))}
                  </ul>
                ),
              }
            : undefined
        }
      />
      {industry.quote && <IndustryQuote quote={industry.quote} />}
      <LinkCardSection
        title="Services this cargo uses"
        items={services.map((s) => ({ href: serviceHref(s.slug), title: s.name, text: s.summary }))}
      />
      <Cta />
    </main>
  );
}
