"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section, SectionLabel, SectionTitle } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { gallery } from "@/lib/site";
import { cn } from "@/lib/utils";

const aspect: Record<string, string> = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  square: "aspect-square",
};

const ease = [0.22, 0.61, 0.36, 1] as const;

export default function Gallery() {
  return (
    <Section id="gallery">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal className="max-w-2xl">
          <SectionLabel>Gallery</SectionLabel>
          <SectionTitle>공간이 곧 분위기입니다</SectionTitle>
        </Reveal>
        <Reveal>
          <p className="max-w-sm text-[15px] leading-relaxed text-sub md:text-right">
            입구부터 로비, 프라이빗 룸까지. 두꺼비의 순간을 미리 만나보세요.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {gallery.map((g, i) => (
          <motion.figure
            key={g.src}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, ease, delay: (i % 3) * 0.1 }}
            className="group relative overflow-hidden rounded-img break-inside-avoid"
          >
            <div className={cn("relative w-full", aspect[g.span])}>
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[900ms] ease-soft group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
            <figcaption className="pointer-events-none absolute bottom-4 left-5 translate-y-2 text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {g.alt}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
