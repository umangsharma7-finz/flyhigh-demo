import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ScenePlaceholder } from "@/components/ui/ScenePlaceholder";
import type { Service } from "@/lib/services";

export function ServiceHero({ service }: { service: Service }) {
  return (
    <section className="pt-8">
      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/#services" },
            { label: service.name },
          ]}
        />
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <Eyebrow>Service</Eyebrow>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl">{service.name}</h1>
            <p className="mt-5 max-w-[62ch] text-lg text-soft">{service.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#">Get a quote</Button>
              <Button href="#" variant="secondary">
                Contact details
              </Button>
            </div>
          </div>
          <ScenePlaceholder label={service.scene} className="aspect-[4/3]" />
        </div>
      </Container>
    </section>
  );
}
