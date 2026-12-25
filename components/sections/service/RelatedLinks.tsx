import { carnetNote } from "@/components/ui/CarnetNote";
import { LinkList } from "@/components/ui/LinkList";
import { SplitSection } from "@/components/ui/SplitSection";
import { getIndustry, industryHref } from "@/lib/industries";
import { serviceHref, services, type Service } from "@/lib/services";

/** Names belong to the industry, not to this service: the data does not say who used what. */
function clientsNote(clients: string[]) {
  if (clients.length === 0) return undefined;
  const [a, b, c] = clients;
  return `Clients in this industry include ${a}, ${b} and ${c}.`;
}

/** The two ruled link lists at the end of a service page. */
export function RelatedLinks({ service }: { service: Service }) {
  const usedBy = service.usedBy.map((slug) => getIndustry(slug)!);
  const others = services.filter((s) => s.slug !== service.slug);
  // The carnet is explained beside the list that names it first.
  const filmFirst = service.usedBy.includes("films-entertainment");
  const isCarnet = service.slug === "carnet";
  return (
    <>
      <SplitSection title="Who uses it" note={filmFirst && !isCarnet && carnetNote}>
        <LinkList
          className="-mt-4"
          items={usedBy.map((i) => ({
            href: industryHref(i.slug),
            title: i.name,
            text: i.summary,
            note: clientsNote(i.clients),
          }))}
        />
      </SplitSection>
      <SplitSection title="Other services" note={!filmFirst && carnetNote}>
        <LinkList
          className="-mt-4"
          items={others.map((s) => ({ href: serviceHref(s.slug), title: s.name, text: s.summary }))}
        />
      </SplitSection>
    </>
  );
}
