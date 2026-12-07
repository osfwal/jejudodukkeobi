import {
  CarFront,
  ParkingSquare,
  BadgeCheck,
  Clock,
  type LucideIcon,
} from "lucide-react";

/** 브랜드 · 연락처 (실제 정보로 교체하는 유일한 지점) */
export const site = {
  nameKr: "비키니룸 두꺼비",
  nameEn: "Dukkeobi",
  fullTitle: "제주도 비키니룸 두꺼비 공식홈페이지",
  tagline: "제주 프리미엄 비키니룸 라운지",
  phone: "010-9049-1953",
  phoneHref: "tel:01090491953",
  address: "제주특별자치도 제주시 신광로 75",
  addressShort: "제주시 신광로 75",
  hoursLine: "연중무휴 24시간 영업 · 24시간 예약",
  mapQuery: "제주시 신광로 75",
  copyright: "© 2026 제주도 비키니룸 두꺼비 Dukkeobi. All rights reserved.",
  /**
   * 페이지 내용을 실제로 고친 날짜. 사이트맵 lastmod · JSON-LD dateModified · 화면 표기가 모두 이 값을 씀.
   * 내용 변경 없이 날짜만 올리면 구글이 lastmod를 신뢰하지 않게 되므로, 실제 수정할 때만 갱신할 것.
   */
  updatedAt: "2026-12-07",
  updatedAtLabel: "2026년 12월 7일",
} as const;

/** 인원별 공식 정찰 가격 — 히어로 · 요금 섹션 · JSON-LD Offer 가 모두 이 값을 씀 (한 곳만 고치면 됨) */
export type PriceTier = { label: string; display: string; amount?: number };
export const priceTiers: PriceTier[] = [
  { label: "1인", display: "₩330,000", amount: 330000 },
  { label: "2인", display: "₩450,000", amount: 450000 },
  { label: "3인", display: "₩570,000", amount: 570000 },
  { label: "4인~", display: "문의" },
];

/**
 * 실제 매장 사진 (public/images/). 두꺼비가 보유한 실사진은 이 1장(+영상)이 전부입니다.
 * 입구/로비/리셉션/프라이빗 룸 사진은 없어서 임의로 만들지 않았고, 있는 사진 1장을
 * 인트로에 재사용합니다. 실사진이 더 생기면 슬롯을 분리하세요.
 *  jejudo-bikini-room-dukkeobi-pool-lounge.jpg — 야외 라운지 풀사이드 전경  ✅ 실사진 적용됨
 *
 * hero 배경은 public/videos/hero-v2.mp4 (자동재생·음소거·반복, 포스터 hero-poster.webp).
 */
export const images = {
  intro: "/images/jejudo-bikini-room-dukkeobi-pool-lounge.jpg",
};

export type NavLink = { label: string; href: string };
export const navLinks: NavLink[] = [
  { label: "소개", href: "#intro" },
  { label: "요금", href: "#pricing" },
  { label: "서비스", href: "#features" },
  { label: "이용안내", href: "#process" },
  { label: "이용 가이드", href: "#guide" },
  { label: "FAQ", href: "#faq" },
];

export type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
};
export const features: Feature[] = [
  {
    icon: CarFront,
    title: "제주도권 무료 픽업",
    desc: "제주 전역, 예약 고객께 무료 픽업. 편안하고 안전한 이동을 준비했습니다.",
  },
  {
    icon: ParkingSquare,
    title: "무료 발렛파킹",
    desc: "자가용 방문 고객을 위한 전문 발렛 서비스. 도착부터 출차까지 매끄럽게.",
  },
  {
    icon: BadgeCheck,
    title: "투명한 정찰제",
    desc: "인원별 고정 가격. 추가 비용 걱정 없이 처음 안내받은 그대로.",
  },
  {
    icon: Clock,
    title: "24시간 예약 상담",
    desc: "언제 연락하셔도 빠르고 정확하게. 원하는 시간과 구성을 미리 조율합니다.",
  },
];

