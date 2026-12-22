import type { Metadata } from "next";
import { QuoteForm } from "@/components/sections/quote/QuoteForm";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { linkTextClasses } from "@/components/ui/TextLink";
import { TickList } from "@/components/ui/TickList";
import { contact } from "@/lib/contact";

const title = "Get a quote | FlyHigh Freight Services";
const description =
  "Ask FlyHigh Freight Services for a freight quote. Send the goods, the origin, the destination and the date by WhatsApp or email.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

/** Unlike other inner pages there is no scene: the form takes the right column. */
export default function QuotePage() {
  return (
    <main id="main">
      <section className="pt-8">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Get a quote" }]} />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Eyebrow>Quote</Eyebrow>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl">Get a freight quote</h1>
              <p className="mt-5 max-w-[62ch] text-[1.125rem] text-soft">
                A freight price depends on the goods, the two places and the date. Fill in what you
                know and send it to us on WhatsApp or by email.
              </p>
              <h2 className="mt-10 text-2xl">What helps us quote quickly</h2>
              <TickList
                className="mt-3 text-soft"
                items={[
                  "The product, and how it is packed",
                  "Number of pieces, with the weight and size of each",
                  "Pickup address and delivery address",
                  "Whether you need customs clearance at one end or both",
                  "The date the goods must arrive",
                ]}
              />
              <h2 className="mt-10 text-2xl">Prefer to talk?</h2>
              <p className="mt-3 text-soft">
                Call Warris Sayed on{" "}
                <a href={contact.mobileHref} className={linkTextClasses}>
                  {contact.mobile}
                </a>
                , or the office on{" "}
                <a href={contact.officeHref} className={linkTextClasses}>
                  {contact.office}
                </a>
                . Air and sea rates change often, so a quote is given for the week you plan to
                ship.
              </p>
            </div>
            <QuoteForm />
          </div>
        </Container>
      </section>
    </main>
  );
}
