# Personal Digital CV — Avicenna Harriz Pramana

Website **Personal Digital CV** modern bergaya editorial & bento (*Light Crimson*) yang dibuat untuk tugas mata kuliah **Manajemen Jaringan Telekomunikasi** menggunakan metode **Vibe Coding (AI-Assisted Development)** dengan **Google Antigravity**.

> *"Don't just create a CV. Build your digital identity!"*

---

## Deskripsi Proyek

Website ini menampilkan profil profesional **Avicenna Harriz Pramana**, mahasiswa D4 Teknik Telekomunikasi Politeknik Negeri Semarang (**IPK 3,55 / 4,00**) yang berfokus pada jaringan komputer, *routing & switching*, komunikasi data, serta infrastruktur telekomunikasi.

### Bagian Konten Wajib
1. **Personal Profile** — Hero bergaya editorial dengan watermark *NETWORK*, foto profil transparan (`assets/profile-hero.png`), kartu statistik (`IPK 3,55` & `3` sertifikasi Cisco CCNA), serta tombol lihat/unduh CV PDF (`assets/CV-Avicenna-Harriz-Pramana.pdf`).
2. **About Me** — Pernyataan profil, kartu lokasi interaktif (*Semarang & Karanganyar* + jam WIB real-time), serta bento grid statistik (`6+` tahun menekuni jaringan sejak SMK TKJ, `3` modul sertifikasi Cisco CCNA, mahasiswa aktif `2023+`).
3. **Projects** — Kartu showcase bernomor (`01`–`04`) untuk proyek praktikum jaringan, telekomunikasi, dan web lengkap dengan filter kategori dan modal detail.
4. **Skills** — Bento grid berlatar *Deep Crimson* menampilkan *Hard Skills* (Computer Networking, Topology & Monitoring, Telecom & Office Tools, Practical Lab Stack) dan *Soft Skills*.
5. **Education** — Riwayat pendidikan tinggi D4 Teknik Telekomunikasi Politeknik Negeri Semarang (`IPK 3,55 / 4,00`) serta SMK Telekomunikasi Tunas Harapan (TKJ).
6. **Experience** — Pengalaman organisasi mahasiswa daerah (ORMADA IMAKA) dan unit kegiatan mahasiswa (UKM Sports — Divisi Karate) dengan kartu interaktif.
7. **Certificates** — Grid 3 pratinjau sertifikat resmi **Cisco Networking Academy** (lengkap dengan modal pembesar sertifikat):
   - *CCNA: Introduction to Networks* (`19 Dec 2024`)
   - *CCNA: Switching, Routing, and Wireless Essentials* (`26 Jun 2025`)
   - *CCNA: Enterprise Networking, Security, and Automation* (`24 Feb 2026`)
8. **Contact & Footer** — Informasi kontak profesional aman untuk publik (`avicennabramana@gmail.com`), tombol salin email, form pesan cepat, dan footer 4 tile navigasi.

### Fitur Interaktif & Tipografi
- **Tipografi Inter Display & Inter** — Mengadopsi hierarki tipografi modern (*tight tracking* pada heading display dan OpenType features).
- **Animasi Tombol & Scroll Reveal** — Efek geser teks vertikal pada tombol CTA, animasi penghitung angka, serta kemunculan kartu bertahap (*spring pop-up*).
- **Filter Kategori Projects & Detail Modal** — Menyaring proyek dan menampilkan rincian teknis maupun cakupan sertifikasi CCNA.
- **Floating Mobile Bottom Navigation Bar** — Navigasi kapsul *dark glass* melayang di perangkat smartphone untuk berpindah bagian secara instan.
- **Lihat / Unduh CV PDF** — Tautan langsung ke dokumen PDF CV resmi yang aman untuk publik.

---

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik, atribut aksesibilitas (ARIA), dan metadata SEO dasar.
- **CSS3** — CSS Grid Bento, Flexbox, Custom Properties, transisi halus, dan `@media print`.
- **JavaScript (Vanilla ES6+)** — IntersectionObserver, animasi counter, scroll-spy, manajemen modal, jam WIB real-time, dan Web Clipboard API.
- **Font** — `Inter Display` & `Inter` (rsms.me & Google Fonts).
- **Platform AI Coding** — Google Antigravity.
- **Hosting & Version Control** — GitHub (Public) & Vercel.

---

## Struktur Folder

```text
personal-digital-cv/
├── assets/
│   ├── CV-Avicenna-Harriz-Pramana.pdf  # Dokumen CV PDF resmi (3 sertifikasi CCNA)
│   ├── profile-hero.png                # Foto profil transparan pada bagian Hero
│   ├── cert-ccna-itn.png               # Sertifikat resmi CCNA: Introduction to Networks
│   ├── cert-ccna-srwe.png              # Sertifikat resmi CCNA: Switching, Routing, and Wireless Essentials
│   └── cert-ccna-ensa.png              # Sertifikat resmi CCNA: Enterprise Networking, Security, and Automation
├── css/
│   └── style.css                       # Styling editorial & bento crimson, tipografi Inter Display
├── js/
│   └── main.js                         # Interaktivitas filter, animasi scroll, counter, modal, & mobile nav
├── index.html                          # Halaman utama Personal Digital CV
└── README.md                           # Dokumentasi proyek
```

---

## Panduan Singkat Deploy ke GitHub & Vercel

1. **Upload ke GitHub (Public):**
   ```bash
   git init
   git add .
   git commit -m "Initial Personal Digital CV"
   git branch -M main
   git remote add origin https://github.com/USERNAME/personal-digital-cv.git
   git push -u origin main
   ```
2. **Deploy ke Vercel:**
   - Buka [vercel.com](https://vercel.com) dan login dengan akun GitHub.
   - Pilih **Add New → Project**, lalu import repository `personal-digital-cv`.
   - Klik **Deploy** hingga mendapatkan URL `.vercel.app`.
