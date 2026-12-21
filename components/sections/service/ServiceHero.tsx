import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Service } from "@/lib/services";

export function ServiceHero({ service }: { service: Service }) {
  return (
    <PageHero
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: service.name },
      ]}
      eyebrow="Service"
      title={service.name}
      intro={service.intro}
      scene={service.scene}
      actions={
        <>
          <Button href="#">Get a quote</Button>
          <Button href="#" variant="secondary">
            Contact details
          </Button>
        </>
      }
    />
  );
}

/** Same shape as the hero, shown only while a client navigation streams the page in. */
export function ServiceHeroSkeleton() {
  return (
    <section className="pt-8" aria-busy="true">
      <Container>
        <div className="flex min-h-11 items-center">
          <span className="h-3 w-48 rounded bg-line" />
        </div>
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <Eyebrow>Service</Eyebrow>
            <span className="mt-3 block h-12 w-2/3 rounded-lg bg-line sm:h-14 lg:h-16" />
            <span className="mt-5 block h-4 w-full max-w-[62ch] rounded bg-line" />
            <span className="mt-3 block h-4 w-4/5 max-w-[50ch] rounded bg-line" />
          </div>
          <div className="aspect-[4/3] w-full rounded-xl border border-line bg-blue-wash" />
        </div>
      </Container>
    </section>
  );
}
