import Link from "next/link";
import { Section, SectionLabel, SectionTitle } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

/**
 * 검색엔진이 읽을 실질 본문 섹션.
 * 메인 키워드: 제주도 비키니룸 / 제주 비키니룸 / 제주도 두꺼비 / 제주 두꺼비
 * "제주도 유흥"은 이 사이트 주제가 아니고 형제 포털(jejudoyuheung.co.kr)의 메인 키워드라 겨냥하지 않음.
 * 키워드를 억지로 반복하지 않고, 검색 의도(무엇을·어디서·얼마에)에 답하도록 작성.
 */
export default function SeoContent() {
  return (
    <Section id="guide" soft>
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionLabel>Guide</SectionLabel>
          <SectionTitle>
            제주도 비키니룸,
            <br />
            처음이라면 알아두세요
          </SectionTitle>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-sub">
            처음 찾는 분도 헤매지 않도록, 비키니룸이 어떤 곳인지부터 두꺼비의 위치와 이용 방법까지
            정리했습니다.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-7">
          <div className="space-y-12">
            <article>
              <h3 className="text-xl font-semibold md:text-2xl">제주 비키니룸의 중심, 신제주 신광로</h3>
              <p className="mt-4 text-[17px] leading-[1.8] text-sub">
                제주에서 밤 시간을 보낼 곳을 찾는 분들이 가장 먼저 살펴보는 곳 중 하나가 신제주입니다.
                제주공항에서 차량으로 약 10분 거리라 이동이 편하고, 주변에 숙소가 많아 방문 후 복귀도
                수월합니다. 두꺼비는 신제주 연동을 남북으로 지나는 큰길인 신광로,{" "}
                <strong className="font-medium text-ink">{site.address}</strong>에 있습니다. 차가 없으셔도
                제주도 안이라면 어디서든, 24시간 무료 픽업을 요청하실 수 있습니다.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-semibold md:text-2xl">제주도 비키니룸이란 무엇인가요</h3>
              <p className="mt-4 text-[17px] leading-[1.8] text-sub">
                비키니룸은 응대 직원이 수영복·리조트 분위기의 테마 의상을 입고, 독립된 프라이빗 룸에서
                음료와 대화를 함께하는 콘셉트 라운지입니다. 이름 때문에 야외 시설을 떠올리기 쉽지만
                실제 이용은 실내 룸에서 이뤄지기 때문에 계절이나 날씨와 상관없이 일 년 내내 같은
                분위기로 이용하실 수 있습니다. 업소마다 구성과 요금 체계가 달라 처음에는 비교가
                어려운데, 두꺼비는 인원별 정찰 가격을{" "}
                <Link href="#pricing" className="text-accent underline-offset-4 hover:underline">
                  공식 요금 안내
                </Link>
                에 공개해 두었습니다. 자세한 구성은{" "}
                <Link href="#features" className="text-accent underline-offset-4 hover:underline">
                  서비스 안내
                </Link>
                와{" "}
                <Link href="#faq" className="text-accent underline-offset-4 hover:underline">
                  자주 묻는 질문
                </Link>
                에서 확인하세요. 제주 비키니룸을 처음 이용하시는 분도 편하게 안내해 드립니다.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-semibold md:text-2xl">비키니룸과 퍼블릭, 무엇이 다른가요</h3>
              <p className="mt-4 text-[17px] leading-[1.8] text-sub">
                퍼블릭·하이퍼블릭이 인테리어와 공간 구성에 무게를 둔 형태라면, 비키니룸은 응대
                콘셉트 자체가 다른 별개의 업종입니다. 제주도 두꺼비는 프리미엄 인테리어와 독립된
                프라이빗 룸을 갖추고, 인원별 정찰제 안에서 격을 갖춘 시간을 제공합니다. 자세한 차이는{" "}
                <Link href="#faq" className="text-accent underline-offset-4 hover:underline">
                  FAQ
                </Link>
                에서도 확인하실 수 있습니다.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-semibold md:text-2xl">이런 분들께 잘 맞습니다</h3>
              <p className="mt-4 text-[17px] leading-[1.8] text-sub">
                평범한 술자리보다 분위기가 확실히 다른 자리를 원하실 때, 생일이나 여행 마지막 밤처럼
                기억에 남기고 싶은 날, 일행끼리만 조용히 시간을 보내고 싶을 때 찾으시는 분이 많습니다.
                룸이 개별로 분리돼 있어 다른 손님과 마주칠 일이 적고, 신광로는 같은 연동 안에서도 번화가
                한복판보다 차분한 편이라 오가는 길도 부담이 덜합니다. 만 19세 이상 성인만 이용하실 수 있습니다.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-semibold md:text-2xl">
                제주도 두꺼비를 선택하는 이유
              </h3>
              <p className="mt-4 text-[17px] leading-[1.8] text-sub">
                첫째, 가격을 숨기지 않습니다. 인원별 금액을{" "}
                <Link href="#pricing" className="text-accent underline-offset-4 hover:underline">
                  공식 요금 안내
                </Link>
                에 그대로 공개하고, 그 금액 안에 양주와 안주를 비롯한 이용 비용이 모두 들어 있어 따로
                붙는 비용이 없습니다. 둘째, 오가는 길이 편합니다. 공항에서 가깝고, 제주도 어디서든 픽업을
                요청하실 수 있으며, 차가 있으면 발렛을 이용하실 수 있어 이동 걱정이 없습니다. 셋째, 시간 제약이 없습니다. 연중무휴 24시간 운영이라 늦은 밤
                도착하는 일정이나 여행 마지막 날 새벽에도 예약하실 수 있습니다. 인원을 미리 알려주시면
                그에 맞는 룸을 준비해 둡니다.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-semibold md:text-2xl">예약과 방문 안내</h3>
              <p className="mt-4 text-[17px] leading-[1.8] text-sub">
                예약은 24시간 가능합니다. 방문 시간과 인원을 알려주시면 룸을 준비해
                둡니다. 영업은 연중무휴 24시간이며, 언제 방문하셔도 온전한 시간을 보내실 수
                있습니다. 문의는{" "}
                <a
                  href={site.phoneHref}
                  className="font-medium text-ink underline underline-offset-4"
                >
                  {site.phone}
                </a>
                로 연락 주시면 빠르게 안내해 드립니다.
              </p>
              <p className="mt-4 text-[17px] leading-[1.8] text-sub">
                방문하실 때는 신분증을 챙겨 주세요. 자가용으로 오셨다면 발렛에 맡겨 두시고, 귀가하실
                때는 직접 운전하지 마시고 대리운전이나 택시를 이용해 주세요.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
