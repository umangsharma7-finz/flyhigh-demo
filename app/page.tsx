import { AirOrSea } from "@/components/sections/AirOrSea";
import { Cta } from "@/components/sections/Cta";
import { DoorToDoor } from "@/components/sections/DoorToDoor";
import { Faq } from "@/components/sections/Faq";
import { Founder } from "@/components/sections/Founder";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhereWeShip } from "@/components/sections/WhereWeShip";
import { pageMetadata, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export const metadata = pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: "/" });

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Services />
      <DoorToDoor />
      <AirOrSea />
      <Industries />
      <Testimonials />
      <WhereWeShip />
      <Founder />
      <Faq />
      {/* Same gap above the band as between the sections, which is wider here than on inner pages */}
      <div className="lg:pt-8">
        <Cta />
      </div>
    </main>
  );
}
