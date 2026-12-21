import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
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
