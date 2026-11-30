import { useEffect, useState } from 'react';
import { ArrowUpRight, ImageOff, X } from 'lucide-react';
import { WORKS, type WorkItem } from '../data/profile';

type FilterCategory = 'Semua' | 'Musik' | 'Olahraga' | 'Kuliner';

const CATEGORIES: FilterCategory[] = ['Semua', 'Musik', 'Olahraga', 'Kuliner'];

export function WorksSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('Semua');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredWorks =
    activeFilter === 'Semua'
      ? WORKS
      : WORKS.filter((work) => work.category === activeFilter);

  useEffect(() => {
    if (!selectedWork) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedWork(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedWork]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="karya" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Header Bagian & Filter Interaktif */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs sm:text-sm font-medium text-[#63483B]">
            03 · Karya &amp; Pencapaian
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#24140D] text-balance">
            Tiga jejak karya dari panggung, lapangan, dan dapur
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter kategori karya"
          className="inline-flex w-full sm:w-auto items-center gap-1 overflow-x-auto rounded-lg bg-[#F3ECE6] p-1 border border-[#E5D9D0]"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`min-h-[40px] rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C2E14] ${
                  isActive
                    ? 'bg-[#5C2E14] text-[#FAF7F4]'
                    : 'text-[#63483B] hover:text-[#24140D]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento / Editorial Showcase Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {filteredWorks.map((work, index) => {
          const isFeaturedSlot = activeFilter === 'Semua' && index === 0;
          const colSpanClass = isFeaturedSlot ? 'lg:col-span-12' : 'lg:col-span-6';
          const hasImageError = failedImages[work.id];

          return (
            <article
              key={work.id}
              className={`${colSpanClass} group overflow-hidden rounded-2xl border border-[#E5D9D0] bg-white transition-colors duration-150 hover:border-[#5C2E14]/50`}
            >
              <button
                type="button"
                onClick={() => setSelectedWork(work)}
                className={`flex w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5C2E14] ${
                  isFeaturedSlot ? 'lg:grid lg:grid-cols-12 lg:items-stretch' : ''
                }`}
              >
                {/* Bingkai Media */}
                <div
                  className={`relative overflow-hidden bg-[#3B1F11] ${
                    isFeaturedSlot
                      ? 'aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  {!hasImageError ? (
                    <img
                      src={work.image}
                      alt={work.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(work.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full min-h-[220px] flex-col items-center justify-center bg-gradient-to-br from-[#5C2E14] to-[#24140D] p-6 text-center text-[#FAF7F4]">
                      <ImageOff className="h-8 w-8 text-[#E5D9D0]" aria-hidden="true" />
                      <p className="mt-2 font-display text-base font-semibold">{work.title}</p>
                    </div>
                  )}
                </div>

                {/* Bingkai Teks */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-7 ${
                    isFeaturedSlot ? 'lg:col-span-5 lg:p-8' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#63483B]">
                      <span>{work.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.yearLabel}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold leading-snug text-[#24140D] text-balance">
                      {work.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-[#5C2E14]">
                      {work.subtitle}
                    </p>

                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4E3529]">
                      {work.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EFE8E3] pt-4 text-sm font-semibold text-[#5C2E14]">
                    <span>Baca cerita lengkap</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>

      {/* Modal Lightbox Detail Karya */}
      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#24140D]/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5D9D0] bg-[#FAF7F4] text-[#24140D]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedWork(null)}
              aria-label="Tutup detail karya"
              className="absolute top-3 right-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-[#24140D]/85 text-[#FAF7F4] transition-colors duration-150 hover:bg-[#24140D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F4]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[4/3] w-full overflow-hidden bg-[#3B1F11]">
              {!failedImages[selectedWork.id] ? (
                <img
                  src={selectedWork.image}
                  alt={selectedWork.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(selectedWork.id)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-[#5C2E14] to-[#24140D] p-6 text-center text-[#FAF7F4]">
                  <ImageOff className="h-8 w-8 text-[#E5D9D0]" aria-hidden="true" />
                  <p className="mt-2 font-display text-base font-semibold">{selectedWork.title}</p>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-medium text-[#63483B]">
                <span>{selectedWork.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedWork.yearLabel}</span>
              </div>

              <h3
                id="work-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold leading-tight text-[#24140D] text-balance"
              >
                {selectedWork.title}
              </h3>

              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#4E3529]">
                {selectedWork.fullStory}
              </p>

              <div className="mt-6 border-t border-[#E5D9D0] pt-5">
                <h4 className="font-display text-sm font-bold text-[#24140D]">
                  Poin Menarik
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-[#4E3529]">
                  {selectedWork.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-display font-bold text-[#8B5A3C] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedWork(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#5C2E14] px-5 py-2.5 text-sm font-semibold text-[#FAF7F4] whitespace-nowrap transition-colors duration-150 hover:bg-[#43200D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C2E14]"
                >
                  Tutup Cerita
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
