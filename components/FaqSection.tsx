import { Section, SectionLabel, SectionTitle } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { FaqList } from "@/components/ui/Faq";
import { faqs } from "@/lib/site";

export default function FaqSection() {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <SectionLabel>FAQ</SectionLabel>
          <SectionTitle>자주 묻는 질문</SectionTitle>
          <p className="mt-6 text-[15px] leading-relaxed text-sub">
            궁금한 점이 더 있으신가요? 24시간 언제든 전화로 편하게 문의해 주세요.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-8">
          <FaqList items={faqs} />
        </Reveal>
      </div>
    </Section>
  );
}
