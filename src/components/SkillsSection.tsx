import { useState } from 'react';
import { Mic2, Trophy, Utensils, ChevronDown, ChevronUp } from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/profile';

function getSkillIcon(id: string) {
  switch (id) {
    case 'bernyanyi':
      return Mic2;
    case 'berolahraga':
      return Trophy;
    default:
      return Utensils;
  }
}

export function SkillsSection() {
  const [expandedId, setExpandedId] = useState<string | null>('bernyanyi');

  const toggleFunFact = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="keahlian" className="border-y border-[#E5D9D0] bg-[#F3ECE6] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#63483B]">
              02 · Keahlian &amp; Minat
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#24140D] text-balance">
              Tiga hal yang bikin hari-hariku penuh energi
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#63483B]">
            Kombinasi suara, keringat, dan aroma kue panggang—masing-masing punya cerita serunya sendiri.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILLS.map((skill: SkillItem) => {
            const Icon = getSkillIcon(skill.id);
            const isExpanded = expandedId === skill.id;

            return (
              <article
                key={skill.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5D9D0] bg-[#FAF7F4] p-6 sm:p-7 transition-colors duration-150 hover:border-[#5C2E14]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-sm font-bold text-[#8B5A3C] tabular-nums">
                      {skill.number}.
                    </span>
                    <Icon className="h-5 w-5 text-[#5C2E14]" aria-hidden="true" />
                  </div>

                  <p className="mt-4 text-xs font-medium text-[#63483B]">
                    {skill.moodLabel}
                  </p>

                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#24140D]">
                    {skill.title}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-[#5C2E14]">
                    {skill.tagline}
                  </p>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4E3529]">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E5D9D0] pt-4">
                  <button
                    type="button"
                    onClick={() => toggleFunFact(skill.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 text-left text-sm font-semibold text-[#5C2E14] transition-colors duration-150 hover:text-[#24140D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C2E14]"
                  >
                    <span className="whitespace-nowrap">
                      {isExpanded ? 'Tutup catatan seru' : 'Intip catatan seru'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded && (
                    <p className="mt-2 text-sm leading-relaxed text-[#63483B]">
                      {skill.funFact}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
