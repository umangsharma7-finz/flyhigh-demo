import Link from "next/link";
import { Fragment } from "react";
import { linkTextClasses } from "@/components/ui/TextLink";
import { glossaryHref } from "@/lib/glossary";

/** Text in which every [term in brackets] is a link to its glossary entry. */
export function GlossaryText({ text }: { text: string }) {
  // split() with a group keeps the bracketed terms, at the odd places.
  return text.split(/\[(.+?)\]/).map((part, i) =>
    i % 2 ? (
      // z-10: stays clickable inside a row whose main link covers it (ServiceList).
      <Link key={i} href={glossaryHref(part)} className={`relative z-10 ${linkTextClasses}`}>
        {part}
      </Link>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
