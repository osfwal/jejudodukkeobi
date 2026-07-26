import { MapPin, Phone, Clock } from "lucide-react";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CopyAddress } from "@/components/CopyAddress";
import { site } from "@/lib/site";

export default function Contact() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    site.mapQuery
  )}&z=16&output=embed`;

  return (
    <section id="contact" className="scroll-mt-24 py-20 md:py-[140px]">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-card border border-line bg-surface text-ink">
          <div className="grid lg:grid-cols-2">
            {/* 좌: CTA */}
            <div className="flex flex-col justify-between gap-12 p-9 sm:p-12 lg:p-16">
              <Reveal stagger>
                <RevealItem>
                  <span className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.24em] text-accent">
                    <span className="h-px w-6 bg-accent" aria-hidden />
                    Reservation
                  </span>
                </RevealItem>
                <RevealItem>
                  <h2 className="mt-6 text-section font-semibold text-balance">
                    24시간, 빠르고
                    <br />
                    정확한 예약 상담
                  </h2>
                </RevealItem>
                <RevealItem>
                  <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-white/70">
                    원하시는 시간과 인원, 구성을 알려주시면 가장 알맞은 자리를 준비해 두겠습니다.
                  </p>
                </RevealItem>
              </Reveal>

              <Reveal>
                <div className="flex flex-wrap gap-3">
                  <Button href={site.phoneHref} variant="accent" size="lg">
                    <Phone size={18} strokeWidth={2} />
                    {site.phone}
                  </Button>
                  <CopyAddress
                    address={site.address}
                    className="border-white/20 text-white hover:border-white"
                  />
                </div>
              </Reveal>
            </div>

            {/* 우: 정보 + 지도 */}
            <div className="border-t border-white/10 p-9 sm:p-12 lg:border-l lg:border-t-0 lg:p-16">
              <Reveal stagger className="space-y-7">
                <RevealItem as="div">
                  <InfoRow
                    icon={<MapPin size={18} strokeWidth={1.8} />}
                    label="제주도 비키니룸 두꺼비 오시는 길"
                    value={site.address}
                  />
                </RevealItem>
                <RevealItem as="div">
                  <InfoRow
                    icon={<Clock size={18} strokeWidth={1.8} />}
                    label="제주도 비키니룸 두꺼비 영업시간"
                    value={site.hoursLine}
                  />
                </RevealItem>
                <RevealItem as="div">
                  <InfoRow
                    icon={<Phone size={18} strokeWidth={1.8} />}
                    label="제주도 비키니룸 두꺼비 예약문의"
                    value={`${site.phone} · 연중무휴`}
                  />
                </RevealItem>
              </Reveal>

              <div className="mt-9 aspect-[16/10] overflow-hidden rounded-img border border-white/10 grayscale">
                <iframe
                  title="제주도 비키니룸 두꺼비 오시는 길 지도"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white">
        {icon}
      </span>
      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">{label}</h3>
        <p className="mt-1 text-[15px] text-white/90">{value}</p>
      </div>
    </div>
  );
}
