import { initials } from "@/components/ui/ClientChip";

type QuoteCardProps = {
  quote: string;
  name: string;
  /** Optional: content.md has no roles yet. */
  role?: string;
};

export function QuoteCard({ quote, name, role }: QuoteCardProps) {
  return (
    <figure className="flex flex-col rounded-2xl border border-line bg-white p-6 sm:p-8">
      <blockquote className="flex-1 text-lg leading-8">“{quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
        <span
          aria-hidden="true"
          className="grid size-10 flex-none place-items-center rounded-full bg-navy font-display text-sm font-bold text-white"
        >
          {initials(name)}
        </span>
        <span>
          <span className="block font-display text-lg font-bold">{name}</span>
          {role && <span className="block text-sm text-soft">{role}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
