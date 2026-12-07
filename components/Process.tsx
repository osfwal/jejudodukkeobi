import { Section, SectionLabel, SectionTitle } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { steps } from "@/lib/site";

export default function Process() {
  return (
    <Section id="process" soft>
      <div className="max-w-2xl">
        <Reveal>
          <SectionLabel>How it works</SectionLabel>
          <SectionTitle>예약부터 이용까지, 네 단계</SectionTitle>
        </Reveal>
      </div>

      <Reveal stagger className="mt-16 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <RevealItem key={s.no} as="article" className="bg-surface p-8 md:p-10">
            <span className="text-sm font-semibold tracking-widest text-accent">{s.no}</span>
            <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-sub">{s.desc}</p>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
