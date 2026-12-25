import Link from "next/link";
import { linkTextClasses } from "@/components/ui/TextLink";

type LinkListProps = {
  items: { href: string; title: string; text?: string }[];
  className?: string;
};

/**
 * Links as a ruled list, no boxes: a darker rule opens it, pale ones separate the rows.
 * The whole row is the link; its hover area reaches 12px past the text on both sides.
 */
export function LinkList({ items, className = "" }: LinkListProps) {
  return (
    <ul className={`divide-y divide-line border-t border-rule ${className}`}>
      {items.map(({ href, title, text }) => (
        <li key={href} className="py-1">
          <Link
            href={href}
            className="group -mx-3 block rounded-xl px-3 py-3 transition-colors hover:bg-card focus-visible:bg-card focus-visible:outline-2 focus-visible:outline-blue-deep"
          >
            <span className={`text-lg group-hover:text-navy-ink ${linkTextClasses}`}>{title}</span>
            {text && <span className="mt-1 block text-soft">{text}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
