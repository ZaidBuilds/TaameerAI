import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProofStrip from "@/components/ProofStrip";
import DayScrubber from "@/components/DayScrubber";
import Problems from "@/components/Problems";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Work from "@/components/Work";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import CtaBand from "@/components/CtaBand";
import StickyCta from "@/components/StickyCta";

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
