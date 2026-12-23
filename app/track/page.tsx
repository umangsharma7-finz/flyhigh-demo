import Link from "next/link";
import { InfoColumns, infoParagraphClasses } from "@/components/sections/InfoColumns";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { linkTextClasses } from "@/components/ui/TextLink";
import { TickList } from "@/components/ui/TickList";
import { HeroScene } from "@/components/three/HeroScene";
import { contact, whatsappHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/site";

const title = "Track a shipment | FlyHigh Freight Services";
const description =
  "Ask FlyHigh Freight Services where your shipment is. Send your reference by WhatsApp or call the office.";

export const metadata = pageMetadata({ title, description, path: "/track" });

export default function TrackPage() {
  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Track a shipment" }]}
        eyebrow="Tracking"
        title="Where is my shipment?"
        intro="FlyHigh gives every client tracking and documentation support through to delivery. Ask the team and they'll tell you where your cargo is and what happens next."
        scene={<HeroScene scene="track" />}
        actions={
          <>
            <Button
              href={whatsappHref("Hello, please share the status of my shipment. Reference: ")}
              external
            >
              Ask on WhatsApp
            </Button>
            <Button href={contact.mobileHref} variant="secondary">
              Call {contact.mobile}
            </Button>
          </>
        }
      />
      <section>
        <Container>
          <InfoColumns
            className="mt-16"
            columns={[
              {
                title: "What to have ready",
                content: (
                  <TickList
                    className="mt-4 text-lg text-soft"
                    items={[
                      "Your FlyHigh job or booking reference",
                      "The air waybill number, for cargo that is flying",
                      "The bill of lading or container number, for cargo at sea",
                      "The name of the shipper or the consignee",
                    ]}
                  />
                ),
              },
              {
                title: "What we can tell you",
                content: (
                  <>
                    <p className={infoParagraphClasses}>
                      Whether the cargo has been picked up, cleared, loaded or delivered, which
                      flight or vessel it is on, and which documents are ready. If something is
                      holding it at customs, we&apos;ll say what&apos;s needed to release it.
                    </p>
                    <p className={infoParagraphClasses}>
                      Send the reference in your first message. It saves a round of questions and
                      gets you the answer sooner.
                    </p>
                    <p className="mt-4 text-soft">
                      There is no tracking screen on this site yet. If you&apos;d use one,{" "}
                      <Link href="/contact" className={linkTextClasses}>
                        tell us
                      </Link>
                      .
                    </p>
                  </>
                ),
              },
            ]}
          />
        </Container>
      </section>
    </main>
  );
}
