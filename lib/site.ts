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
  nameEn: "TOAD",
  fullTitle: "제주도 비키니룸 두꺼비 공식홈페이지",
  tagline: "제주 프리미엄 비키니룸 라운지",
  phone: "010-9049-1953",
  phoneHref: "tel:01090491953",
  address: "제주특별자치도 제주시 신광로 75",
  addressShort: "제주시 신광로 75",
  hoursLine: "연중무휴 24시간 영업 · 24시간 예약",
  mapQuery: "제주시 신광로 75",
  copyright: "© 2026 제주도 비키니룸 두꺼비 TOAD. All rights reserved.",
} as const;

/**
 * 실제 매장 사진 (public/images/ 에 아래 파일명으로 저장하세요)
 *  facade.jpg        — 야외 라운지 풀사이드 전경  ✅ 실사진 적용됨 (hero 배경 영상의 포스터 프레임으로도 사용)
 *  entrance.jpg      — 입구                      ⚠️ 아직 플레이스홀더
 *  lobby-art.jpg     — 로비                      ⚠️ 아직 플레이스홀더
 *  reception.jpg     — 리셉션 데스크              ⚠️ 아직 플레이스홀더
 *  room-lounge.jpg   — 프라이빗 룸                ⚠️ 아직 플레이스홀더
 *
 * hero 배경은 public/videos/hero.mp4 (자동재생·음소거·반복) — facade.jpg는 그 poster 프레임.
 */
export const images = {
  hero: "/images/facade.jpg",
  heroPortrait: "/images/reception.jpg",
  intro: "/images/lobby-art.jpg",
};

export type NavLink = { label: string; href: string };
export const navLinks: NavLink[] = [
  { label: "소개", href: "#intro" },
  { label: "서비스", href: "#features" },
  { label: "갤러리", href: "#gallery" },
  { label: "이용안내", href: "#process" },
  { label: "유흥 가이드", href: "#guide" },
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

export type GalleryItem = { src: string; alt: string; span: "tall" | "wide" | "square" };
export const gallery: GalleryItem[] = [
  { src: "/images/facade.jpg", alt: "제주도 비키니룸 두꺼비 야외 라운지 풀사이드 전경", span: "tall" },
  { src: "/images/reception.jpg", alt: "제주 비키니룸 두꺼비 리셉션 데스크", span: "square" },
  { src: "/images/lobby-art.jpg", alt: "제주 비키니룸 두꺼비 로비", span: "wide" },
  { src: "/images/entrance.jpg", alt: "제주시 신제주 비키니룸 두꺼비 입구", span: "square" },
  { src: "/images/room-lounge.jpg", alt: "제주도 비키니룸 두꺼비 프라이빗 룸 내부", span: "tall" },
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
  { q: "가격은 어떻게 되나요?", a: "인원별 정찰제로 안내해 드립니다. 1인 32만원, 2인 44만원, 3인 56만원부터이며, 4인 이상과 자세한 주대는 전화로 문의해 주세요." },
  {
    q: "비키니룸이 무엇인가요? 일반 퍼블릭과 어떻게 다른가요?",
    a: "비키니룸은 응대 직원이 비키니 콘셉트 의상으로 서비스하는 프라이빗 룸 형태의 라운지를 뜻합니다. 일반 퍼블릭·하이퍼블릭과는 콘셉트가 다르며, 두꺼비는 인원별 정찰제 안에서 독립된 프라이빗 룸을 제공합니다.",
  },
  {
    q: "제주도 두꺼비, 영문 표기 TOAD도 같은 곳인가요?",
    a: "네, 같은 곳입니다. 두꺼비를 영문으로 옮기면 TOAD이며, 제주도 두꺼비·제주 두꺼비·제주도 비키니룸 두꺼비·TOAD 모두 같은 매장을 가리킵니다.",
  },
  { q: "픽업 서비스가 정말 무료인가요?", a: "네. 제주도권 예약 고객께는 무료 픽업을, 자가용 방문 고객께는 무료 발렛파킹을 제공합니다. 픽업은 사전 예약이 필요합니다." },
  { q: "영업 시간이 어떻게 되나요?", a: "연중무휴 24시간 운영합니다. 언제 연락 주셔도 편하게 안내해 드립니다." },
  { q: "위치가 어디인가요?", a: `${site.address}. 제주공항에서 차량으로 약 10분 거리입니다.` },
  { q: "단체 예약도 가능한가요?", a: "가능합니다. 인원과 일정에 맞춘 구성과 혜택을 안내해 드리니 전화로 문의해 주세요." },
];
