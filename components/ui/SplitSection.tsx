import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type SplitSectionProps = {
  title: string;
  /** A short note under the heading. */
  note?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** A ruled section on inner pages: heading (and a note) on the left, its list or text on the right. */
export function SplitSection({ title, note, children, className = "mt-24" }: SplitSectionProps) {
  return (
    <section className={className}>
      <Container>
        <div className="grid gap-x-16 gap-y-4 border-t border-rule pt-6 lg:grid-cols-[1fr_1.8fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">{title}</h2>
            {note && <p className="mt-4 max-w-[52ch] text-soft">{note}</p>}
          </div>
          <div>{children}</div>
        </div>
      </Container>
    </section>
  );
}
