import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function FeatureCard({
  icon: Icon,
  title,
  desc,
  className,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-card border border-line bg-surface p-8 transition-all duration-500 ease-soft hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]",
        className
      )}
    >
      <span className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.06] text-ink transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
        <Icon size={24} strokeWidth={1.6} aria-hidden />
      </span>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-sub">{desc}</p>
    </article>
  );
}
