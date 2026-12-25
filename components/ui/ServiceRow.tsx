import Link from "next/link";
import type { ReactNode } from "react";
import { linkTextClasses } from "@/components/ui/TextLink";

type ServiceRowProps = {
  title: string;
  text: string;
  illustration: ReactNode;
  href: string;
  /** One column (/services) instead of two columns (homepage). */
  wide?: boolean;
};

/**
 * One service in a list: drawing on the left, text on the right, a pale rule
 * between rows (the list itself opens with a darker one).
 * The whole row is the link. Its hover and focus area reaches 12px past the text on both
 * sides, so the text itself stays in line with the heading above the list.
 */
export function ServiceRow({ title, text, illustration, href, wide = false }: ServiceRowProps) {
  return (
    <li className={`border-t border-line py-2 first:border-t-0 ${wide ? "" : "lg:nth-2:border-t-0"}`}>
      <Link
        href={href}
        className="service-row group -mx-3 grid h-full grid-cols-[104px_1fr] items-start gap-4 rounded-xl px-3 py-4 transition-colors hover:bg-card focus-visible:bg-card focus-visible:outline-2 focus-visible:outline-blue-deep sm:grid-cols-[200px_1fr] sm:gap-6"
      >
        {illustration}
        <div>
          <h3 className="text-2xl transition-colors group-hover:text-blue-deep">{title}</h3>
          <p className="mt-2 text-soft">{text}</p>
          <span className={`mt-3 inline-block group-hover:text-navy-ink ${linkTextClasses}`}>
            Read more<span className="sr-only"> about {title}</span>
          </span>
        </div>
      </Link>
    </li>
  );
}
