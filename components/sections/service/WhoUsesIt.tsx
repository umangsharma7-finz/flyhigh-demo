import Link from "next/link";
import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { industries, type IndustryKey } from "@/lib/services";

export function WhoUsesIt({ usedBy }: { usedBy: IndustryKey[] }) {
  return (
    <section className="mt-16">
      <Container>
        <h2 className="text-3xl sm:text-4xl">Who uses it</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {usedBy.map((key) => (
            <li key={key}>
              {/* Industry pages aren't built yet */}
              <Link href="#" className={`${cardClasses} block h-full p-6`}>
                <h3 className="text-xl">{industries[key].name}</h3>
                <p className="mt-2 text-soft">{industries[key].text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
