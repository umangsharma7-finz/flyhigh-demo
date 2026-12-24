import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** Light-blue panel listing what to send for a quote. */
export function WhatToSend({ items }: { items: string[] }) {
  return (
    <section className="mt-16">
      <Container>
        <div className="rounded-3xl border border-line bg-blue-wash p-6 sm:p-10">
          <h2 className="text-3xl sm:text-4xl">What to send us</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item} className="rounded-xl bg-white p-5">
                {item}
              </li>
            ))}
          </ul>
          <Button href="/quote" className="mt-8">
            Get a quote
          </Button>
        </div>
      </Container>
    </section>
  );
}
