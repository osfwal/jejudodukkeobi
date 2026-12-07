"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqData = { q: string; a: string };

/**
 * 답변은 열림 여부와 관계없이 항상 HTML에 렌더링하고, 화면에서만 접는다.
 * (이전처럼 열릴 때만 마운트하면 구글봇은 클릭하지 않으므로 답변 텍스트를 못 읽고,
 *  FAQPage 구조화 데이터의 "페이지에 보이는 내용과 일치" 조건도 어긋남)
 */
export function FaqList({ items }: { items: FaqData[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-accent"
              >
                <span className="text-lg font-medium md:text-xl">{item.q}</span>
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-transform duration-300 ease-soft",
                    isOpen && "rotate-45 border-accent text-accent"
                  )}
                  aria-hidden
                >
                  <Plus size={18} strokeWidth={1.8} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-soft",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 text-[15px] leading-relaxed text-sub md:text-base">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
