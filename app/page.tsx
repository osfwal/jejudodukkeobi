import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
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
      <Features />
      <Process />
      <SeoContent />
      <FaqSection />
      <Contact />
    </>
  );
}
