import { IndustryScene } from "@/components/three/IndustryScene";
import { ClientChip } from "@/components/ui/ClientChip";
import { TextLink } from "@/components/ui/TextLink";
import type { IndustrySceneKey } from "@/lib/industries";

/** Soft blue fade behind a scene. */
const SCENE_BACKGROUND = "bg-[linear-gradient(160deg,var(--color-blue-wash),var(--color-paper)_70%)]";

/** Block titles are h3 on the homepage (under the section h2) and h2 on /industries. */
type HeadingLevel = "h2" | "h3";

type IndustryBlockProps = {
  label: string;
  title: string;
  text: string;
  clients: string[];
  href: string;
  linkText: string;
  scene: IndustrySceneKey;
  headingLevel?: HeadingLevel;
  /** Put the 3D scene on the right (desktop only). */
  sceneRight?: boolean;
};

export function IndustryBlock({
  label,
  title,
  text,
  clients,
  href,
  linkText,
  scene,
  headingLevel: Heading = "h3",
  sceneRight = false,
}: IndustryBlockProps) {
  return (
    <article className="grid overflow-hidden rounded-[20px] border border-line bg-white lg:grid-cols-[1.05fr_1fr]">
      <div className={`relative lg:min-h-[420px] ${SCENE_BACKGROUND} ${sceneRight ? "lg:order-2" : ""}`}>
        <IndustryScene
          scene={scene}
          bleed
          className="aspect-[4/3] sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto"
        />
      </div>
      <div className="p-6 sm:p-9">
        <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-blue-deep">
          {label}
        </p>
        <Heading className="mt-3 text-3xl sm:text-4xl">{title}</Heading>
        <p className="mt-3 max-w-[52ch] text-soft">{text}</p>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {clients.map((name, i) => (
            <ClientChip key={name} name={name} index={i} />
          ))}
        </ul>
        <TextLink href={href} className="mt-6 py-2">
          {linkText}
        </TextLink>
      </div>
    </article>
  );
}

type AlsoShippedCardProps = {
  title: string;
  text: string;
  href: string;
  linkText: string;
  scene: IndustrySceneKey;
  headingLevel?: HeadingLevel;
};

/** Smaller industry card under the three big blocks. */
export function AlsoShippedCard({
  title,
  text,
  href,
  linkText,
  scene,
  headingLevel: Heading = "h3",
}: AlsoShippedCardProps) {
  return (
    <article className="overflow-hidden rounded-[20px] border border-line bg-white">
      <div className={SCENE_BACKGROUND}>
        <IndustryScene scene={scene} bleed className="aspect-[4/3] sm:aspect-[16/10]" />
      </div>
      <div className="p-6 sm:p-8">
        <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-blue-deep">
          Also shipped
        </p>
        <Heading className="mt-3 text-2xl sm:text-3xl">{title}</Heading>
        <p className="mt-3 text-soft">{text}</p>
        <TextLink href={href} className="mt-4 py-2">
          {linkText}
        </TextLink>
      </div>
    </article>
  );
}
