import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[#E5D9D0] bg-[#FAF7F4] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-[#63483B] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display font-semibold text-[#24140D]">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 text-xs text-[#63483B]">
            {PROFILE.major} · {PROFILE.university}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#24140D] hover:underline hover:underline-offset-4"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#24140D] hover:underline hover:underline-offset-4"
          >
            {PROFILE.instagramHandle}
          </a>
          <a
            href="#beranda"
            className="text-[#5C2E14] font-semibold hover:underline hover:underline-offset-4"
          >
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
