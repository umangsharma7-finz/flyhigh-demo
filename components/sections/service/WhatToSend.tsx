import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Light-blue panel listing what to send for a quote. */
export function WhatToSend({ items }: { items: string[] }) {
  return (
    <section className="mt-16">
      <Container>
        <div className="rounded-3xl border border-line bg-blue-wash p-6 sm:p-10">
          <Eyebrow>For a quote</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl">What to send us</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {items.map((item, i) => (
              <li key={item} className="flex gap-4 rounded-xl bg-white p-5">
                <span className="pt-0.5 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-blue-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
          <Button href="/quote" className="mt-8">
            Get a quote
          </Button>
        </div>
      </Container>
    </section>
  );
}
