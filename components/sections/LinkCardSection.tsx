import Link from "next/link";
import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

type LinkCardSectionProps = {
  title: string;
  items: { href: string; title: string; text: string }[];
};

/** Heading plus a grid of linked cards: "Who uses it", "Services this cargo uses". */
export function LinkCardSection({ title, items }: LinkCardSectionProps) {
  return (
    <section className="mt-16">
      <Container>
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={`${cardClasses} block h-full p-6`}>
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-2 text-soft">{item.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
