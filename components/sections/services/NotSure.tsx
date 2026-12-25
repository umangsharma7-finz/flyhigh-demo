import { GlossaryText } from "@/components/ui/GlossaryText";
import { SplitSection } from "@/components/ui/SplitSection";
import { TextLink } from "@/components/ui/TextLink";

/** Help for a visitor who cannot pick a service, or needs several. */
export function NotSure() {
  return (
    <SplitSection title="Not sure which you need?">
      <div className="max-w-[60ch] text-[1.125rem] text-soft">
        <p>
          Tell us the goods, the two places and the date, and we&apos;ll suggest the mode that fits.
          You don&apos;t have to pick a service first.
        </p>
        <p className="mt-4">
          <GlossaryText text="You can also hand us the whole movement [from pickup to delivery](/#door-to-door), with the same team at each step." />
        </p>
      </div>
      <TextLink href="/resources/faq" className="mt-3">
        Questions shippers ask us
      </TextLink>
    </SplitSection>
  );
}
