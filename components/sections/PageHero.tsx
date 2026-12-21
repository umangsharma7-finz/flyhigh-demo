import type { ReactNode } from "react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ScenePlaceholder } from "@/components/ui/ScenePlaceholder";

type PageHeroProps = {
  breadcrumb: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  intro: string;
  scene: string;
  /** Optional buttons under the intro. */
  actions?: ReactNode;
};

/** Inner-page hero: breadcrumb, then text on the left and a 4:3 scene on the right. */
export function PageHero({ breadcrumb, eyebrow, title, intro, scene, actions }: PageHeroProps) {
  return (
    <section className="pt-8">
      <Container>
        <Breadcrumb items={breadcrumb} />
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-5 max-w-[62ch] text-lg text-soft">{intro}</p>
            {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
          </div>
          <ScenePlaceholder label={scene} className="aspect-[4/3]" />
        </div>
      </Container>
    </section>
  );
}
