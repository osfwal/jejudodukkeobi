import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Pricing from "@/components/Pricing";
import Features from "@/components/Features";
import Process from "@/components/Process";
import SeoContent from "@/components/SeoContent";
import FaqSection from "@/components/FaqSection";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Pricing />
      <Features />
      <Process />
      <SeoContent />
      <FaqSection />
      <Contact />
    </>
  );
}
