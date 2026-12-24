import { AlsoShippedColumn, IndustryRow } from "@/components/ui/IndustryRow";
import { industries } from "@/lib/industries";

/** The three main industries (scene side alternating), then the two smaller ones under a rule. */
export function IndustryRows({ headingLevel }: { headingLevel: "h2" | "h3" }) {
  const featured = industries.filter((i) => i.featured);
  const alsoShipped = industries.filter((i) => !i.featured);

  return (
    <>
      <div className="grid gap-12 lg:gap-20">
        {featured.map((industry, i) => (
          <IndustryRow
            key={industry.slug}
            industry={industry}
            headingLevel={headingLevel}
            sceneRight={i % 2 === 1}
          />
        ))}
      </div>
      <div className="mt-16 border-t border-line pt-8 lg:mt-20">
        <p className="text-[1.125rem] text-soft">We also ship auto parts, garments and merchandise.</p>
        <div className="mt-6 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {alsoShipped.map((industry) => (
            <AlsoShippedColumn key={industry.slug} industry={industry} headingLevel={headingLevel} />
          ))}
        </div>
      </div>
    </>
  );
}
