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
  /** Label for the 3D placeholder. Leave out for text-only heroes (FAQ, glossary, legal). */
  scene?: string;
  /** Optional buttons under the intro. */
  actions?: ReactNode;
  /**
   * Layout of the actions row. Service pages stack two full-width buttons on mobile;
   * industry pages have one button that keeps its own width (pass "").
   */
  actionsClassName?: string;
  /** Size of the scene. Most pages use 4:3; /routes has a square globe. */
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
          {scene && <ScenePlaceholder label={scene} className={sceneClassName} />}
        </div>
      </Container>
    </section>
  );
}

/**
 * Same shape as PageHero. Dynamic pages show it inside <Suspense> while a client
 * navigation streams the page in.
 */
export function PageHeroSkeleton({ eyebrow }: { eyebrow: string }) {
  return (
    <section className="pt-8" aria-busy="true">
      <Container>
        <div className="flex min-h-11 items-center">
          <span className="h-3 w-48 rounded bg-line" />
        </div>
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <span className="mt-3 block h-12 w-2/3 rounded-lg bg-line sm:h-14 lg:h-16" />
            <span className="mt-5 block h-4 w-full max-w-[62ch] rounded bg-line" />
            <span className="mt-3 block h-4 w-4/5 max-w-[50ch] rounded bg-line" />
          </div>
          <div className="aspect-[4/3] w-full rounded-xl border border-line bg-blue-wash" />
        </div>
      </Container>
    </section>
  );
}
