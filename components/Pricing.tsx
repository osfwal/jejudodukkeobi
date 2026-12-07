import { ShieldCheck } from "lucide-react";
import { Section, SectionLabel, SectionTitle } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { site, priceTiers } from "@/lib/site";

/**
 * 공식 이용 요금 섹션.
 * "제주도 비키니룸" 검색자가 가장 먼저 궁금해하는 '얼마인지'에 공식 출처로서 답하는 자리.
 * 기본 구성(주류·안주)·이용 시간·연장 규정은 매장 확인 전이라 단정하지 않고,
 * 예약 시 확인할 항목으로만 안내한다 — 확인되면 이 섹션에 실제 값으로 추가할 것.
 */
const checklist = [
  { t: "포함 구성", d: "인원별 금액에 어떤 주류와 안주가 기본으로 포함되는지" },
  { t: "이용 시간", d: "기본 이용 시간과 연장 가능 여부" },
  { t: "4인 이상", d: "단체 인원일 때의 금액과 룸 배정" },
  { t: "픽업 · 발렛", d: "무료 픽업을 원하시면 픽업 위치와 시간, 자가용이면 발렛 이용 여부" },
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
            <h3 className="mt-12 text-xl font-semibold md:text-2xl">예약 전화에서 함께 확인하세요</h3>
            <p className="mt-4 text-[17px] leading-[1.8] text-sub">
              비키니룸은 업소마다 기본 구성과 시간 기준이 달라서, 같은 금액이라도 실제로 받는 서비스가
              다를 수 있습니다. 두꺼비는 예약 전화에서 아래 내용을 먼저 안내해 드리고, 안내드린 금액
              그대로 이용하실 수 있습니다. 처음 방문하신다면 이 네 가지를 함께 확인해 보세요.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {checklist.map((c) => (
                <li key={c.t} className="rounded-2xl border border-line bg-surface p-5">
                  <span className="block text-[15px] font-semibold">{c.t}</span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-sub">{c.d}</span>
                </li>
              ))}
            </ul>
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
