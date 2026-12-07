"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-soft",
        scrolled || open
          ? "border-b border-line bg-bg/70 backdrop-blur-xl shadow-[0_1px_24px_-8px_rgba(0,0,0,0.7)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[68px] max-w-content items-center justify-between px-5 sm:px-8 md:h-20 lg:px-12">
        <Link href="#top" className="flex flex-col leading-none" aria-label={`${site.nameKr} 홈`}>
          <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-sub">
            {site.nameEn}
          </span>
          <span className="text-xl font-bold tracking-tightest">{site.nameKr}</span>
        </Link>

        <nav className="hidden items-center gap-10 lg:flex" aria-label="주요 메뉴">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[15px] font-medium text-sub transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={site.phoneHref} variant="primary" size="md">
            <Phone size={16} strokeWidth={2} />
            예약문의
          </Button>
        </div>

        {/* 모바일: 스크롤 위치와 관계없이 상단에서 바로 전화 연결 */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={site.phoneHref}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white"
            aria-label={`전화 예약 ${site.phone}`}
          >
            <Phone size={18} strokeWidth={2} />
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
            className="border-t border-line bg-bg lg:hidden"
          >
            <nav className="mx-auto flex max-w-content flex-col gap-1 px-5 py-6 sm:px-8" aria-label="모바일 메뉴">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3.5 text-lg font-medium text-ink transition-colors hover:bg-soft"
                >
                  {l.label}
                </Link>
              ))}
              <Button href={site.phoneHref} variant="primary" size="lg" className="mt-3">
                <Phone size={18} strokeWidth={2} />
                {site.phone}
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
