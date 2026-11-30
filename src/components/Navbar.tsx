import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#keahlian', label: 'Keahlian' },
  { href: '#karya', label: 'Karya' },
  { href: '#kontak', label: 'Kontak' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5D9D0] bg-[#FAF7F4]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zona 1: Wordmark satu baris */}
        <a
          href="#beranda"
          className="font-display text-lg font-bold tracking-tight text-[#24140D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C2E14]"
        >
          {PROFILE.shortBrand}
        </a>

        {/* Zona 2: Navigasi desktop 4 tautan */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#63483B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#24140D] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C2E14]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: 1 Aksi Utama + Tombol menu HP */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#kontak"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#5C2E14] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF7F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#43200D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C2E14]"
          >
            Sapa Abigail
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E5D9D0] bg-[#F3ECE6] text-[#24140D] transition-colors duration-150 hover:bg-[#E5D9D0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C2E14]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu dropdown mobile yang ringkas */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="border-t border-[#E5D9D0] bg-[#FAF7F4] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#24140D] transition-colors duration-150 hover:bg-[#F3ECE6] focus-visible:outline-2 focus-visible:outline-[#5C2E14]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
