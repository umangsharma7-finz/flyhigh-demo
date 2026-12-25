import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TickList } from "@/components/ui/TickList";

/** What to send for a quote: the one blue panel on a service page. */
export function WhatToSend({ items }: { items: string[] }) {
  return (
    <section className="mt-24">
      <Container>
        <div className="rounded-3xl bg-blue-wash p-6 sm:p-10">
          <h2 className="text-3xl sm:text-4xl">What to send us</h2>
          <TickList items={items} className="mt-4 grid gap-x-12 sm:grid-cols-2" />
          <Button href="/quote" className="mt-8">
            Get a quote
          </Button>
        </div>
      </Container>
    </section>
  );
}
