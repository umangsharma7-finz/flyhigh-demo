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
  /** A 3D scene, or a label for its placeholder. Leave out for text-only heroes (FAQ, glossary, legal). */
  scene?: ReactNode;
  /** Optional buttons under the intro. */
  actions?: ReactNode;
  /**
   * Layout of the actions row. Service pages stack two full-width buttons on mobile;
   * industry pages have one button that keeps its own width (pass "").
   */
  actionsClassName?: string;
  /** Size of the placeholder. Most pages use 4:3; /routes has a square globe. */
  sceneClassName?: string;
};

/**
 * Inner-page hero: breadcrumb, then text on the left and a scene (4:3 by default) on the right.
 * Without a scene the text runs full width.
 */
export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  intro,
  scene,
  actions,
  actionsClassName = "flex flex-col gap-3 sm:flex-row",
  sceneClassName = "aspect-[4/3]",
}: PageHeroProps) {
  return (
    <section className="pt-8">
      <Container>
        <Breadcrumb items={breadcrumb} />
        <div className={scene ? "mt-6 grid items-center gap-8 lg:grid-cols-2" : "mt-6"}>
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-5 max-w-[62ch] text-[1.125rem] text-soft">{intro}</p>
            {actions && <div className={`mt-8 ${actionsClassName}`}>{actions}</div>}
          </div>
          {typeof scene === "string" ? <ScenePlaceholder label={scene} className={sceneClassName} /> : scene}
        </div>
      </Container>
    </section>
  );
}
