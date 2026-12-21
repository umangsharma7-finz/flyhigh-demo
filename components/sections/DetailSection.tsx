import type { ReactNode } from "react";
import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

type DetailSectionProps = {
  title: string;
  paragraphs: string[];
  /** Optional card on the right, e.g. "What is covered" or "Clients in this industry". */
  aside?: { title: string; content: ReactNode };
};

/**
 * Inner-page body: heading and paragraphs on the left, an optional card on the right.
 * Used for "How it works" (services) and "How we handle it" (industries). The grid
 * keeps its two columns even without a card, as on the reference.
 */
export function DetailSection({ title, paragraphs, aside }: DetailSectionProps) {
  return (
    <section className="mt-16">
      <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
          {paragraphs.map((para) => (
            <p key={para} className="mt-5 max-w-[65ch] text-lg text-soft">
              {para}
            </p>
          ))}
        </div>
        {aside && (
          <div className={`${cardClasses} p-6 sm:p-8`}>
            <h2 className="text-2xl">{aside.title}</h2>
            {aside.content}
          </div>
        )}
      </Container>
    </section>
  );
}
