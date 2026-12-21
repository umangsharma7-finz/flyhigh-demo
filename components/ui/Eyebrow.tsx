import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

/** Small mono label above headings, e.g. "WHAT WE DO". */
export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p
      className={`font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-blue-deep ${className}`}
    >
      {children}
    </p>
  );
}
