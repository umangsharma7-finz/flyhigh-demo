import type { ReactNode } from "react";

/**
 * Two columns, each a heading with a paragraph or tick list under it.
 * /contact ("Who you'll speak to" / "Before you call") and /track use it.
 */
export function InfoColumns({
  columns,
  className = "",
}: {
  columns: { title: string; content: ReactNode }[];
  className?: string;
}) {
  return (
    <div className={`grid gap-10 lg:grid-cols-2 ${className}`}>
      {columns.map((col) => (
        <div key={col.title}>
          <h2 className="text-3xl">{col.title}</h2>
          {col.content}
        </div>
      ))}
    </div>
  );
}

/** Paragraph style used inside InfoColumns. */
export const infoParagraphClasses = "mt-4 max-w-[60ch] text-lg text-soft";
