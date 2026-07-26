"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

const ease = [0.22, 0.61, 0.36, 1] as const;

const prices = [
  { n: "1인", v: "₩320,000" },
  { n: "2인", v: "₩440,000" },
  { n: "3인", v: "₩560,000" },
  { n: "4인~", v: "문의" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  useEffect(() => {
    // 모션 최소화 설정 사용자에게는 배경 영상을 첫 프레임에서 정지 (자동재생 X)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
    }
  }, []);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* 배경 영상 — 사진 없이 처음부터 바로 재생 */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10 h-[118%]">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
          aria-hidden
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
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

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.08 }}
            className="mt-6 text-hero font-bold text-white text-balance"
          >
            제주도 비키니룸
            <br />
            <span className="text-accent">두꺼비</span>
          </motion.h1>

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
            제주에서 보내는 가장 특별한 밤. 신제주 제주 비키니룸의 기준, 제주도 두꺼비
            (영문 <strong className="font-semibold text-white">Dukkeobi</strong>, 제주 두꺼비·제주 비키니룸 두꺼비로도
            검색해 찾아오시는 프리미엄 비키니룸 라운지)에서 방해받지 않는 온전한 시간을 경험하세요.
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
            제주도 비키니룸 두꺼비 인원수별 가격
          </motion.p>
          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.4 }}
            className="mt-3 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
            aria-label="제주도 비키니룸 두꺼비 인원수별 가격"
          >
            {prices.map((p) => (
              <li
                key={p.n}
                className="rounded-3xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-md"
              >
                <span className="block text-xs font-light tracking-widest text-white/70">{p.n}</span>
                <span className="mt-1.5 block text-lg font-semibold text-white">{p.v}</span>
              </li>
            ))}
          </motion.ul>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.5 }}
            className="mt-3 text-xs text-white/45"
          >
            * 자세한 주대는 문의주세요
          </motion.p>
        </div>
      </div>
    </section>
  );
}
