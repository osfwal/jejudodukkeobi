import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  children,
  className,
  soft,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  soft?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 py-20 md:py-[140px] lg:py-[168px]",
        soft && "bg-soft",
        className
      )}
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.24em] text-accent">
      <span className="h-px w-6 bg-accent" aria-hidden />
      {children}
    </span>
  );
}

export function SectionTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2 className={cn("mt-5 text-section font-semibold text-balance", className)}>{children}</h2>
  );
}
