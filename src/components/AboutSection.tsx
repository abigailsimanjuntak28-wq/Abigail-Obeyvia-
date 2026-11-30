import { ABOUT_CONTENT } from '../data/profile';

export function AboutSection() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Kiri: Judul & Lead */}
        <div className="lg:col-span-5">
          <p className="text-xs sm:text-sm font-medium text-[#63483B]">
            01 · Tentang Saya
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-[#24140D] text-balance">
            {ABOUT_CONTENT.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg font-medium leading-relaxed text-[#5C2E14]">
            {ABOUT_CONTENT.lead}
          </p>
        </div>

        {/* Kanan: Narasi & Catatan Kecil (tanpa border-l-4) */}
        <div className="lg:col-span-7">
          <div className="space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#4E3529]">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E5D9D0] pt-6 sm:grid-cols-3 sm:gap-6">
            {ABOUT_CONTENT.notes.map((note) => (
              <div key={note.label}>
                <h3 className="font-display text-sm font-bold text-[#24140D]">
                  {note.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#63483B]">
                  {note.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
