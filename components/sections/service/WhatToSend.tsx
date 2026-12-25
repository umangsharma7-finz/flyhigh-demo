import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TickList } from "@/components/ui/TickList";
import { quoteHref, sendListWhatsappHref, type Service } from "@/lib/services";

/** What to send for a quote: the one blue panel on a service page. */
export function WhatToSend({ service }: { service: Service }) {
  return (
    <section className="mt-24">
      <Container>
        <div className="rounded-3xl bg-blue-wash p-6 sm:p-10">
          <h2 className="text-3xl sm:text-4xl">What to send us</h2>
          <TickList items={service.sendUs} className="mt-4 grid gap-x-12 sm:grid-cols-2" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={quoteHref(service)}>Get a quote</Button>
            <Button href={sendListWhatsappHref(service)} variant="secondary" external>
              Send it on WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
