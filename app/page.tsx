import { AirOrSea } from "@/components/sections/AirOrSea";
import { Cta } from "@/components/sections/Cta";
import { DoorToDoor } from "@/components/sections/DoorToDoor";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Founder } from "@/components/sections/Founder";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhereWeShip } from "@/components/sections/WhereWeShip";

export default function Home() {
  return (
    <>
      <Header />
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
        <Cta />
      </main>
      <Footer />
    </>
  );
}
