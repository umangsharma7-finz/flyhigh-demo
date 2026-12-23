import { ContactCards } from "@/components/sections/contact/ContactCards";
import { InfoColumns, infoParagraphClasses } from "@/components/sections/InfoColumns";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TickList } from "@/components/ui/TickList";
import { HeroScene } from "@/components/three/HeroScene";
import { pageMetadata } from "@/lib/site";

const title = "Contact | FlyHigh Freight Services";
const description =
  "Contact FlyHigh Freight Services at Arjun House, Sahar Cargo, Andheri East, Mumbai 400099. Phone, WhatsApp and email.";

export const metadata = pageMetadata({ title, description, path: "/contact" });

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title="Contact FlyHigh Freight Services"
        intro="The office is at Sahar Cargo in Andheri East, next to Mumbai's air cargo complex. Tell us what you need to ship."
        scene={<HeroScene scene="contact" />}
      />
      <section>
        <Container>
          <ContactCards />
          <InfoColumns
            className="mt-12"
            columns={[
              {
                title: "Who you'll speak to",
                content: (
                  <p className={infoParagraphClasses}>
                    Warris Sayed runs FlyHigh. The mobile number above is the quickest way to reach
                    the team, by call or on WhatsApp. The office line is at Sahar Cargo.
                  </p>
                ),
              },
              {
                title: "Before you call",
                content: (
                  <TickList
                    className="mt-4 text-lg text-soft"
                    items={[
                      "What the goods are, and how they are packed",
                      "The weight and size, or the number of containers",
                      "Where the goods are now and where they have to go",
                      "The date they are needed there",
                    ]}
                  />
                ),
              },
            ]}
          />
          <div className="mt-12 rounded-3xl border border-line bg-blue-wash p-6 sm:p-10">
            <h2 className="text-3xl">Have a shipment ready?</h2>
            <p className="mt-3 max-w-xl text-lg text-soft">
              The quote form asks for the goods, the origin, the destination and the date, and
              sends them to us in one message.
            </p>
            <Button href="/quote" className="mt-6">
              Get a quote
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
