import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Shown for any unknown URL, including unknown service and industry slugs. Same text and links as the reference. */
export default function NotFound() {
  return (
    <main id="main">
      <section className="py-24">
        <Container>
          <Eyebrow>404</Eyebrow>
          <h1 className="mt-3 text-4xl sm:text-6xl">This page has moved or never shipped</h1>
          <p className="mt-5 max-w-[62ch] text-[1.125rem] text-soft">
            The address may be from an older version of the site. Try one of these pages.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/">Home</Button>
            <Button href="/services" variant="secondary">
              Services
            </Button>
            <Button href="/contact" variant="secondary">
              Contact
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
