import { CarnetNote } from "@/components/ui/CarnetNote";
import { Container } from "@/components/ui/Container";
import { LinkList } from "@/components/ui/LinkList";
import { getIndustry, industryHref } from "@/lib/industries";
import { serviceHref, services, type Service } from "@/lib/services";

const headingClasses = "text-3xl sm:text-4xl";

/** The two ruled link lists at the end of a service page, on the same columns as "How it works". */
export function RelatedLinks({ service }: { service: Service }) {
  const usedBy = service.usedBy.map((slug) => getIndustry(slug)!);
  const others = services.filter((s) => s.slug !== service.slug);
  return (
    <div className="mt-24">
      <Container>
        <div className="grid gap-x-16 gap-y-16 lg:grid-cols-[1.2fr_1fr]">
          <section>
            <h2 className={headingClasses}>Who uses it</h2>
            <LinkList
              className="mt-6"
              items={usedBy.map((i) => ({ href: industryHref(i.slug), title: i.name, text: i.summary }))}
            />
          </section>
          <section>
            <h2 className={headingClasses}>Other services</h2>
            <LinkList className="mt-6" items={others.map((s) => ({ href: serviceHref(s.slug), title: s.name }))} />
          </section>
        </div>
        {service.slug !== "carnet" && <CarnetNote className="mt-8" />}
      </Container>
    </div>
  );
}
