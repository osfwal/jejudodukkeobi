import Image from "next/image";
import { Section, SectionLabel } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { images } from "@/lib/site";

export default function Intro() {
  return (
    <Section id="intro">
      <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal stagger className="lg:col-span-7">
          <RevealItem>
            <SectionLabel>About</SectionLabel>
          </RevealItem>
          <RevealItem>
            <p className="mt-7 text-[28px] font-light leading-[1.4] text-ink text-balance md:text-4xl md:leading-[1.35]">
              제주의 밤은 조용히 화려합니다. 두꺼비는{" "}
              <span className="font-semibold">세심하게 설계된 공간</span>과{" "}
              <span className="font-semibold">진심을 담은 응대</span>로, 여행의 또 다른 하이라이트를
              만듭니다.
            </p>
          </RevealItem>
          <RevealItem>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-sub">
              신제주 중심가의 프라이빗 라운지에서, 정찰제 안의 투명한 경험과 방해받지 않는 시간을
              누리세요. 처음 오시는 분도 부담 없이, 익숙한 분께는 늘 한결같이.
            </p>
          </RevealItem>
        </Reveal>

        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-img">
            <Image
              src={images.intro}
              alt="제주 비키니룸 두꺼비 야외 라운지 풀사이드"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 ease-soft hover:scale-105"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
