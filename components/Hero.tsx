"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { site, priceTiers } from "@/lib/site";

const ease = [0.22, 0.61, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // 모션 최소화 설정 사용자에게는 배경 영상을 첫 프레임에서 정지 (자동재생 X)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    // autoPlay 속성이 무시되는 환경(하이드레이션 타이밍 등) 대비 — 음소거 상태를 확실히 한 뒤 직접 재생
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* 배경 영상 — 처음부터 바로 재생 (preload="auto" 유지). 포스터는 영상 첫 프레임이라 전환 튐 없음.
          MP4(H.264) 단일 소스: WebM을 먼저 두면 일부 사파리가 WebM을 골라 놓고 재생 실패 후 MP4로 넘어가지 않는 문제가 있어 제외.
          원본 1.73MB -> 재압축 702KB. 파일명 -v2: /videos/* 는 1년 immutable 캐시라 같은 이름으로 덮어쓰면 재방문자에게 갱신이 안 됨 */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10 h-[118%]">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster.webp"
          className="h-full w-full object-cover"
          aria-hidden
        >
          <source src="/videos/hero-v2.mp4" type="video/mp4" />
        </video>
      </motion.div>
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/35 to-black/75"
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_20%_10%,rgba(255,78,99,0.18),transparent_60%)]" aria-hidden />

      <div className="mx-auto w-full max-w-content px-5 pt-28 pb-20 sm:px-8 md:pt-32 lg:px-12">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.3em] text-white/80"
          >
            <span className="h-px w-8 bg-accent" aria-hidden />
            Jeju · Sin-Jeju
          </motion.p>

          {/* H1은 애니메이션 없이 처음부터 표시 — 투명 상태로 시작하면 스크립트 로드 전까지 LCP가 늦어짐 */}
          <h1 className="mt-6 text-hero font-bold text-white text-balance">
            제주도 비키니룸
            <br />
            <span className="text-accent">두꺼비</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.14 }}
            className="mt-4 text-sm font-medium text-white/55"
          >
            제주도 비키니룸 두꺼비 공식홈페이지
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.18 }}
            className="mt-7 max-w-xl text-lg font-light leading-relaxed text-white/85 md:text-xl"
          >
            제주공항에서 차로 약 10분, 신제주 신광로에 있는 프라이빗 비키니룸 라운지입니다. 인원별
            정찰 가격에 무료 픽업과 발렛까지, 처음 오시는 분도 편하게 이용하실 수 있도록 준비했습니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.28 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Button href={site.phoneHref} variant="accent" size="lg">
              <Phone size={18} strokeWidth={2} />
              바로 전화문의
            </Button>
            <Button href="#intro" variant="outline" size="lg" className="border-white/25 text-white hover:border-white">
              둘러보기
              <ArrowRight size={18} strokeWidth={2} />
            </Button>
          </motion.div>

          {/* 가격 요약 */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.36 }}
            className="mt-12 text-xs font-medium uppercase tracking-[0.2em] text-white/50"
          >
            공식 인원별 가격
          </motion.p>
          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.4 }}
            className="mt-3 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
            aria-label="공식 인원별 가격"
          >
            {priceTiers.map((p) => (
              <li
                key={p.label}
                className="rounded-3xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-md"
              >
                <span className="block text-xs font-light tracking-widest text-white/70">{p.label}</span>
                <span className="mt-1.5 block text-lg font-semibold text-white">{p.display}</span>
              </li>
            ))}
          </motion.ul>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.5 }}
            className="mt-3 text-xs text-white/45"
          >
            * 양주 1병 · 과일 안주 · 소주/맥주 · 주대·TC·룸비 포함, 기본 60분 ·{" "}
            <a href="#pricing" className="underline underline-offset-4 hover:text-white/80">
              요금 안내 보기
            </a>
          </motion.p>
        </div>
      </div>
    </section>
  );
}
