# LearnBridge

LearnBridge adalah aplikasi pembelajaran Bahasa Inggris untuk siswa SMK. Siswa dapat membuka materi, mengerjakan kuis, dan melihat nilai. Guru dapat mengelola materi dan soal serta meninjau hasil pengerjaan siswa.

## Fitur

- **Siswa:** melihat katalog kursus, membaca materi, mengikuti kuis, dan melihat hasil serta riwayat nilai.
- **Guru:** mengelola kursus dan materi, membuat kuis dan soal, serta meninjau hasil dan jawaban siswa.
- **Akun:** registrasi dan login melalui API, dengan tampilan dashboard berbeda untuk guru dan siswa.
- **Landing page responsif:** halaman utama menyediakan tautan untuk masuk dan membuat akun.

## Teknologi

- Next.js 16 dan React 19
- Tailwind CSS 4
- React Hook Form dan Sonner
- API backend terpisah; permintaan API ditangani di `src/lib/api.js`

## Persyaratan

- Node.js 20.9 atau lebih baru
- npm
- API backend yang dapat diakses aplikasi

## Menjalankan secara lokal

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Opsional, atur URL API di file `.env.local` pada root proyek:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3001
   ```

   Jika variabel ini tidak diatur, aplikasi menggunakan URL backend bawaan yang ditentukan di `src/lib/api.js`. Sesuaikan URL dengan backend yang tersedia. Variabel berawalan `NEXT_PUBLIC_` dapat diakses dari browser; jangan simpan rahasia di dalamnya.

3. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000).

## Perintah npm

| Perintah        | Kegunaan                        |
| --------------- | ------------------------------- |
| `npm run dev`   | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi          |
| `npm start`     | Menjalankan build produksi      |
| `npm run lint`  | Menjalankan ESLint              |

## Halaman aplikasi

| Peran | Halaman                                                                                                                                                                                            |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Umum  | `/`, `/courses`, `/courses/[id]`, `/login`, `/register`, `/pengaturan`                                                                                                                             |
| Guru  | `/dashboard/guru`, `/dashboard/guru/materi`, `/dashboard/guru/materi/[id]`, `/dashboard/guru/kelola-soal`, `/dashboard/guru/hasil`                                                                 |
| Siswa | `/dashboard/siswa`, `/dashboard/siswa/materi`, `/dashboard/siswa/materi/[id]`, `/dashboard/siswa/kuis`, `/dashboard/siswa/kuis/[id]`, `/dashboard/siswa/kuis/[id]/hasil`, `/dashboard/siswa/nilai` |

## Demo

[learnbridge.fun](https://www.learnbridge.fun)

## Tangkapan layar

### Halaman utama

![Halaman utama LearnBridge di desktop](docs/images/HeroDesktop.png)

![Halaman utama LearnBridge di ponsel](docs/images/HeroMobile.png)

### Dashboard siswa

![Dashboard siswa di desktop](docs/images/dashboardsiswa.png)

![Dashboard siswa di ponsel](docs/images/MobileDashboardSiswa.png)

### Dashboard guru

![Dashboard guru di desktop](docs/images/DashboardGuru.png)

![Dashboard guru di ponsel](docs/images/MobiledashboardGuru.png)
