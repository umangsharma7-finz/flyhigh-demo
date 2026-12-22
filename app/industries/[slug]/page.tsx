import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Cta } from "@/components/sections/Cta";
import { DetailSection } from "@/components/sections/DetailSection";
import { IndustryQuote } from "@/components/sections/industry/IndustryQuote";
import { LinkCardSection } from "@/components/sections/LinkCardSection";
import { PageHero, PageHeroSkeleton } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { getIndustry, industries } from "@/lib/industries";
import { getService, serviceHref } from "@/lib/services";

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
  return {
    title,
    description: industry.intro,
    openGraph: { title, description: industry.intro },
  };
}

// Same Suspense pattern as the service pages: only <IndustryContent> awaits params.
export default function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  return (
    <main id="main">
      <Suspense fallback={<PageHeroSkeleton eyebrow="Industry" />}>
        <IndustryContent params={params} />
      </Suspense>
      <Cta />
    </main>
  );
}

async function IndustryContent({ params }: { params: PageProps<"/industries/[slug]">["params"] }) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();

  const services = industry.services.map((slug) => getService(slug)!);

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
        eyebrow="Industry"
        title={industry.name}
        intro={industry.intro}
        scene={industry.scene}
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
    </>
  );
}
