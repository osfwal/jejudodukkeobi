import { Section, SectionLabel, SectionTitle } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { FeatureCard } from "@/components/ui/Card";
import { features } from "@/lib/site";

export default function Features() {
  return (
    <Section id="features" soft>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal className="max-w-2xl">
          <SectionLabel>Service</SectionLabel>
          <SectionTitle>
            픽업부터 정찰제까지,
            <br />
            두꺼비의 네 가지 서비스
          </SectionTitle>
        </Reveal>
        <Reveal>
          <p className="max-w-sm text-[15px] leading-relaxed text-sub md:text-right">
            픽업부터 발렛, 정찰제와 24시간 상담까지. 번거로움 없이 온전히 즐기실 수 있도록.
          </p>
        </Reveal>
      </div>

      <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <RevealItem key={f.title} as="div" className="h-full">
            <FeatureCard icon={f.icon} title={f.title} desc={f.desc} />
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
