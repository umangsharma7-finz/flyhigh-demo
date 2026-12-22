import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/sections/Cta";
import { PageHero } from "@/components/sections/PageHero";
import { cardClasses } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { linkTextClasses } from "@/components/ui/TextLink";
import { glossary } from "@/lib/glossary";

const title = "Freight terms explained | FlyHigh Freight Services";
const description =
  "Plain definitions of freight terms: FCL, LCL, break bulk, ICD, HS code, ATA Carnet, bill of lading, air waybill, Incoterms and more.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function GlossaryPage() {
  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Glossary" }]}
        eyebrow="Glossary"
        title="Freight terms explained"
        intro="The terms you'll meet on a quote, a booking or a customs document, in plain words."
      />
      <section>
        <Container>
          <dl className="mt-10 grid gap-4 md:grid-cols-2">
            {glossary.map((g) => (
              <div key={g.term} className={`${cardClasses} p-6`}>
                <dt className="font-display text-xl font-bold">{g.term}</dt>
                <dd className="mt-2 text-soft">{g.definition}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-soft">
            A term on your paperwork that is not here?{" "}
            <Link href="/contact" className={linkTextClasses}>
              Ask us what it means
            </Link>
            .
          </p>
        </Container>
      </section>
      <Cta />
    </main>
  );
}
