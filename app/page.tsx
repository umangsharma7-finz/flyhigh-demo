import { Header } from "@/components/sections/Header";
import { AirOrSea } from "@/components/sections/AirOrSea";
import { DoorToDoor } from "@/components/sections/DoorToDoor";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Services } from "@/components/sections/Services";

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
      </main>
    </>
  );
}
