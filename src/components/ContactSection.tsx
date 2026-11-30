import { useState, type FormEvent } from 'react';
import { Check, Copy, Instagram, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

const TOPICS = [
  'Kolaborasi Humas & Komunikasi',
  'Ngobrol Soal Musik & Bernyanyi',
  'Jadwal Main Basket Bareng',
  'Tukar Resep Kue Cokelat',
];

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'ig' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState<string | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'ig') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = senderName.trim() || 'Teman Baru';
    const cleanMessage =
      message.trim() ||
      'Halo Abigail! Salam kenal, aku baru mampir ke website pribadimu.';

    const subject = encodeURIComponent(`[Sapaan Website] ${selectedTopic} — dari ${cleanName}`);
    const body = encodeURIComponent(
      `Halo Abigail,\n\nSaya ${cleanName}.\nTopik: ${selectedTopic}\n\n${cleanMessage}\n\nSalam hangat!`
    );

    setSentNotice(
      `Terima kasih, ${cleanName}! Aplikasi emailmu sudah disiapkan untuk mengirim pesan ke ${PROFILE.email}.`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="kontak" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
      <div className="rounded-2xl bg-[#24140D] p-6 text-[#FAF7F4] sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Info Kontak Langsung */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#D1BEB0]">
                04 · Kontak &amp; Sapaan
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
                Yuk kenalan atau ngobrol santai bareng Abigail!
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#E5D9D0]">
                Pintu kotak masukku selalu terbuka untuk ajakan kolaborasi proyek Humas dan Komunikasi Digital, diskusi kreatif, jadwal tanding basket persahabatan, atau sekadar nanya takaran cokelat bubuk yang pas biar kue nggak seret.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {/* Kartu Email */}
              <div className="flex flex-col gap-3 rounded-xl border border-[#43200D] bg-[#311B11] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-xs font-medium text-[#D1BEB0]">
                    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Email Pribadi</span>
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block truncate text-sm sm:text-base font-semibold text-[#FAF7F4] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#FAF7F4]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#5C2E14] bg-[#43200D] px-4 py-2 text-xs font-semibold text-[#FAF7F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5C2E14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F4]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Kartu Instagram */}
              <div className="flex flex-col gap-3 rounded-xl border border-[#43200D] bg-[#311B11] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-xs font-medium text-[#D1BEB0]">
                    <Instagram className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Instagram</span>
                  </p>
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block truncate text-sm sm:text-base font-semibold text-[#FAF7F4] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#FAF7F4]"
                  >
                    {PROFILE.instagramHandle}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.instagramHandle, 'ig')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#5C2E14] bg-[#43200D] px-4 py-2 text-xs font-semibold text-[#FAF7F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5C2E14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F4]"
                >
                  {copiedField === 'ig' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Salin Akun</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Formulir Sapaan Ramah */}
          <div className="rounded-xl border border-[#43200D] bg-[#311B11] p-5 sm:p-7 lg:col-span-6">
            <h3 className="font-display text-xl font-bold text-[#FAF7F4]">
              Kirim Sapaan Singkat
            </h3>
            <p className="mt-1 text-sm text-[#D1BEB0]">
              Tulis pesan hangatmu di sini—langsung terhubung ke email pribadiku.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="sender-name"
                  className="block text-xs font-medium text-[#E5D9D0]"
                >
                  Nama Kamu
                </label>
                <input
                  id="sender-name"
                  type="text"
                  value={senderName}
                  onChange={(event) => setSenderName(event.target.value)}
                  placeholder="Misalnya: Raka dari UNJ"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#5C2E14] bg-[#24140D] px-3.5 py-2.5 text-sm text-[#FAF7F4] placeholder:text-[#9E8070] focus:border-[#D1BEB0] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="topic-select"
                  className="block text-xs font-medium text-[#E5D9D0]"
                >
                  Topik Obrolan
                </label>
                <select
                  id="topic-select"
                  value={selectedTopic}
                  onChange={(event) => setSelectedTopic(event.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#5C2E14] bg-[#24140D] px-3.5 py-2.5 text-sm text-[#FAF7F4] focus:border-[#D1BEB0] focus:outline-none"
                >
                  {TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sender-message"
                  className="block text-xs font-medium text-[#E5D9D0]"
                >
                  Pesanmu
                </label>
                <textarea
                  id="sender-message"
                  rows={3}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Halo Abigail! Mau ngajak ngobrol soal..."
                  className="mt-1.5 w-full rounded-lg border border-[#5C2E14] bg-[#24140D] px-3.5 py-2.5 text-sm text-[#FAF7F4] placeholder:text-[#9E8070] focus:border-[#D1BEB0] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#FAF7F4] px-5 py-2.5 text-sm font-bold text-[#24140D] whitespace-nowrap transition-colors duration-150 hover:bg-[#E5D9D0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F4]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Kirim Sapaan via Email</span>
              </button>

              {sentNotice && (
                <p
                  role="status"
                  className="rounded-lg border border-[#5C2E14] bg-[#24140D] p-3 text-xs leading-relaxed text-[#E5D9D0]"
                >
                  {sentNotice}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
