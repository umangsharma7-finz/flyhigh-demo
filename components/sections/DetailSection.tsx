import type { ReactNode } from "react";
import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { GlossaryText } from "@/components/ui/GlossaryText";

type DetailSectionProps = {
  title: string;
  paragraphs: string[];
  /** Optional card on the right, e.g. "What is covered" or "Clients in this industry". */
  aside?: { title: string; content: ReactNode };
  /** Anything else for the right column, e.g. the portrait card on /about. */
  side?: ReactNode;
  /** Column split. Defaults to 1.2fr / 1fr; /routes uses two equal columns. */
  gridClassName?: string;
  /** Both columns plain, each under a rule, instead of a card on the right (service pages; the rest follow in step 22). */
  plainAside?: boolean;
  /** Space above the section. */
  className?: string;
};

/**
 * Inner-page body: heading and paragraphs on the left, an optional card on the right.
 * Used for "How it works" (services) and "How we handle it" (industries). The grid
 * keeps its two columns even without a card, as on the reference.
 */
export function DetailSection({
  title,
  paragraphs,
  aside,
  side,
  gridClassName = "lg:grid-cols-[1.2fr_1fr]",
  plainAside = false,
  className = "mt-16",
}: DetailSectionProps) {
  return (
    <section className={className}>
      <Container className={`grid gap-10 ${gridClassName}`}>
        <div className={plainAside ? "border-t border-rule pt-6" : ""}>
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
          {paragraphs.map((para) => (
            <p key={para} className="mt-5 max-w-[65ch] text-[1.125rem] text-soft">
              <GlossaryText text={para} />
            </p>
          ))}
        </div>
        {aside && (
          <div className={plainAside ? "border-t border-rule pt-6" : `${cardClasses} p-6 sm:p-8`}>
            {plainAside ? (
              <h3 className="text-2xl">{aside.title}</h3>
            ) : (
              <h2 className="text-2xl">{aside.title}</h2>
            )}
            {aside.content}
          </div>
        )}
        {side}
      </Container>
    </section>
  );
}
