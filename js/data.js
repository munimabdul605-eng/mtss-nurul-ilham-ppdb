/**
 * KONFIGURASI TERPUSAT — MTSS NURUL ILHAM
 * Edit seluruh data sementara (jadwal, foto, link Maps, prestasi, fasilitas, dll.)
 * cukup dari satu file ini sebelum deploy atau saat data final sudah tersedia.
 */
window.SITE_CONFIG = {
  identity: {
    schoolName: 'MTSS Nurul Ilham',
    wordmark: 'NURUL ILHAM',
    foundation: 'Yayasan Bakti Bintang Raya',
    npsn: '70009196',
    accreditation: 'Akreditasi B',
    academicYear: '2026/2027',
    locationShort: 'Cikancung, Kab. Bandung',
    logoPath: 'assets/logo.png',
    heroHeadlineLine1: 'MTSS Nurul Ilham',
    heroHeadlineLine2: 'PPDB 2026/2027',
    heroSummary:
      'Terakreditasi B di bawah naungan Yayasan Bakti Bintang Raya, Cikancung, Kab. Bandung.',
    aboutTitle: 'Tentang Kami',
    aboutParagraph:
      'MTSS Nurul Ilham adalah madrasah tsanawiyah swasta di bawah naungan Yayasan Bakti Bintang Raya yang berkomitmen menghadirkan pendidikan Islam dan akademik yang tertib, berkarakter, serta relevan dengan kebutuhan peserta didik. Berlokasi di Kecamatan Cikancung, Kabupaten Bandung, kami membuka Penerimaan Peserta Didik Baru Tahun Ajaran 2026/2027 bagi lulusan SD maupun MI.',
    footerNote:
      'Seluruh jadwal definitif, pembaruan fasilitas, dan daftar prestasi dapat dikonfirmasi langsung melalui sekretariat panitia PPDB.'
  },

  media: {
    heroImage: 'assets/hero-madrasah.svg',
    heroAlt: 'Lingkungan dan arsitektur gedung MTSS Nurul Ilham Cikancung',
    stepsImage: 'assets/alur-arsitektur.svg',
    stepsAlt: 'Lorong arsitektural minimalis dengan pencahayaan pagi'
  },

  contact: {
    committeeName: 'Muhamad Mudrikah',
    committeeRole: 'Panitia PPDB 2026/2027',
    whatsappDisplay: '085860069318',
    whatsappNumber: '6285860069318', // format internasional tanpa tanda +
    serviceHours: '07:00 - 11:50 WIB',
    serviceDays: 'Hari Layanan Sekretariat',
    address:
      'Jl. Cicalengka - Majalaya KM. 4,2, Desa Mandalasari, Kec. Cikancung, Kab. Bandung, Jawa Barat',
    socialHandle: '@nurulilhamgallery',
    instagramUrl: 'https://www.instagram.com/nurulilhamgallery/',
    youtubeUrl: 'https://www.youtube.com/@nurulilhamgallery',
    // Pencarian Google Maps default. Jika sudah memiliki link embed iframe resmi, isi mapsEmbedUrl di bawah.
    mapsSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=MTSS+Nurul+Ilham+Cikancung+Kabupaten+Bandung',
    mapsEmbedUrl: ''
  },

  ppdbForm: {
    googleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSdbWrGxie1-FGJvImtFOF1qz7ozn32VHx4qp7okwRPO1SanNg/viewform',
    googleFormEmbedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSdbWrGxie1-FGJvImtFOF1qz7ozn32VHx4qp7okwRPO1SanNg/viewform?embedded=true'
  },

  stats: [
    { value: 'Akreditasi B', label: 'Status Akreditasi Madrasah', tabular: false },
    { value: '70009196', label: 'Nomor Pokok Sekolah Nasional (NPSN)', tabular: true },
    { value: '4+', label: 'Ekstrakurikuler Aktif', tabular: true },
    { value: '2026/2027', label: 'Tahun Ajaran PPDB', tabular: true }
  ],

  identityStrip: [
    { label: 'Akreditasi B', icon: 'shield' },
    { label: 'NPSN 70009196', icon: 'grid', tabular: true },
    { label: 'Pramuka', icon: 'compass' },
    { label: 'Kaligrafi', icon: 'pen' },
    { label: 'Tahfidz', icon: 'book' },
    { label: 'Hadroh', icon: 'disc' }
  ],

  programs: [
    {
      id: 'tahfidz',
      number: '01',
      title: 'Tahfidz',
      category: 'Program Keagamaan',
      description:
        'Pembinaan hafalan Al-Qur’an bertahap dengan perhatian pada makhraj, tajwid, dan ketekunan murajaah harian.',
      meta: 'Jadwal pembinaan: Info via WA Panitia',
      image: 'assets/program-tahfidz.svg',
      alt: 'Mushaf Al-Qur’an terbuka di ruang belajar MTSS Nurul Ilham'
    },
    {
      id: 'kaligrafi',
      number: '02',
      title: 'Kaligrafi',
      category: 'Seni & Literasi Islam',
      description:
        'Latihan seni tulis khat Arab untuk mengasah ketelitian, estetika visual, kesabaran, dan apresiasi khazanah Islam.',
      meta: 'Jadwal pembinaan: Info via WA Panitia',
      image: 'assets/program-kaligrafi.svg',
      alt: 'Peralatan kaligrafi Arab dengan pena qalam dan tinta'
    },
    {
      id: 'pramuka',
      number: '03',
      title: 'Pramuka',
      category: 'Kepanduan & Karakter',
      description:
        'Kegiatan kepramukaan terstruktur untuk membentuk kemandirian, disiplin, kepemimpinan, dan kepedulian sosial siswa.',
      meta: 'Jadwal pembinaan: Info via WA Panitia',
      image: 'assets/program-pramuka.svg',
      alt: 'Perlengkapan kepramukaan simpul tali dan kompas di meja kayu'
    },
    {
      id: 'hadroh',
      number: '04',
      title: 'Hadroh',
      category: 'Seni Musik Islami',
      description:
        'Wadah ekspresi seni rebana dan shalawat yang menumbuhkan kekompakan tim, rasa percaya diri, serta kecintaan pada tradisi Islam.',
      meta: 'Jadwal pembinaan: Info via WA Panitia',
      image: 'assets/program-hadroh.jpg',
      alt: 'Alat musik tradisional hadroh dan rebana kayu minimalis'
    }
  ],

  steps: [
    {
      number: '01',
      title: 'Konsultasi Awal',
      description:
        'Hubungi panitia PPDB melalui WhatsApp atau datang ke sekretariat pada jam layanan 07:00 - 11:50 WIB untuk memperoleh informasi awal pendaftaran.',
      icon: 'chat'
    },
    {
      number: '02',
      title: 'Pengisian Formulir',
      description:
        'Lengkapi formulir daring pada halaman ini atau formulir fisik di sekretariat madrasah dengan data calon peserta didik dan orang tua/wali.',
      icon: 'file'
    },
    {
      number: '03',
      title: 'Verifikasi Berkas',
      description:
        'Siapkan dan serahkan kelengkapan administrasi seperti KK, Akta Kelahiran, Ijazah/SKL SD atau MI, kartu NISN, pas foto, serta berkas pendukung bila ada.',
      icon: 'check'
    },
    {
      number: '04',
      title: 'Observasi / Tes',
      description:
        'Ikuti sesi observasi atau pemetaan kemampuan dasar sesuai arahan panitia untuk membantu penyesuaian pembinaan awal peserta didik.',
      icon: 'eye'
    },
    {
      number: '05',
      title: 'Pengumuman & Daftar Ulang',
      description:
        'Hasil seleksi dan ketentuan daftar ulang akan disampaikan langsung oleh panitia PPDB sesuai jadwal yang berlaku pada tahun ajaran 2026/2027.',
      icon: 'flag'
    }
  ],

  schedule: [
    { stage: 'Gelombang 1', date: 'Info via WA Panitia', note: 'Pendaftaran tahap awal' },
    { stage: 'Gelombang 2', date: 'Info via WA Panitia', note: 'Pendaftaran tahap lanjutan' },
    { stage: 'Tes / Observasi', date: 'Info via WA Panitia', note: 'Jadwal diinformasikan panitia' },
    {
      stage: 'Pengumuman & Daftar Ulang',
      date: 'Info via WA Panitia',
      note: 'Konfirmasi melalui sekretariat'
    }
  ],

  documents: [
    { id: 'kk', label: 'Fotokopi Kartu Keluarga (KK)', required: true },
    { id: 'akta', label: 'Fotokopi Akta Kelahiran', required: true },
    { id: 'ijazah', label: 'Fotokopi Ijazah / SKL SD atau MI', required: true },
    { id: 'nisn', label: 'Kartu / Bukti NISN', required: true },
    { id: 'foto', label: 'Pas Foto Terbaru', required: true },
    { id: 'kip', label: 'KIP / PKH / Sertifikat Prestasi (jika ada)', required: false }
  ],

  // Slot terstruktur tanpa data fiktif — edit array ini saat data resmi sekolah siap.
  facilities: [
    { code: 'F-01', title: 'Ruang Belajar & Lingkungan Madrasah', status: 'Menyusul / Pembaruan data sekolah' },
    { code: 'F-02', title: 'Sarana Ibadah & Pembinaan Tahfidz', status: 'Menyusul / Pembaruan data sekolah' },
    { code: 'F-03', title: 'Ruang Kegiatan Ekstrakurikuler', status: 'Menyusul / Pembaruan data sekolah' },
    { code: 'F-04', title: 'Sekretariat & Layanan Administrasi', status: 'Menyusul / Pembaruan data sekolah' }
  ],

  achievements: [
    { year: '—', title: 'Prestasi Akademik / Non-Akademik 01', status: 'Menyusul / Pembaruan data sekolah' },
    { year: '—', title: 'Prestasi Akademik / Non-Akademik 02', status: 'Menyusul / Pembaruan data sekolah' },
    { year: '—', title: 'Prestasi Akademik / Non-Akademik 03', status: 'Menyusul / Pembaruan data sekolah' },
    { year: '—', title: 'Prestasi Akademik / Non-Akademik 04', status: 'Menyusul / Pembaruan data sekolah' }
  ],

  faqs: [
    {
      question: 'Apakah lulusan SD umum (non-MI) dapat mendaftar di MTSS Nurul Ilham?',
      answer:
        'Ya, MTSS Nurul Ilham menerima calon peserta didik baik dari lulusan SD umum maupun MI. Pembinaan keagamaan dan penyesuaian dasar dilakukan secara bertahap bersama guru dan wali kelas.'
    },
    {
      question: 'Apakah ada tes masuk seperti baca Al-Qur’an atau akademik?',
      answer:
        'Calon peserta didik akan diarahkan mengikuti observasi atau pemetaan kemampuan dasar sesuai ketentuan panitia. Informasi teknis pelaksanaan dan jadwalnya dapat dikonfirmasi langsung melalui WhatsApp panitia.'
    },
    {
      question: 'Apakah tersedia jalur prestasi, beasiswa, atau keringanan bagi siswa yatim dan pemegang KIP?',
      answer:
        'Calon siswa yang memiliki KIP/PKH, sertifikat prestasi, atau memerlukan informasi program keringanan dipersilakan melampirkan berkas pendukung dan berkonsultasi langsung dengan panitia PPDB di sekretariat.'
    },
    {
      question: 'Kapan jam layanan sekretariat PPDB dan siapa yang dapat dihubungi?',
      answer:
        'Sekretariat melayani pada pukul 07:00 - 11:50 WIB. Untuk informasi cepat, Anda dapat menghubungi panitia PPDB atas nama Muhamad Mudrikah melalui WhatsApp di nomor 085860069318.'
    }
  ]
};
