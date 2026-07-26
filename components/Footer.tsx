import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto w-full max-w-content px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-sub">
              {site.nameEn}
            </p>
            <p className="mt-2 text-3xl font-bold tracking-tightest">{site.nameKr}</p>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-sub">{site.tagline}</p>
          </div>

          <nav className="md:col-span-3" aria-label="푸터 메뉴">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-sub">Menu</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] text-ink transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-sub">Contact</p>
            <ul className="mt-5 space-y-3 text-[15px] text-ink">
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-accent">
                  {site.phone}
                </a>
              </li>
              <li className="text-sub">{site.address}</li>
              <li className="text-sub">{site.hoursLine}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-8 text-[13px] text-sub sm:flex-row sm:items-center sm:justify-between">
          <p>{site.copyright}</p>
          <p>만 19세 이상 이용 가능</p>
        </div>
      </div>
    </footer>
  );
}
