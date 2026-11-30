import { useState } from 'react';
import { ArrowDownRight, Coffee } from 'lucide-react';
import { PROFILE, QUICK_FACTS } from '../data/profile';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="beranda" className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8 lg:pt-16">
      {/* Split Hero 2-Kolom dengan items-stretch */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
        {/* Kolom Kiri: Hirarki Tipografi */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E5D9D0] bg-[#F3ECE6] p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#63483B]">
              <span>{PROFILE.major}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{PROFILE.university}</span>
            </p>

            <p className="mt-4 text-base sm:text-lg font-medium text-[#5C2E14]">
              {PROFILE.greeting}
            </p>

            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold leading-[1.12] tracking-tight text-[#24140D] text-balance">
              {PROFILE.fullName}
            </h1>

            <p className="mt-4 font-display text-lg sm:text-xl font-semibold leading-snug text-[#43200D] text-balance">
              {PROFILE.heroHeadline}
            </p>

            <p className="mt-4 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#4E3529]">
              {PROFILE.heroIntro}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#karya"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#5C2E14] px-5 py-2.5 text-sm font-semibold text-[#FAF7F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#43200D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C2E14]"
            >
              <span>Lihat Karya &amp; Cerita</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#tentang"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D1BEB0] bg-[#FAF7F4] px-5 py-2.5 text-sm font-semibold text-[#24140D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#5C2E14] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C2E14]"
            >
              Kenalan Dulu
            </a>
          </div>
        </div>

        {/* Kolom Kanan: Potret Editorial */}
        <div className="lg:col-span-5">
          <div className="relative h-full min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-2xl border border-[#E5D9D0] bg-[#3B1F11]">
            {!imgError ? (
              <img
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#5C2E14] to-[#24140D] p-8 text-center text-[#FAF7F4]">
                <Coffee className="h-10 w-10 text-[#E5D9D0]" aria-hidden="true" />
                <p className="mt-3 font-display text-xl font-semibold">{PROFILE.fullName}</p>
                <p className="mt-1 text-sm text-[#E5D9D0]">{PROFILE.major} · UNJ</p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24140D]/85 via-[#24140D]/35 to-transparent p-5 sm:p-6">
              <p className="text-xs font-medium text-[#E5D9D0]">
                Jakarta Timur · Mahasiswa Aktif UNJ
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#FAF7F4]">
                Siap diajak diskusi, nyanyi bareng, atau bahas resep kue.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Strip Ringkas 4 Kolom di bawah Hero Split */}
      <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#E5D9D0] bg-white p-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:p-6">
        {QUICK_FACTS.map((fact) => (
          <div
            key={fact.label}
            className="flex flex-col justify-between border-b border-[#EFE8E3] pb-3 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0 sm:border-r sm:pr-4 sm:last:border-r-0 sm:last:pr-0"
          >
            <span className="text-xs font-medium text-[#63483B]">{fact.label}</span>
            <span className="mt-1 font-display text-base font-bold text-[#24140D] tabular-nums">
              {fact.value}
            </span>
            <span className="mt-0.5 text-xs text-[#63483B]">{fact.note}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
