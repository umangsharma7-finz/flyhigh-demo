import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { GlossaryText } from "@/components/ui/GlossaryText";
import { HeroScene } from "@/components/three/HeroScene";
import type { Service } from "@/lib/services";

export function ServiceHero({ service }: { service: Service }) {
  return (
    <PageHero
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: service.name },
      ]}
      title={service.name}
      intro={<GlossaryText text={service.intro} />}
      scene={<HeroScene scene={service.scene} />}
      actions={
        <>
          <Button href="/quote">Get a quote</Button>
          <Button href="/contact" variant="secondary">
            Contact details
          </Button>
        </>
      }
    />
  );
}
