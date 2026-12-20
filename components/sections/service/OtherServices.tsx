import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { serviceHref, services } from "@/lib/services";

export function OtherServices({ current }: { current: string }) {
  return (
    <section className="mt-16">
      <Container>
        <h2 className="text-2xl">Other services</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {services
            .filter((s) => s.slug !== current)
            .map((s) => (
              <li key={s.slug}>
                <Button href={serviceHref(s.slug)} variant="secondary">
                  {s.name}
                </Button>
              </li>
            ))}
        </ul>
      </Container>
    </section>
  );
}
