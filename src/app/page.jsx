"use client";
import Link from "next/link";
import Marquee from "./components/ui/Marquee";
import Card from "./components/ui/Card";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";

export default function HeroPage() {
  return (
    <main className="bg-base overflow-x-clip font-jakarta selection:bg-brand/30 selection:text-brand">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-base px-4 pt-16 pb-20 md:px-8 lg:px-12 md:pt-24 md:pb-28">
        <div className="mx-auto w-full max-w-5xl">
          <div className="flex flex-col items-center text-center">
            {/* Main Heading */}
            <div className="flex flex-col gap-5 max-w-4xl">
              <h1 className="font-jakarta text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-primary leading-[1.15]">
                Bikin Belajar Bahasa Inggris <br className="hidden sm:inline" />
                <span className="text-brand">Lebih Terstruktur & Terukur</span>
              </h1>
              
              <p className="mx-auto max-w-2xl font-jakarta sm:text-lg md:text-xl text-secondary leading-relaxed">
                Platform pembelajaran interaktif khusus siswa SMK. Dilengkapi modul kurikulum, latihan soal bertahap, dan pemantauan capaian belajar langsung untuk guru.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <Link
                className="w-full sm:w-auto rounded-xl bg-brand hover:bg-brand-hover px-8 py-3.5 text-center font-jakarta font-bold transition-colors shadow-sm"
                href="/login"
              >
                Mulai Belajar
              </Link>
              <Link
                className="w-full sm:w-auto rounded-xl border border-line-card bg-surface hover:bg-elevated hover:border-line-strong px-8 py-3.5 text-center font-jakarta font-semibold text-primary transition-colors"
                href="/register"
              >
                Daftar Akun Baru
              </Link>
            </div>

            {/* Feature Pillars */}
            <div className="mt-16 pt-10 border-t border-line w-full grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
              <div className="flex flex-col gap-1.5 p-3 rounded-lg bg-surface/40 border border-line">
                <span className="text-sm font-bold text-primary">Kurikulum SMK</span>
                <span className="text-xs text-secondary leading-normal">Materi esensial disesuaikan dengan standar vokasi.</span>
              </div>
              <div className="flex flex-col gap-1.5 p-3 rounded-lg bg-surface/40 border border-line">
                <span className="text-sm font-bold text-primary">Latihan Bertahap</span>
                <span className="text-xs text-secondary leading-normal">Kuis interaktif dengan pembahasan terarah.</span>
              </div>
              <div className="flex flex-col gap-1.5 p-3 rounded-lg bg-surface/40 border border-line">
                <span className="text-sm font-bold text-primary">Pantau Progres</span>
                <span className="text-xs text-secondary leading-normal">Rekap hasil belajar transparan untuk guru & siswa.</span>
              </div>
              <div className="flex flex-col gap-1.5 p-3 rounded-lg bg-surface/40 border border-line">
                <span className="text-sm font-bold text-primary">Akses Fleksibel</span>
                <span className="text-xs text-secondary leading-normal">Bisa diakses optimal lewat ponsel maupun laptop.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <div className="py-6 bg-surface/30 border-y border-line">
        <Marquee />
      </div>

      {/* Features Section */}
      <section className="px-4 py-24 md:px-8 lg:px-12 bg-base">
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand mb-2">
              Fitur Utama
            </span>
            <h2 className="font-jakarta text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary max-w-2xl">
              Fokus Membantu Pemahaman Konsep
            </h2>
            <p className="mt-3 text-secondary text-sm sm:text-base max-w-xl">
              Setiap bagian dirancang agar siswa dapat memahami materi langkah demi langkah tanpa merasa kewalahan.
            </p>
          </div>
          
          <Card />
        </div>
      </section>

      {/* CTA Section before footer */}
      <section className="px-4 py-20 md:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-4xl rounded-2xl bg-surface border border-line-card p-8 md:p-14 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary mb-3">
            Siap Memulai Pembelajaran?
          </h2>
          <p className="text-secondary text-sm mb-8 max-w-xl mx-auto leading-relaxed">
            Buat akun sekarang untuk mengakses bank soal, modul materi, dan pelacakan hasil belajar Bahasa Inggris.
          </p>
          <Link
            href="/register"
            className="inline-block rounded-xl bg-brand hover:bg-brand-hover px-8 py-3.5 font-jakarta font-bold  transition-colors shadow-sm"
          >
            Daftar Sekarang
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
