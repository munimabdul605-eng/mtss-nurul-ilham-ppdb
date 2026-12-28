# MTSS Nurul Ilham — Landing Page & PPDB 2026/2027

Website Landing Page & PPDB Tahun Ajaran **2026/2027** untuk **MTSS Nurul Ilham** (di bawah naungan **Yayasan Bakti Bintang Raya**), dirancang dengan pendekatan **Swiss architectural editorial minimalism** dan siap langsung di-deploy ke **GitHub Pages**.

## Struktur Berkas

```
mtss-nurul-ilham-ppdb/
├── index.html          # Struktur semantik utama & CDN Tailwind, GSAP 3.13.0, Lenis 1.3.4
├── css/
│   └── styles.css      # Token dual-mode (Terang/Gelap), tipografi, layout, marquee, ripple-slab
├── js/
│   ├── data.js         # SITE_CONFIG terpusat (edit seluruh data di sini)
│   ├── motion.js       # Lenis smooth scroll, ScrollTrigger, progres bar, animasi per section
│   └── app.js          # Carousel, segmented tabs, checklist berkas, validasi form WA, FAQ
├── assets/
│   ├── logo.png            # Logo geometris madrasah (ganti dengan logo resmi)
│   ├── hero-madrasah.svg   # Ilustrasi arsitektural (siap diganti foto gedung asli)
│   ├── alur-arsitektur.svg # Ilustrasi koridor arsitektural (siap diganti foto asli)
│   ├── program-tahfidz.svg # Ilustrasi Tahfidz (siap diganti foto asli)
│   ├── program-kaligrafi.svg # Ilustrasi Kaligrafi (siap diganti foto asli)
│   ├── program-pramuka.svg # Ilustrasi Pramuka (siap diganti foto asli)
│   └── program-hadroh.jpg  # Foto editorial Hadroh monokrom
└── .nojekyll           # Menonaktifkan pemrosesan Jekyll di GitHub Pages
```

## Cara Memperbarui Data Sekolah

Cukup edit file `js/data.js` (`window.SITE_CONFIG`) untuk mengganti:
- Jadwal gelombang PPDB (`schedule`)
- Nomor WhatsApp panitia & jam layanan (`contact`)
- Link embed Google Maps (`contact.mapsEmbedUrl` — jika diisi, peta otomatis muncul di kartu Kontak)
- Path logo & foto asli (`identity.logoPath`, `media`, `programs[].image`)
- Daftar fasilitas & prestasi resmi (`facilities`, `achievements`)
- Pertanyaan FAQ (`faqs`)

## Cara Deploy ke GitHub Pages

1. Buat repository baru di GitHub.
2. Inisialisasi dan push isi folder ini ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Landing Page & PPDB MTSS Nurul Ilham 2026/2027"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
3. Buka **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
