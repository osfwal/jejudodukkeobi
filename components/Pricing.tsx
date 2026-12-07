import { Check, ShieldCheck } from "lucide-react";
import { Section, SectionLabel, SectionTitle } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { site, priceTiers, priceIncludes, priceAllInclusive, usage } from "@/lib/site";

/**
 * 공식 이용 요금 섹션.
 * "제주도 비키니룸" 검색자가 가장 궁금해하는 '얼마이고, 그 안에 무엇이 포함되는지'에
 * 공식 출처로서 답하는 자리. 구성·시간·픽업 값은 매장 확인(2026-12-07)된 lib/site.ts 값만 사용.
 */
const terms = [
  { t: "기본 이용 시간", d: `${usage.baseMinutes}분` },
  { t: "연장", d: usage.extension },
  { t: "무료 픽업", d: `${usage.pickupArea}, ${usage.pickupHours} 가능` },
  { t: "4인 이상", d: "인원에 맞춰 전화로 안내해 드립니다" },
];

export default function Pricing() {
  return (
    <Section id="pricing">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionLabel>Official price</SectionLabel>
          <SectionTitle>두꺼비 공식 이용 요금</SectionTitle>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-sub">
            아래 금액은 두꺼비가 직접 정해 운영하는 인원별 정찰 가격입니다. 예약 전화에서 안내받는
            금액도 이 표와 같습니다.
          </p>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-4">
            {priceTiers.map((p) => (
              <RevealItem key={p.label} as="div" className="bg-surface px-6 py-7">
                <span className="block text-sm tracking-widest text-sub">{p.label}</span>
                <span className="mt-2 block text-2xl font-semibold">{p.display}</span>
              </RevealItem>
            ))}
          </Reveal>

          <Reveal>
            <h3 className="mt-12 text-xl font-semibold md:text-2xl">요금에 포함된 것</h3>
            <p className="mt-4 text-[17px] leading-[1.8] text-sub">
              비키니룸은 업소마다 주대, TC, 룸비를 따로 받는 곳이 있어 표시된 금액과 실제 결제 금액이
              달라지기도 합니다. 두꺼비의 인원별 가격은 아래 구성과 함께{" "}
              <strong className="font-medium text-ink">{priceAllInclusive.join("·")}가 모두 포함</strong>된
              금액이라, 따로 붙는 비용이 없습니다.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[...priceIncludes, `${priceAllInclusive.join(" · ")} 포함`].map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-4">
                  <Check size={18} strokeWidth={2} className="shrink-0 text-accent" aria-hidden />
                  <span className="text-[15px] font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h3 className="mt-12 text-xl font-semibold md:text-2xl">이용 시간과 픽업</h3>
            <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface">
              {terms.map((c) => (
                <div key={c.t} className="grid gap-1 px-5 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="text-[15px] font-semibold">{c.t}</dt>
                  <dd className="text-[15px] leading-relaxed text-sub">{c.d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal>
            <div className="mt-10 flex gap-4 rounded-2xl border border-accent/30 bg-accent/5 p-6">
              <ShieldCheck size={22} strokeWidth={1.8} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <div className="text-[15px] leading-relaxed text-sub">
                <p className="font-semibold text-ink">공식 정보 안내</p>
                <p className="mt-1.5">
                  두꺼비의 공식 연락처는{" "}
                  <a href={site.phoneHref} className="font-medium text-ink underline underline-offset-4">
                    {site.phone}
                  </a>{" "}
                  하나이며, 가격과 영업 정보는 이 홈페이지에서 직접 관리합니다. 다른 사이트에 다른 금액이나
                  번호가 보인다면 예약 전에 공식 번호로 확인해 주세요.
                </p>
                <p className="mt-3 text-[13px]">
                  최종 업데이트 <time dateTime={site.updatedAt}>{site.updatedAtLabel}</time> · 만 19세 이상 이용 가능
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
