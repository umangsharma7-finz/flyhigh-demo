import type { ReactNode } from "react";
import { serviceIllustrations } from "@/components/illustrations/ServiceIllustrations";
import { carnetNote } from "@/components/ui/CarnetNote";
import { ServiceRow } from "@/components/ui/ServiceRow";
import { SplitSection } from "@/components/ui/SplitSection";
import { getService, serviceGroups, serviceHref } from "@/lib/services";

const notes: Record<string, ReactNode> = {
  "Moving the goods": "Take one of these on its own, or combine them for one shipment.",
  Customs: carnetNote,
};

/** The six services in three ruled groups, each row with its drawing and when you need it. */
export function ServiceList() {
  return serviceGroups.map((group, i) => (
    <SplitSection
      key={group.title}
      title={group.title}
      note={notes[group.title]}
      className={i === 0 ? "mt-12 md:mt-24" : "mt-16"}
    >
      <ul className="-mt-3">
        {group.slugs.map((slug) => {
          const s = getService(slug)!;
          return (
            <ServiceRow
              key={slug}
              wide
              title={s.name}
              text={s.neededFor}
              illustration={serviceIllustrations[slug]}
              href={serviceHref(slug)}
            />
          );
        })}
      </ul>
    </SplitSection>
  ));
}
