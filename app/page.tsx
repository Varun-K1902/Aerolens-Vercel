import { About } from "@/components/About";
import { AltitudeHud } from "@/components/AltitudeHud";
import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { FlightLayer } from "@/components/drone/FlightLayer";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Cursor } from "@/components/ui/Cursor";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Services />
        <Approach />
        <Contact />
      </main>
      <Footer />
      <FlightLayer />
      <AltitudeHud />
      <Cursor />
    </>
  );
}
