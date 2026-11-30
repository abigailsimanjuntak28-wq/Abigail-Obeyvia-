export function MarqueeRibbon() {
  const items = [
    'Humas & Komunikasi Digital UNJ',
    'Bernyanyi dengan sepenuh hati',
    'Semangat basket sejak SMP',
    'Kue cokelat hangat untuk keluarga',
    'Ramah, ceria, dan penuh cerita',
  ];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-[#E5D9D0] bg-[#5C2E14] py-3 text-[#FAF7F4]"
    >
      <div className="animate-marquee items-center gap-6 whitespace-nowrap text-xs sm:text-sm font-medium tracking-wide">
        {[...items, ...items].map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-6">
            <span>{item}</span>
            <span className="text-[#D1BEB0]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