export type Step = { no: string; title: string; desc: string };
export const steps: Step[] = [
  { no: "01", title: "예약 문의", desc: "전화 또는 메시지로 방문 시간과 인원, 원하는 구성을 알려주세요." },
  { no: "02", title: "픽업 & 도착", desc: "제주도권 무료 픽업 또는 발렛으로 편하게 도착. 룸을 준비해 둡니다." },
  { no: "03", title: "온전한 하루", desc: "정찰제 안에서 방해받지 않는 프라이빗한 시간을 즐기세요." },
];

export type Faq = { q: string; a: string };
export const faqs: Faq[] = [
  { q: "예약은 어떻게 하나요?", a: `전화(${site.phone})로 24시간 예약 가능합니다. 방문 시간과 인원을 미리 알려주시면 더 원활하게 안내해 드립니다.` },
  { q: "가격은 어떻게 되나요?", a: "인원별 정찰제로 안내해 드립니다. 1인 33만원, 2인 45만원, 3인 57만원부터이며, 4인 이상과 자세한 주대는 전화로 문의해 주세요." },
  {
    q: "비키니룸이 무엇인가요? 일반 퍼블릭과 어떻게 다른가요?",
    a: "비키니룸은 응대 직원이 비키니 콘셉트 의상으로 서비스하는 프라이빗 룸 형태의 라운지를 뜻합니다. 일반 퍼블릭·하이퍼블릭과는 콘셉트가 다르며, 두꺼비는 인원별 정찰제 안에서 독립된 프라이빗 룸을 제공합니다.",
  },
  { q: "픽업 서비스가 정말 무료인가요?", a: "네. 제주도권 예약 고객께는 무료 픽업을, 자가용 방문 고객께는 무료 발렛파킹을 제공합니다. 픽업은 사전 예약이 필요합니다." },
  { q: "영업 시간이 어떻게 되나요?", a: "연중무휴 24시간 운영합니다. 언제 연락 주셔도 편하게 안내해 드립니다." },
  { q: "위치가 어디인가요?", a: `${site.address}. 제주공항에서 차량으로 약 10분 거리입니다.` },
  { q: "단체 예약도 가능한가요?", a: "가능합니다. 인원과 일정에 맞춘 구성과 혜택을 안내해 드리니 전화로 문의해 주세요." },
  {
    q: "제주도 비키니룸 정찰제, 방문 후에 금액이 달라지지 않나요?",
    a: "두꺼비는 예약 시 안내드린 인원별 금액 그대로 이용하실 수 있는 정찰제를 운영합니다. 방문 후 추가 금액을 요구하지 않으며, 궁금한 비용은 방문 전 전화로 미리 전부 확인하실 수 있습니다.",
  },
  {
    q: "제주도 비키니룸을 처음 이용하는데, 예약은 얼마나 전에 해야 하나요?",
    a: "당일 예약도 가능합니다. 다만 원하시는 시간과 인원이 있다면 몇 시간 전에 미리 연락 주시는 것을 권장합니다. 처음 이용하시는 분도 전화로 편하게 문의하시면 이용 방법부터 차근차근 안내해 드립니다.",
  },
  {
    q: "다른 사이트에 적힌 두꺼비 가격·연락처가 여기와 다른데, 어느 쪽이 맞나요?",
    a: `이 홈페이지에 안내된 인원별 가격과 전화번호(${site.phone})가 두꺼비가 직접 관리하는 공식 정보입니다. 다른 사이트에 다른 금액이나 번호가 적혀 있다면 두꺼비가 관리하는 정보가 아니므로, 예약 전에 공식 번호로 한 번 더 확인해 주세요.`,
  },
  {
    q: "이용 가능한 나이가 정해져 있나요?",
    a: "만 19세 이상 성인만 이용하실 수 있습니다. 방문하실 때 신분증 확인을 요청드릴 수 있으니 지참해 주세요.",
  },
];
