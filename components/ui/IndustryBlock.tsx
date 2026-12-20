import { ClientChip } from "@/components/ui/ClientChip";
import { ScenePlaceholder } from "@/components/ui/ScenePlaceholder";
import { TextLink } from "@/components/ui/TextLink";

type IndustryBlockProps = {
  label: string;
  title: string;
  text: string;
  clients: string[];
  linkText: string;
  scene: string;
  /** Put the 3D scene on the right (desktop only). */
  sceneRight?: boolean;
};

export function IndustryBlock({
  label,
  title,
  text,
  clients,
  linkText,
  scene,
  sceneRight = false,
}: IndustryBlockProps) {
  return (
    <article className="grid overflow-hidden rounded-[20px] border border-line bg-white lg:grid-cols-[1.05fr_1fr]">
      <div className={`relative lg:min-h-[420px] ${sceneRight ? "lg:order-2" : ""}`}>
        <ScenePlaceholder
          label={scene}
          bleed
          className="aspect-[4/3] sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto"
        />
      </div>
      <div className="p-6 sm:p-9">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-blue-deep">
          {label}
        </p>
        <h3 className="mt-3 text-3xl sm:text-4xl">{title}</h3>
        <p className="mt-3 max-w-[52ch] text-soft">{text}</p>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {clients.map((name, i) => (
            <ClientChip key={name} name={name} index={i} />
          ))}
        </ul>
        <TextLink href="#" className="mt-6 inline-block py-2">
          {linkText}
        </TextLink>
      </div>
    </article>
  );
}

type AlsoShippedCardProps = {
  title: string;
  text: string;
  linkText: string;
  scene: string;
};

/** Smaller industry card under the three big blocks. */
export function AlsoShippedCard({ title, text, linkText, scene }: AlsoShippedCardProps) {
  return (
    <article className="overflow-hidden rounded-[20px] border border-line bg-white">
      <ScenePlaceholder
        label={scene}
        bleed
        className="aspect-[4/3] sm:aspect-[16/10]"
      />
      <div className="p-6 sm:p-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-blue-deep">
          Also shipped
        </p>
        <h3 className="mt-3 text-2xl sm:text-3xl">{title}</h3>
        <p className="mt-3 text-soft">{text}</p>
        <TextLink href="#" className="mt-4 inline-block py-2">
          {linkText}
        </TextLink>
      </div>
    </article>
  );
}
