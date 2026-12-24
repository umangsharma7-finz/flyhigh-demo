import { AlsoShippedCard, IndustryBlock } from "@/components/ui/IndustryBlock";
import { industries, industryHref } from "@/lib/industries";

/**
 * The three big industry blocks (scene side alternating) and the two "Also shipped"
 * cards. Used by /industries only: the homepage has IndustryRows, without boxes.
 */
export function IndustryBlocks({ headingLevel }: { headingLevel: "h2" | "h3" }) {
  const featured = industries.filter((i) => i.featured);
  const alsoShipped = industries.filter((i) => !i.featured);

  return (
    <div className="grid gap-5">
      {featured.map((industry, i) => (
        <IndustryBlock
          key={industry.slug}
          title={industry.name}
          text={industry.summary}
          clients={industry.clients}
          href={industryHref(industry.slug)}
          linkText={industry.linkText}
          scene={industry.scene}
          headingLevel={headingLevel}
          sceneRight={i % 2 === 1}
        />
      ))}
      <p className="mt-6 max-w-[62ch] text-[1.125rem] text-soft">
        We also ship auto parts, garments and merchandise.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        {alsoShipped.map((industry) => (
          <AlsoShippedCard
            key={industry.slug}
            title={industry.name}
            text={industry.summary}
            href={industryHref(industry.slug)}
            linkText={industry.linkText}
            scene={industry.scene}
            headingLevel={headingLevel}
          />
        ))}
      </div>
    </div>
  );
}
