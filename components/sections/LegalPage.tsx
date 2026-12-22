import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

type LegalPageProps = {
  /** Breadcrumb label and eyebrow, e.g. "Privacy". */
  label: string;
  title: string;
  intro: string;
  sections: { title: string; body: ReactNode }[];
};

/** Long-form text page for /legal/privacy and /legal/terms. */
export function LegalPage({ label, title, intro, sections }: LegalPageProps) {
  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label }]}
        eyebrow={label}
        title={title}
        intro={intro}
      />
      <section>
        <Container>
          <div className="mt-10 max-w-[70ch] space-y-8 text-lg text-soft">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-2xl text-ink">{s.title}</h2>
                <p className="mt-3">{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
