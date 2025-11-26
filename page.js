
"use client";

import { useState } from 'react';

// Icon components
const BookOpen = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const ExternalLink = ({ className }) => (
  <svg className={className || "w-5 h-5"} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const GraduationCap = () => (
  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
  </svg>
);

export default function Page() {
  // Data kelompok dan materi - ganti dengan hyperlink Anda
  const [groups] = useState([
    {
      id: 1,
      name: "Kelompok 1",
      topic: "Teori Bilangan Dasar & Keterbagian",
      description: "Membahas konsep dasar bilangan, sifat-sifat keterbagian, dan teorema fundamental aritmatika",
      color: "from-blue-500 via-blue-600 to-indigo-600",
      link: "https://example.com/kelompok1",
      icon: "https://drive.google.com/file/d/1Ym7QdSrZKCCCePbDwMiecYifcs6MAXOI/view?usp=drivesdk"
    },
    {
      id: 2,
      name: "Kelompok 2",
      topic: "Bilangan Prima & Faktorisasi",
      description: "Eksplorasi bilangan prima, algoritma faktorisasi, dan teorema terkait bilangan prima",
      color: "from-purple-500 via-purple-600 to-pink-600",
      link: "https://example.com/kelompok2",
      icon: "🔢"
    },
    {
      id: 3,
      name: "Kelompok 3",
      topic: "Kongruensi & Aritmatika Modular",
      description: "Memahami sistem kongruensi, teorema Fermat, dan aplikasi aritmatika modular",
      color: "from-green-500 via-emerald-600 to-teal-600",
      link: "https://example.com/kelompok3",
      icon: "⚙"
    },
    {
      id: 4,
      name: "Kelompok 4",
      topic: "Fungsi Euler & Teorema Euler",
      description: "Mempelajari fungsi phi Euler, teorema Euler, dan aplikasinya dalam kriptografi",
      color: "from-orange-500 via-amber-600 to-yellow-600",
      link: "https://example.com/kelompok4",
      icon: "φ"
    },
    {
      id: 5,
      name: "Kelompok 5",
      topic: "Persamaan Diophantine",
      description: "Analisis persamaan Diophantine linear dan non-linear serta metode penyelesaiannya",
      color: "from-rose-500 via-pink-600 to-fuchsia-600",
      link: "https://example.com/kelompok5",
      icon: "∞"
    },
    {
      id: 6,
      name: "Kelompok 6",
      topic: "Kriptografi & Aplikasi Teori Bilangan",
      description: "Implementasi RSA, ElGamal, dan aplikasi praktis teori bilangan dalam keamanan digital",
      color: "from-red-500 via-rose-600 to-pink-600",
      link: "https://example.com/kelompok6",
      icon: "🔐"
    }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-blue-800/50 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="text-blue-400">
              <GraduationCap />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Portofolio Pembelajaran</h1>
              <p className="text-blue-300 text-base mt-1">Mata Kuliah: Teori Bilangan</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        {/* Hero Section dengan 1 Gambar - GANTI URL GAMBAR DI SINI */}
        <section className="mb-16">
          <div className="max-w-5xl mx-auto">
            <div className="bg-slate-800/40 backdrop-blur-sm rounded-3xl overflow-hidden border border-blue-700/30 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&h=400&fit=crop"
                alt="Teori Bilangan"
                className="w-full h-72 md:h-96 object-cover"
              />
              <div className="p-10 text-center bg-gradient-to-br from-blue-900/50 to-indigo-900/50">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Selamat Datang di Pembelajaran Teori Bilangan
                </h2>
                <p className="text-blue-200 text-xl">
                  Eksplorasi keindahan matematika melalui teori bilangan dan aplikasinya
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Materi Kelompok */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <div className="text-blue-400">
              <BookOpen />
            </div>
            <h2 className="text-4xl font-bold text-white">Materi Pembelajaran per Kelompok</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
{groups.map((group) => (
  <a
    key={group.id}
    href={group.link}
    target="_blank"
    rel="noopener noreferrer"
    className="block group"
  >
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${group.color} p-8 h-full shadow-sm`}>                  {/* Icon Background */}
      <div className="absolute top-6 right-6 text-7xl opacity-10 group-hover:opacity-20 transition-opacity">
        {group.icon}
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-2xl font-bold text-white">{group.name}</h3>
          <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
            <ExternalLink className="w-6 h-6" />
          </div>
        </div>
        
        <h4 className="text-xl font-semibold text-white mb-4">
          {group.topic}
        </h4>
        
        <p className="text-white/90 text-base leading-relaxed mb-6">
          {group.description}
        </p>

        {/* Hover Button */}
        <div className="flex items-center gap-2 text-white font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <span className="text-sm">Klik untuk membuka materi</span>
          <ExternalLink className="w-4 h-4" />
        </div>
      </div>

      {/* Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
    </div>
  </a>
))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 text-center text-blue-300/70 text-sm">
          <p>© 2024 Portofolio Pembelajaran Teori Bilangan</p>
        </footer>
      </div>
    </div>
  );
}