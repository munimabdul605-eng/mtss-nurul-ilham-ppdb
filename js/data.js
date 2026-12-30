/**
 * KONFIGURASI TERPUSAT - MTSS NURUL ILHAM
 * Seluruh profil madrasah, ekstrakurikuler, alur, jadwal, dan kontak SPMB
 * dikelola terpusat dari file ini.
 */
(function () {
  const EDUCATION_OPTIONS = [
    'Tidak Sekolah',
    'SD/Sederajat',
    'SLTP/Sederajat',
    'SLTA/Sederajat',
    'D1',
    'D2',
    'D3',
    'D4/S1',
    'S2',
    'S3'
  ];

  const JOB_OPTIONS = [
    'Tidak Bekerja',
    'Pensiunan',
    'PNS',
    'TNI/Polri',
    'Guru/Dosen',
    'Pegawai Swasta / Karyawan Swasta',
    'Wiraswasta',
    'Pengacara/Jaksa/Hakim/Notaris',
    'Seniman/Pelukis/Artis',
    'Dokter/Bidan/Perawat',
    'Pilot/Pramugara',
    'Pedagang',
    'Petani/Peternak',
    'Nelayan',
    'Buruh (Tani/Pabrik/Bangunan) / Buruh Harian Lepas',
    'Sopir/Masinis/Kondektur',
    'Politikus',
    'Ibu Rumah Tangga',
    'Lainnya'
  ];

  const INCOME_OPTIONS = [
    'Tidak Berpenghasilan',
    'Kurang dari 500.000',
    '500.001 - 1.000.000',
    '1.000.001 - 2.000.000',
    '2.000.001 - 3.000.000',
    '3.000.001 - 5.000.000',
    'Lebih dari 5.000.000'
  ];

  const PARENT_STATUS_OPTIONS = ['Masih Hidup', 'Sudah Meninggal', 'Tidak Diketahui'];
  const YES_NO_OPTIONS = ['Ya', 'Tidak'];

  function makeParentSection(opts) {
    const { key, title, shortTitle, roleLabel, nameEntry, statusEntry, nikEntry, pobEntry, dobEntry, eduEntry, jobEntry, incomeEntry, phoneEntry, optional, desc } = opts;
    return {
      id: key,
      title,
      shortTitle,
      optional: Boolean(optional),
      desc: desc || '',
      fields: [
        { entryId: nameEntry, type: 'text', label: `Nama ${roleLabel}`, required: !optional },
        { entryId: statusEntry, type: 'radio', label: `Status ${roleLabel}`, required: !optional, options: opts.statusOptions || PARENT_STATUS_OPTIONS },
        { entryId: nikEntry, type: 'text', label: `NIK ${roleLabel}`, hint: '16 digit angka sesuai KK/KTP', required: false, inputMode: 'numeric', pattern: '\\d{16}', maxLength: 16 },
        { entryId: pobEntry, type: 'text', label: `Tempat Lahir ${roleLabel}`, required: false },
        { entryId: dobEntry, type: 'date', label: `Tanggal Lahir ${roleLabel}`, required: false },
        { entryId: eduEntry, type: 'select', label: `Pendidikan ${roleLabel}`, required: false, options: EDUCATION_OPTIONS },
        { entryId: jobEntry, type: 'select', label: `Pekerjaan ${roleLabel}`, required: false, options: JOB_OPTIONS },
        { entryId: incomeEntry, type: 'select', label: `Penghasilan ${roleLabel} (per bulan)`, required: false, options: INCOME_OPTIONS },
        { entryId: phoneEntry, type: 'tel', label: `No. HP ${roleLabel}`, required: false, inputMode: 'tel', pattern: '[0-9+\\-\\s]{9,16}', maxLength: 16 }
      ]
    };
  }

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
    heroHeadlineLine2: 'Madrasah Tsanawiyah di Cikancung, Kab. Bandung.',
    heroSummary:
      'Kami mendidik siswa melalui pelajaran umum, pembiasaan ibadah, dan pembinaan sikap sehari-hari agar siap melangkah ke jenjang berikutnya.',
    aboutTitle: 'Profil Madrasah',
    aboutParagraph:
      'MTSS Nurul Ilham adalah madrasah tsanawiyah di Desa Mandalasari, Cikancung, yang memadukan kurikulum Kementerian Agama dengan pembiasaan ibadah dan disiplin harian. Guru dan wali kelas mendampingi setiap siswa belajar dengan tertib agar siap melanjutkan ke jenjang berikutnya.',
    footerNote:
      'Informasi resmi jadwal, persyaratan, dan pendaftaran murid baru dapat dikonfirmasi langsung melalui sekretariat MTSS Nurul Ilham.'
  },

  media: {
    heroImage: 'assets/gedung-nurul-ilham.jpg',
    heroAlt: 'Gedung Utama MTSS Nurul Ilham, Yayasan Bakti Bintang Raya, Cikancung, Kab. Bandung',
    showcaseBanner: 'assets/banner-kurikulum.jpg',
    showcaseBannerAlt: 'Suasana belajar siswa madrasah di halaman rindang pada pagi hari',
    stepsImage: 'assets/upacara-bendera.jpg',
    stepsAlt: 'Upacara bendera dan pembinaan kedisiplinan siswa MTSS Nurul Ilham di lapangan madrasah'
  },

  heroSlides: [
    {
      image: 'assets/gedung-nurul-ilham.jpg',
      objectPosition: 'center 46%',
      tag: 'Gedung Utama',
      caption: 'MTSS Nurul Ilham, Desa Mandalasari, Kec. Cikancung, Kab. Bandung',
      alt: 'Gedung Utama MTSS Nurul Ilham, Yayasan Bakti Bintang Raya, Cikancung, Kab. Bandung'
    },
    {
      image: 'assets/kebersamaan-santri.jpg',
      objectPosition: 'center 45%',
      tag: 'Foto Bersama',
      caption: 'Pimpinan, dewan guru, dan siswa di halaman MTSS Nurul Ilham',
      alt: 'Pimpinan, dewan guru, dan siswa di halaman depan gedung MTSS Nurul Ilham'
    },
    {
      image: 'assets/wisuda-siswa.jpg',
      objectPosition: 'center 38%',
      tag: 'Wisuda Kelas IX',
      caption: 'Pelepasan lulusan MTSS Nurul Ilham',
      alt: 'Wisuda dan pelepasan siswa MTSS Nurul Ilham'
    }
  ],

  contact: {
    committeeName: 'Muhamad Mudrikah',
    committeeRole: 'Panitia SPMB 2026/2027',
    whatsappDisplay: '085860069318',
    whatsappNumber: '6285860069318',
    serviceHours: '07.00–11.50 WIB',
    serviceDays: 'Hari Layanan Sekretariat',
    address:
      'Jl. Cicalengka - Majalaya KM. 4,2, Desa Mandalasari, Kec. Cikancung, Kab. Bandung, Jawa Barat',
    socialHandle: '@nurulilhamgallery',
    instagramUrl: 'https://www.instagram.com/nurulilhamgallery/',
    youtubeUrl: 'https://www.youtube.com/@nurulilhamgallery',
    mapsSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=MTSS+Nurul+Ilham+Cikancung+Kabupaten+Bandung',
    mapsEmbedUrl: ''
  },

  spmbForm: {
    googleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSdbWrGxie1-FGJvImtFOF1qz7ozn32VHx4qp7okwRPO1SanNg/viewform',
    formResponseUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSdbWrGxie1-FGJvImtFOF1qz7ozn32VHx4qp7okwRPO1SanNg/formResponse',
    pageHistory: '0,1,2,3,4,5,6',
    confirmationMessage:
      'Terima kasih. Data pendaftaran SPMB 2026/2027 MTSS Nurul Ilham telah berhasil dikirim.',
    sections: [
      {
        id: 'bagian-1',
        title: 'BAGIAN 1: DATA DIRI SISWA',
        shortTitle: 'Data Siswa',
        optional: false,
        desc: 'Mohon isi data sesuai Kartu Keluarga (KK), Akta Kelahiran, dan Ijazah/Raport SD/MI.',
        fields: [
          { entryId: '1916144316', type: 'text', label: 'NISN', hint: '10 digit Nomor Induk Siswa Nasional (kosongkan jika belum punya)', required: false, inputMode: 'numeric', pattern: '\\d{10}', maxLength: 10 },
          { entryId: '719090119', type: 'text', label: 'NIK Siswa', hint: '16 digit angka sesuai Kartu Keluarga', required: true, inputMode: 'numeric', pattern: '\\d{16}', maxLength: 16 },
          { entryId: '189230190', type: 'text', label: 'Nama Lengkap Siswa', hint: 'Isi dengan huruf kapital sesuai Akta Kelahiran / KK', required: true, autocomplete: 'name' },
          { entryId: '881866794', type: 'text', label: 'Tempat Lahir', required: true },
          { entryId: '62088457', type: 'date', label: 'Tanggal Lahir', required: true, autocomplete: 'bday' },
          { entryId: '491474233', type: 'radio', label: 'Jenis Kelamin (L/P)', required: true, compactGrid: true, options: [{ value: 'L', label: 'Laki-laki (L)' }, { value: 'P', label: 'Perempuan (P)' }] },
          { entryId: '16879130', type: 'text', label: 'Anak ke-', hint: 'Contoh: 1', required: true, inputMode: 'numeric', pattern: '\\d{1,2}', maxLength: 2 },
          { entryId: '1732909540', type: 'text', label: 'Jumlah Saudara', hint: 'Contoh: 2', required: true, inputMode: 'numeric', pattern: '\\d{1,2}', maxLength: 2 },
          { entryId: '1567866191', type: 'select', label: 'Agama', required: true, options: ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'] },
          { entryId: '12439614', type: 'text', label: 'Cita-Cita', hint: 'Contoh: TNI, Guru, Dokter (boleh ditambah rencana sekolah lanjutan)', required: false },
          { entryId: '1126825167', type: 'tel', label: 'No. HP Siswa / WhatsApp Aktif', hint: 'Contoh: 0812xxxxxxxx', required: true, inputMode: 'tel', autocomplete: 'tel', pattern: '[0-9+\\-\\s]{9,16}', maxLength: 16 },
          { entryId: '1170464277', type: 'radio', label: 'Hobi', required: false, allowOther: true, options: ['Olahraga', 'Kesenian', 'Membaca', 'Menulis', 'Traveling', 'Mengaji'] }
        ]
      },
      {
        id: 'bagian-2',
        title: 'BAGIAN 2: ALAMAT & TEMPAT TINGGAL',
        shortTitle: 'Alamat',
        optional: false,
        desc: 'Lengkapi alamat tempat tinggal siswa sesuai domisili saat ini dan Nomor Kartu Keluarga.',
        fields: [
          { entryId: '146770190', type: 'radio', label: 'Jenis Tempat Tinggal', required: true, allowOther: true, options: ['Bersama Orang Tua', 'Asrama Madrasah', 'Kontrak/Kost', 'Tinggal dengan Saudara/Wali', 'Panti Asuhan'] },
          { entryId: '1577815516', type: 'text', label: 'Provinsi', hint: 'Contoh: JAWA BARAT', required: true, autocomplete: 'address-level1' },
          { entryId: '1785994577', type: 'text', label: 'Kabupaten/Kota', hint: 'Contoh: BANDUNG', required: true, autocomplete: 'address-level2' },
          { entryId: '557500648', type: 'text', label: 'Kecamatan', hint: 'Contoh: CIKANCUNG', required: true, autocomplete: 'address-level3' },
          { entryId: '232323997', type: 'text', label: 'Desa/Kelurahan', hint: 'Contoh: SRIRAHAYU', required: true, autocomplete: 'address-level4' },
          { entryId: '1992613722', type: 'textarea', label: 'Alamat Jalan/Dusun & RT/RW', hint: 'Contoh: KP. CIPARI RT/RW 25/10', required: true, autocomplete: 'street-address' },
          { entryId: '1335364280', type: 'text', label: 'Titik Koordinat Rumah', hint: 'Opsional (contoh: -6.987654, 107.876543)', required: false },
          { entryId: '1160718527', type: 'text', label: 'Kode Pos', hint: 'Contoh: 40396', required: true, inputMode: 'numeric', autocomplete: 'postal-code', pattern: '\\d{5}', maxLength: 5 },
          { entryId: '1791077721', type: 'select', label: 'Transportasi yang Digunakan ke Madrasah', required: true, options: ['Jalan Kaki', 'Sepeda', 'Sepeda Motor', 'Mobil Pribadi', 'Antar Jemput Sekolah', 'Angkutan Umum'] },
          { entryId: '1308829798', type: 'radio', label: 'Jarak Tempat Tinggal ke Madrasah', required: true, options: ['Kurang dari 5 km', 'Antara 5 - 10 km', 'Antara 11 - 20 km', 'Antara 21 - 30 km', 'Lebih dari 30 km'] },
          { entryId: '191316913', type: 'radio', label: 'Waktu Tempuh ke Madrasah', required: true, options: ['1-10 menit', '10-19 menit', '20-29 menit', '30-39 menit', '1-2 jam', 'Lebih dari 2 jam'] },
          { entryId: '2135996869', type: 'text', label: 'No. KK (Kartu Keluarga)', hint: '16 digit angka sesuai Kartu Keluarga', required: true, inputMode: 'numeric', pattern: '\\d{16}', maxLength: 16 }
        ]
      },
      {
        id: 'bagian-3',
        title: 'BAGIAN 3: ASAL SEKOLAH & RIWAYAT IMUNISASI',
        shortTitle: 'Asal Sekolah',
        optional: false,
        desc: 'Informasi sekolah asal SD/MI serta riwayat pendidikan anak usia dini dan imunisasi.',
        fields: [
          { entryId: '413005476', type: 'radio', label: 'Jenis Asal Sekolah', required: true, allowOther: true, options: ['SD', 'MI', 'Paket A', 'Homeschooling', 'Pondok Pesantren'] },
          { entryId: '2074293658', type: 'radio', label: 'Status Asal Sekolah', required: true, compactGrid: true, options: ['NEGERI', 'SWASTA'] },
          { entryId: '371204830', type: 'text', label: 'NPSN Asal Sekolah', hint: '8 digit NPSN SD / 12 digit NSM MI (jika tahu)', required: false, inputMode: 'numeric', maxLength: 12 },
          { entryId: '836893064', type: 'text', label: 'Nama Sekolah/Madrasah Asal', hint: 'Contoh: SDN PANGADUNGAN', required: true },
          { entryId: '1757863416', type: 'radio', label: 'Pernah TK?', required: false, compactGrid: true, options: YES_NO_OPTIONS },
          { entryId: '536184711', type: 'radio', label: 'Pernah PAUD?', required: false, compactGrid: true, options: YES_NO_OPTIONS },
          { entryId: '428972133', type: 'radio', label: 'Imunisasi Hepatitis', required: false, compactGrid: true, subGroup: 'Riwayat Imunisasi', options: YES_NO_OPTIONS },
          { entryId: '1361658204', type: 'radio', label: 'Imunisasi BCG', required: false, compactGrid: true, subGroup: 'Riwayat Imunisasi', options: YES_NO_OPTIONS },
          { entryId: '21992862', type: 'radio', label: 'Imunisasi DPT', required: false, compactGrid: true, subGroup: 'Riwayat Imunisasi', options: YES_NO_OPTIONS },
          { entryId: '800177445', type: 'radio', label: 'Imunisasi Polio', required: false, compactGrid: true, subGroup: 'Riwayat Imunisasi', options: YES_NO_OPTIONS },
          { entryId: '1147843397', type: 'radio', label: 'Imunisasi Campak', required: false, compactGrid: true, subGroup: 'Riwayat Imunisasi', options: YES_NO_OPTIONS },
          { entryId: '1017639017', type: 'radio', label: 'Vaksin COVID-19', required: false, compactGrid: true, subGroup: 'Riwayat Imunisasi', options: YES_NO_OPTIONS }
        ]
      },
      makeParentSection({
        key: 'bagian-4',
        title: 'BAGIAN 4: DATA AYAH KANDUNG',
        shortTitle: 'Data Ayah',
        roleLabel: 'Ayah',
        nameEntry: '1054939729',
        statusEntry: '528459666',
        nikEntry: '1416357361',
        pobEntry: '1081114196',
        dobEntry: '501336192',
        eduEntry: '563221415',
        jobEntry: '1753884841',
        incomeEntry: '1910816987',
        phoneEntry: '1404831322'
      }),
      makeParentSection({
        key: 'bagian-5',
        title: 'BAGIAN 5: DATA IBU KANDUNG',
        shortTitle: 'Data Ibu',
        roleLabel: 'Ibu',
        nameEntry: '1453314365',
        statusEntry: '1007737598',
        nikEntry: '1900904467',
        pobEntry: '88200199',
        dobEntry: '264302336',
        eduEntry: '1947823364',
        jobEntry: '1802661349',
        incomeEntry: '1345947322',
        phoneEntry: '169404974'
      }),
      makeParentSection({
        key: 'bagian-6',
        title: 'BAGIAN 6: DATA WALI (OPSIONAL)',
        shortTitle: 'Data Wali',
        roleLabel: 'Wali',
        optional: true,
        desc: 'Diisi hanya jika siswa tinggal bersama wali (selain orang tua kandung).',
        statusOptions: ['Sama dengan Ayah', 'Sama dengan Ibu', 'Lainnya'],
        nameEntry: '641145208',
        statusEntry: '1920307359',
        nikEntry: '2024772102',
        pobEntry: '1298639370',
        dobEntry: '1201170920',
        eduEntry: '63703358',
        jobEntry: '744559087',
        incomeEntry: '1267916395',
        phoneEntry: '229176553'
      }),
      {
        id: 'bagian-7',
        title: 'BAGIAN 7: BANTUAN SOSIAL (OPSIONAL)',
        shortTitle: 'Bantuan Sosial',
        optional: true,
        desc: 'Kosongkan jika tidak memiliki kartu bantuan.',
        fields: [
          { entryId: '172644743', type: 'text', label: 'No. KIP (Kartu Indonesia Pintar)', required: false },
          { entryId: '913644089', type: 'text', label: 'No. KKS (Kartu Keluarga Sejahtera)', required: false },
          { entryId: '1483780503', type: 'text', label: 'No. PKH (Program Keluarga Harapan)', required: false }
        ]
      }
    ]
  },

  stats: [
    { category: 'Penerimaan', value: 'SD & MI', label: 'Terbuka bagi lulusan SD umum dan MI', tabular: false },
    { category: 'Ekstrakurikuler', value: '4 Bidang', label: 'Tahfidz, Kaligrafi, Pramuka & Hadroh', tabular: false },
    { category: 'Sekretariat', value: '07.00-11.50', label: 'Jam layanan informasi harian (WIB)', tabular: true }
  ],

  programs: [
    {
      id: 'tahfidz',
      number: '01',
      title: 'Tahfidz',
      category: 'Keagamaan',
      description:
        'Latihan hafalan Al-Qur’an bertahap dengan bimbingan makhraj, tajwid, dan murajaah rutin bersama guru pembimbing.',
      meta: 'Keagamaan · Pembinaan Rutin',
      image: 'assets/program-tahfidz.jpg',
      objectPosition: 'center center',
      alt: 'Mushaf Al-Qur’an di atas rehal kayu di ruang kelas yang terang untuk kegiatan Tahfidz'
    },
    {
      id: 'kaligrafi',
      number: '02',
      title: 'Kaligrafi',
      category: 'Seni Tulis',
      description:
        'Latihan menulis khat Arab untuk melatih ketelitian, kerapian, dan kesabaran siswa dalam berkarya.',
      meta: 'Seni Tulis · Latihan Terjadwal',
      image: 'assets/program-kaligrafi.jpg',
      objectPosition: 'center center',
      alt: 'Peralatan kaligrafi Arab dengan pena qalam dan tinta'
    },
    {
      id: 'pramuka',
      number: '03',
      title: 'Pramuka',
      category: 'Kepanduan',
      description:
        'Kegiatan kepramukaan dan baris-berbaris untuk melatih kemandirian, kedisiplinan, kerja sama, dan tanggung jawab.',
      meta: 'Kepanduan · Latihan Pekanan',
      image: 'assets/ekskul-pramuka.jpg',
      objectPosition: 'center center',
      alt: 'Perlengkapan Pramuka berupa hasduk merah putih, kompas, dan tali temali kepanduan'
    },
    {
      id: 'hadroh',
      number: '04',
      title: 'Hadroh',
      category: 'Seni Musik',
      description:
        'Latihan musik rebana dan shalawat untuk melatih kekompakan tim sekaligus menjaga tradisi seni islami di madrasah.',
      meta: 'Seni Musik · Latihan & Pentas',
      image: 'assets/program-hadroh.jpg',
      objectPosition: 'center center',
      alt: 'Alat musik tradisional hadroh dan rebana kayu minimalis'
    }
  ],

  steps: [
    {
      number: '01',
      title: 'Tanya Informasi',
      description:
        'Hubungi panitia SPMB melalui WhatsApp atau datang ke sekretariat madrasah pada pukul 07.00–11.50 WIB untuk menanyakan ketentuan pendaftaran.',
      icon: 'chat'
    },
    {
      number: '02',
      title: 'Isi Formulir SPMB',
      description:
        'Isi formulir pendaftaran resmi melalui Google Forms yang tersedia di halaman ini atau langsung di sekretariat madrasah.',
      icon: 'file'
    },
    {
      number: '03',
      title: 'Serahkan Berkas',
      description:
        'Serahkan fotokopi Kartu Keluarga, Akta Kelahiran, Ijazah atau SKL SD/MI, bukti NISN, pas foto terbaru, serta dokumen pendukung jika ada.',
      icon: 'check'
    },
    {
      number: '04',
      title: 'Pemetaan Awal',
      description:
        'Calon murid baru mengikuti sesi pemetaan kemampuan dasar dan membaca Al-Qur’an sesuai jadwal panitia.',
      icon: 'eye'
    },
    {
      number: '05',
      title: 'Pengumuman & Daftar Ulang',
      description:
        'Hasil seleksi dan jadwal daftar ulang disampaikan resmi oleh panitia SPMB mengikuti kalender tahun ajaran 2026/2027.',
      icon: 'flag'
    }
  ],

  schedule: [
    { stage: 'Gelombang 1', date: 'Dikonfirmasi Sekretariat', note: 'Pendaftaran tahap awal' },
    { stage: 'Gelombang 2', date: 'Dikonfirmasi Sekretariat', note: 'Pendaftaran tahap lanjutan' },
    { stage: 'Pemetaan Awal', date: 'Setelah Verifikasi Berkas', note: 'Dijadwalkan kepada pendaftar' },
    {
      stage: 'Pengumuman & Daftar Ulang',
      date: 'Kalender TA 2026/2027',
      note: 'Disampaikan resmi oleh panitia'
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

  faqs: [
    {
      question: 'Apakah lulusan SD umum (non-MI) dapat mendaftar di MTSS Nurul Ilham?',
      answer:
        'Ya. MTSS Nurul Ilham menerima calon murid baru dari lulusan SD umum maupun MI. Pembinaan dasar keagamaan dan penyesuaian belajar didampingi bertahap oleh wali kelas dan dewan guru.'
    },
    {
      question: 'Bagaimana pelaksanaan pemetaan calon murid baru?',
      answer:
        'Calon murid baru mengikuti sesi pemetaan kemampuan dasar dan membaca Al-Qur’an agar madrasah dapat menentukan pendampingan belajar sejak awal masuk.'
    },
    {
      question: 'Apakah siswa berprestasi atau pemegang KIP/PKH dapat melampirkan berkas pendukung?',
      answer:
        'Ya. Calon murid baru yang memiliki sertifikat prestasi maupun kartu KIP/PKH dapat melampirkannya saat penyerahan berkas di sekretariat sesuai ketentuan madrasah.'
    }
  ]
};
})();
