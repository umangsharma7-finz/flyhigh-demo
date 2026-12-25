import Link from "next/link";
import { Fragment } from "react";
import { linkTextClasses } from "@/components/ui/TextLink";
import { glossaryHref } from "@/lib/glossary";

/** Text with links in it: [a term] goes to its glossary entry, [some text](/path) to that page. */
export function GlossaryText({ text }: { text: string }) {
  // split() keeps both groups, so the parts repeat as: plain text, link text, path or undefined.
  const parts = text.split(/\[(.+?)\](?:\((.+?)\))?/);
  return parts.map((part, i) => {
    if (i % 3 === 2) return null;
    if (i % 3 === 0) return <Fragment key={i}>{part}</Fragment>;
    return (
      <Link key={i} href={parts[i + 1] ?? glossaryHref(part)} className={linkTextClasses}>
        {part}
      </Link>
    );
  });
}
