import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
};

/** Eyebrow + h2 + optional intro paragraph, used at the top of each section. */
export function SectionHeading({ eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 max-w-2xl text-3xl sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 max-w-[62ch] text-[1.125rem] text-soft">{intro}</p>}
    </>
  );
}
