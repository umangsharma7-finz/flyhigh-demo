import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { whatsappHello } from "@/lib/contact";

export function Cta() {
  return (
    <section className="mt-24">
      <Container>
        <div className="rounded-3xl bg-navy px-6 py-12 text-white sm:px-12 sm:py-16">
          <h2 className="text-3xl sm:text-4xl">Tell us what has to move</h2>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            Send the goods, the two places and the date. We&apos;ll come back
            with a plan and a price.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/quote" variant="white">
              Get a quote
            </Button>
            <Button href={whatsappHello} variant="outline-light" external>
              WhatsApp +91 93226 27766
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
