import { IndustryScene } from "@/components/three/IndustryScene";
import { TextLink } from "@/components/ui/TextLink";
import type { Industry } from "@/lib/industries";
import { industryHref } from "@/lib/industries";

type HeadingLevel = "h2" | "h3";

type IndustryRowProps = {
  industry: Industry;
  headingLevel: HeadingLevel;
  /** Put the 3D scene on the right (desktop only). */
  sceneRight?: boolean;
};

/** A main industry: its scene beside the text and a plain list of client names. No box around it. */
export function IndustryRow({ industry, headingLevel: Heading, sceneRight = false }: IndustryRowProps) {
  const { name, summary, clients, slug, linkText, scene } = industry;
  return (
    <article className="grid items-center gap-6 lg:grid-cols-2 lg:gap-16">
      <div className={sceneRight ? "lg:order-2" : ""}>
        <IndustryScene scene={scene} className="aspect-[4/3]" />
      </div>
      <div>
        <Heading className="text-3xl sm:text-4xl">{name}</Heading>
        <p className="mt-3 max-w-[52ch] text-[1.125rem] text-soft">{summary}</p>
        <p className="mt-6 border-t border-line pt-5 font-semibold">
          {clients.length} companies have shipped with us
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] leading-snug text-soft">
          {clients.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>
        <TextLink href={industryHref(slug)} className="mt-5 py-2">
          {linkText}
        </TextLink>
      </div>
    </article>
  );
}

/** A smaller industry, half the width: scene, then text. */
export function AlsoShippedColumn({ industry, headingLevel: Heading }: Omit<IndustryRowProps, "sceneRight">) {
  const { name, summary, slug, linkText, scene } = industry;
  return (
    <article>
      <IndustryScene scene={scene} className="aspect-[4/3] sm:aspect-[16/10]" />
      <Heading className="mt-5 text-2xl">{name}</Heading>
      <p className="mt-2 text-soft">{summary}</p>
      <TextLink href={industryHref(slug)} className="mt-2 py-2">
        {linkText}
      </TextLink>
    </article>
  );
}
