import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { whatsappHello } from "@/lib/contact";

type CtaProps = {
  title?: string;
  text?: string;
  /** Service pages pass links that keep their service. */
  quoteHref?: string;
  whatsappHref?: string;
};

/** Navy band near the end of most pages. The FAQ page swaps in its own heading and text. */
export function Cta({
  title = "Tell us what has to move",
  text = "Send the goods, the two places and the date. We'll come back with a plan and a price.",
  quoteHref = "/quote",
  whatsappHref = whatsappHello,
}: CtaProps) {
  return (
    <section className="mt-24">
      <Container>
        <div className="rounded-3xl bg-navy px-6 py-12 text-white sm:px-12 sm:py-16">
          <h2 className="text-3xl sm:text-5xl">{title}</h2>
          <p className="mt-4 max-w-xl text-lg text-white/80">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={quoteHref} variant="white">
              Get a quote
            </Button>
            <Button href={whatsappHref} variant="outline-light" external>
              WhatsApp +91 93226 27766
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
