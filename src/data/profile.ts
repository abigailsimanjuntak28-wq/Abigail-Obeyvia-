export interface SkillItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  funFact: string;
  moodLabel: string;
}

export interface WorkItem {
  id: string;
  category: 'Musik' | 'Olahraga' | 'Kuliner';
  yearLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  fullStory: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const PROFILE = {
  fullName: 'Abigail Obeyvia Simanjuntak',
  shortBrand: 'Abigail O.S.',
  major: 'Humas & Komunikasi Digital',
  university: 'Universitas Negeri Jakarta (UNJ)',
  greeting: 'Halo, selamat datang di ruang kecilku!',
  heroHeadline: 'Bercerita lewat kata, bernada di panggung, dan berkarya dari dapur.',
  heroIntro:
    'Saya Abigail Obeyvia Simanjuntak, mahasiswa Humas dan Komunikasi Digital UNJ. Di luar tugas kuliah soal strategi komunikasi dan public speaking, saya paling betah memegang mikrofon, mengejar bola basket, atau menimbang adonan kue cokelat biar hidup tetap manis.',
  heroImage: '/src/assets/images/hero_abigail_portrait_1796061136075.jpg',
  heroImageAlt: 'Potret ramah Abigail Obeyvia Simanjuntak mengenakan sweter rajut cokelat',
  email: 'abigailsimanjuntak28@gmail.com',
  instagramHandle: '@abigail_o.s',
  instagramUrl: 'https://instagram.com/abigail_o.s',
};

export const QUICK_FACTS = [
  {
    label: 'Program Studi',
    value: 'Humas & Komunikasi Digital',
    note: 'Universitas Negeri Jakarta',
  },
  {
    label: 'Energi Utama',
    value: '3 Hobi Aktif',
    note: 'Bernyanyi · Olahraga · Memasak',
  },
  {
    label: 'Rekam Jejak',
    value: 'Juara 2 Vokal & Tim Basket',
    note: 'Plus kepala bagian kue keluarga',
  },
  {
    label: 'Suasana Hati',
    value: 'Ceria & Penuh Humor',
    note: 'Sedia es cokelat setiap saat',
  },
];

export const ABOUT_CONTENT = {
  heading: 'Mengenal Abigail lebih dekat',
  lead: 'Katanya anak Humas harus jago membangun citra. Kalau versiku, citra terbaik dimulai dari tawa yang tulus dan kue hangat di meja ruang tamu.',
  paragraphs: [
    'Sebagai mahasiswa Humas dan Komunikasi Digital di UNJ, keseharian saya akrab dengan dunia komunikasi publik, penulisan pesan yang ramah, dan membangun relasi yang menyenangkan dengan banyak orang. Bagi saya, komunikasi yang baik bukan sekadar kalimat rapi, tapi kehangatan yang benar-benar terasa.',
    'Di luar kampus, hidup saya terbagi dalam tiga rute favorit: latihan vokal saat suasana hati lagi mellow atau ceria, menjaga kebugaran lewat olahraga (apalagi sejak SMP sudah terbiasa lari kejar-kejaran bola di lapangan basket), dan bereksperimen di dapur membuat kue untuk keluarga.',
    'Prinsip saya sederhana: kalau rencana presentasi agak bikin tegang, tarik napas, nyanyi satu bait di dalam hati, lalu bayangkan potongan brownies cokelat yang baru keluar dari oven. Dijamin senyum langsung balik lagi.',
  ],
  notes: [
    {
      label: 'Gaya Komunikasi',
      detail: 'Ramah, santai, mudah diajak bertukar cerita, dan senang menyelipkan humor ringan.',
    },
    {
      label: 'Kebiasaan Unik',
      detail: 'Sering bersenandung pelan saat sedang menimbang tepung dan gula di dapur.',
    },
    {
      label: 'Motto Pribadi',
      detail: 'Komunikasi yang tulus dan cokelat yang leleh selalu sukses mencairkan suasana.',
    },
  ],
};

export const SKILLS: SkillItem[] = [
  {
    id: 'bernyanyi',
    number: '01',
    title: 'Bernyanyi',
    tagline: 'Pengatur nada, penjiwa lirik, dan pengisi suasana.',
    description:
      'Menyanyi adalah cara paling cepat bagi saya untuk mengekspresikan emosi. Terbiasa tampil di depan audiens melatih pernapasan, artikulasi vokal, serta rasa percaya diri saat berbicara di depan umum.',
    funFact:
      'Daftar lagu wajibku bisa berubah drastis dari balada sendu ke lagu pop ceria hanya dalam hitungan tiga menit—tergantung cuaca dan stok camilan.',
    moodLabel: 'Vokal · Panggung · Artikulasi',
  },
  {
    id: 'berolahraga',
    number: '02',
    title: 'Berolahraga',
    tagline: 'Lincah di lapangan, kompak dalam tim, pantang kendor.',
    description:
      'Sejak bangku SMP saya aktif bermain basket dan rutin berolahraga untuk menjaga stamina. Dari lapangan, saya belajar sportivitas, membaca situasi cepat, dan menjaga kerja sama tim tetap solid.',
    funFact:
      'Meski sekarang lebih sering olahraga santai, insting rebound dan semangat teriak "oper sini!" di lapangan masih susah hilang.',
    moodLabel: 'Basket · Kebugaran · Kerja Tim',
  },
  {
    id: 'memasak',
    number: '03',
    title: 'Memasak',
    tagline: 'Peracik adonan kue andalan saat keluarga besar berkumpul.',
    description:
      'Dapur adalah studio kreatif keduaku. Saya senang memasak dan memanggang aneka kue—terutama yang berbahan cokelat—dengan takaran pas dan penyajian yang bikin orang rumah tersenyum sejak gigitan pertama.',
    funFact:
      'Aturan tidak tertulis di rumah: kalau ada acara keluarga, Abigail otomatis ditugaskan pegang mixer sebelum sempat nawarin diri jadi seksi cicip.',
    moodLabel: 'Baking · Kue Keluarga · Eksperimen Rasa',
  },
];

export const WORKS: WorkItem[] = [
  {
    id: 'juara-menyanyi-gugus',
    category: 'Musik',
    yearLabel: 'Prestasi Vokal · Tingkat Gugus',
    title: 'Juara 2 Lomba Menyanyi Tingkat Gugus',
    subtitle: 'Tampil percaya diri di hadapan juri dan penonton antar-sekolah.',
    summary:
      'Berhasil meraih peringkat kedua dalam kompetisi menyanyi tingkat gugus melalui persiapan teknik vokal, penghayatan lagu, dan penguasaan panggung yang matang.',
    fullStory:
      'Momen naik ke atas panggung lomba tingkat gugus jadi salah satu pengalaman paling berkesan. Dari memilih lagu yang cocok dengan karakter suara, latihan kontrol napas tiap sore, sampai menahan deg-degan lima menit sebelum nama dipanggil. Akhirnya usaha itu berbuah manis lewat gelar Juara 2—plus bonus suara tetap aman tanpa keseleo nada di bagian klimaks!',
    highlights: [
      'Peringkat 2 kompetisi menyanyi antar-sekolah tingkat gugus',
      'Melatih mental tampil tenang dan komunikatif di depan audiens',
      'Fondasi penting untuk kepercayaan diri dalam dunia Humas',
    ],
    image: '/src/assets/images/karya_menyanyi_stage_1796061135064.jpg',
    imageAlt: 'Mikrofon vokal di atas panggung dengan cahaya hangat bernuansa cokelat keemasan',
    featured: true,
  },
  {
    id: 'juara-basket-smp',
    category: 'Olahraga',
    yearLabel: 'Kompetisi Tim · Masa SMP',
    title: 'Memenangkan Beberapa Pertandingan Basket Saat SMP',
    subtitle: 'Mengukir kemenangan bersama tim lewat latihan rutin dan kekompakan.',
    summary:
      'Aktif memperkuat tim basket sekolah semasa SMP dan berhasil memenangkan sejumlah pertandingan lewat strategi tim, daya tahan fisik, dan komunikasi lapangan.',
    fullStory:
      'Masa SMP identik dengan suara decit sepatu di lapangan semen dan botol minum ukuran dua liter. Bersama tim basket, kami melewati latihan sore, jatuh-bangun mengejar bola, hingga akhirnya merasakan serunya memenangkan beberapa pertandingan. Kemenangan di lapangan mengajarkan saya bahwa sehebat apa pun satu pemain, poin terbaik selalu lahir dari operan yang saling percaya.',
    highlights: [
      'Meraih kemenangan di beberapa pertandingan basket tingkat SMP',
      'Membangun kedisiplinan latihan dan kekompakan antar-pemain',
      'Mengasah komunikasi cepat di situasi penuh tekanan',
    ],
    image: '/src/assets/images/karya_basket_court_1796061135549.jpg',
    imageAlt: 'Bola basket kulit berwarna cokelat di atas garis lapangan sekolah saat matahari sore',
  },
  {
    id: 'kue-acara-keluarga',
    category: 'Kuliner',
    yearLabel: 'Karya Dapur · Acara Keluarga',
    title: 'Memasak Kue untuk Acara Keluarga',
    subtitle: 'Menyajikan kue buatan sendiri sebagai penghangat suasana kumpul.',
    summary:
      'Mengolah dan memanggang kue spesial dari nol untuk berbagai perayaan keluarga—mulai dari ulang tahun hingga kumpul akhir pekan.',
    fullStory:
      'Di keluarga besar kami, acara kumpul belum terasa lengkap tanpa kue buatan dapur sendiri. Mulai dari menyiapkan bahan cokelat pilihan, menjaga suhu oven agar kue matang merata, sampai menata potongan di piring saji. Melihat saudara dan orang tua berebut potongan terakhir selalu jadi "penghargaan" paling menyenangkan—walau kadang tukang bikinnya sendiri cuma kebagian remahan cokelatnya.',
    highlights: [
      'Menyiapkan kue buatan tangan untuk perayaan dan kumpul keluarga',
      'Mengutamakan rasa cokelat kaya tekstur dan tampilan hangat',
      'Menghadirkan kebahagiaan sederhana lewat karya kuliner rumahan',
    ],
    image: '/src/assets/images/karya_memasak_kue_1796061136124.jpg',
    imageAlt: 'Kue cokelat panggang buatan rumah dengan taburan bubuk kakao di atas meja kayu',
  },
];
