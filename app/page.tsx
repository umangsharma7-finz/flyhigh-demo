import { Header } from "@/components/sections/Header";
import { DoorToDoor } from "@/components/sections/DoorToDoor";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <DoorToDoor />
      </main>
    </>
  );
}
