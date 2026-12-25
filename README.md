# PRISMA — Pricing & Retail Margin System

Aplikasi web untuk menghitung harga jual retail per channel secara cepat dan akurat dari **Harga ex PPN**, lengkap dengan pembulatan otomatis, penguncian pengaturan channel untuk mencegah *human error*, serta pilihan mode **Light** dan **Dark**.

## Fitur Utama

- **Perhitungan Harga Otomatis**: Menghitung harga jual per channel dari input **Harga ex PPN** (mendukung format angka Indonesia dan desimal) serta menampilkan **Harga Tertinggi**.
- **Rumus Presisi**: Menggunakan perhitungan bilangan bulat (`BigInt`) di [`src/lib/pricing.ts`](src/lib/pricing.ts):
  $$\text{Harga Jual} = \lceil \text{Harga ex PPN} \div (1 - \text{margin}) \times 1{,}11 \rceil_{\text{Rp500}}$$
  *(dibulatkan ke atas ke kelipatan Rp500)*.
- **Salin Cepat**: Tombol **Salin** pada Harga Tertinggi maupun setiap channel untuk menyalin nominal langsung ke clipboard.
- **Kunci Pengaturan Channel (Anti Human Error)**: Secara default, daftar channel dalam keadaan terkunci (*read-only*). Untuk mengubah nama channel, daftar pelanggan, margin (`0%` s/d `< 100%`), menambah, menghapus, atau mereset channel, tekan tombol **Pengaturan Channel** terlebih dahulu, lalu tekan **Selesai Edit** untuk mengunci kembali.
- **Mode Light & Dark**: Pilihan tema terang/gelap di header yang tersimpan otomatis di `localStorage` (`prisma:theme`) dan mengikuti preferensi sistem jika belum diatur.
- **Penyimpanan Lokal**: Perubahan daftar channel tersimpan otomatis di `localStorage` browser (`kalkulator-harga:channels`).

## Teknologi

- **React 19** + **TypeScript**
- **Vite 8** + **Tailwind CSS v4**
- **IBM Plex Sans** (`@fontsource/ibm-plex-sans`)
- **Vitest** untuk unit test

## Struktur Proyek

```text
├── index.html
├── package.json
└── src/
    ├── index.css           # Konfigurasi Tailwind v4, tema, dan mode dark
    ├── main.tsx            # Antarmuka utama PRISMA & manajemen state
    └── lib/
        ├── pricing.ts      # Logika parsing, format harga, rumus, dan data default
        └── pricing.test.ts # Unit test logika perhitungan harga
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Perintah lainnya:

- **Menjalankan unit test**: `npm test`
- **Build produksi** (hasil di folder `dist/`): `npm run build`

## Panduan Deploy

- **Netlify / Cloudflare Pages**: Unggah isi folder `dist/`, atau hubungkan repositori dengan perintah build `npm run build` dan direktori output `dist`.
- **Vercel**: Impor repositori dan pilih preset **Vite**.
- **GitHub Pages**: Publikasikan isi folder `dist/` ke branch `gh-pages`.
