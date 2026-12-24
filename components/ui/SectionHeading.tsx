import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: ReactNode;
  intro?: ReactNode;
};

/** h2 + optional intro paragraph, used at the top of each section. */
export function SectionHeading({ title, intro }: SectionHeadingProps) {
  return (
    <>
      <h2 className="max-w-2xl text-3xl sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 max-w-[62ch] text-[1.125rem] text-soft">{intro}</p>}
    </>
  );
}
