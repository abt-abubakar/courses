
import { Navbar } from "@/components/navbar";
import { Hero } from "./hero";
import { MakerJourney } from "./MakerJourney";
import { FAQ } from "./FAQ";
import { Footer } from "@/components/Footer";
import { NavbarSec } from "./Navbar2";
import { Objective } from "./Objectve";
import { Techniques } from "./Techniques";
import { Projects } from "./Projects";
import { Schedule } from "./Schedule";

export function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MakerJourney />
        <div>
          <NavbarSec />
          <Objective />
          <Techniques />
          <Projects />
          <Schedule />
          <FAQ />
          <Footer />
        </div>
      </main>
    </>
  );
}
