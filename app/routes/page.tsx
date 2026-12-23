import { Cta } from "@/components/sections/Cta";
import { DetailSection } from "@/components/sections/DetailSection";
import { PageHero } from "@/components/sections/PageHero";
import { LaneCards } from "@/components/sections/routes/LaneCards";
import { LaneGlobe } from "@/components/three/LaneGlobe";
import { Button } from "@/components/ui/Button";
import { TickList } from "@/components/ui/TickList";
import { pageMetadata } from "@/lib/site";

const title = "Where we ship | FlyHigh Freight Services";
const description =
  "FlyHigh Freight Services ships by air and sea from India to destinations worldwide, with a speciality in inland locations in Africa, the Gulf and Europe.";

export const metadata = pageMetadata({ title, description, path: "/routes" });

export default function RoutesPage() {
  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Where we ship" }]}
        eyebrow="Reach"
        title="Where we ship"
        intro="FlyHigh moves cargo between India and the rest of the world by air and by sea. The businesses we serve are in over 100 countries."
        scene={<LaneGlobe className="mx-auto aspect-square max-w-[520px]" />}
        actions={<Button href="/quote">Get a quote for your route</Button>}
        actionsClassName=""
      />
      <LaneCards />
      <DetailSection
        title="How a route is put together"
        gridClassName="lg:grid-cols-2"
        paragraphs={[
          "In India, our own closed-body trucks collect the cargo round the clock and our brokers clear it for export. It then flies or sails on space we have booked with the airline or the shipping line.",
          "At the other end, an agent or partner in that country clears the goods and delivers them inland. Imports work the same way in reverse: our partner collects at origin and we clear and deliver in India.",
          "We don't publish transit times or rates for a route, because both change with the season, the carrier and the cargo. Ask, and we will quote for the week you plan to ship.",
        ]}
        aside={{
          title: "Tell us the route",
          content: (
            <>
              <TickList
                className="mt-4"
                items={[
                  "Where the goods are now",
                  "The city, port or airport they have to reach",
                  "What the goods are, with weight and size",
                  "The date they are needed",
                ]}
              />
              <Button href="/quote" className="mt-8">
                Get a quote
              </Button>
            </>
          ),
        }}
      />
      <Cta />
    </main>
  );
}
