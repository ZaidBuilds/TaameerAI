import Nav from "@/components/layout/Nav";
import Hero from "@/components/sections/Hero";
import ProofStrip from "@/components/sections/ProofStrip";
import DayScrubber from "@/components/sections/DayScrubber";
import Problems from "@/components/sections/Problems";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Work from "@/components/sections/Work";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/layout/Footer";
import CtaBand from "@/components/sections/CtaBand";
import StickyCta from "@/components/layout/StickyCta";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <ProofStrip />
        <DayScrubber />
        <Problems />
        <CtaBand line="Recognise one of these? That is where your audit starts." />
        <Services />
        <Process />
        <Work />
        <CtaBand line="Want a system like these for your business?" />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
