import React, { useState } from 'react';
import { Calendar, Clock, DollarSign, Users, Star, ArrowRight, Check } from 'lucide-react';

const bootcampPrograms = [
  { 
    title: 'DIGITAL MARKETING', 
    date: '10 Agustus 2025', 
    duration: '7 minggu', 
    price: 'Rp 1.100.000',
    description: 'Pelajari strategi digital marketing modern, SEO, SEM, dan social media marketing untuk bisnis.',
    features: ['Live Session', 'Project Portfolio', 'Mentor Expert', 'Sertifikat'],
    level: 'Pemula - Menengah',
    seats: '25 peserta',
    category: 'Bisnis',
  },
  { 
    title: 'MICROSOFT EXCEL', 
    date: '20 Agustus 2025', 
    duration: '1 minggu', 
    price: 'Rp 1.000.000',
    description: 'Kuasai Microsoft Excel dari dasar hingga advanced untuk analisis data dan otomasi.',
    features: ['Hands-on Practice', 'Real Case Studies', 'Template Excel', 'Sertifikat'],
    level: 'Semua Level',
    seats: '30 peserta',
    category: 'Teknologi',
  },
  { 
    title: 'DATA ANALYSIS', 
    date: '22 Agustus 2025', 
    duration: '10 minggu', 
    price: 'Rp 2.000.000',
    description: 'Belajar analisis data dengan Python, SQL, dan tools visualisasi data terpopuler.',
    features: ['Python & SQL', 'Data Visualization', 'Machine Learning', 'Sertifikat'],
    level: 'Menengah - Advanced',
    seats: '20 peserta',
    category: 'Teknologi',
  },
  { 
    title: 'HUMAN CAPITAL STAFF', 
    date: '25 Agustus 2025', 
    duration: '1 minggu', 
    price: 'Rp 800.000',
    description: 'Pelajari manajemen SDM, rekrutmen, dan pengembangan talenta perusahaan.',
    features: ['HR Best Practices', 'Recruitment Skills', 'Talent Management', 'Sertifikat'],
    level: 'Pemula - Menengah',
    seats: '35 peserta',
    category: 'SDM',
  },
  { 
    title: 'UI-UX RESEARCH AND DESIGN', 
    date: '27 Agustus 2025', 
    duration: '12 minggu', 
    price: 'Rp 1.800.000',
    description: 'Desain UI/UX yang user-centered dengan research, prototyping, dan testing.',
    features: ['User Research', 'Prototyping', 'Usability Testing', 'Portfolio'],
    level: 'Pemula - Menengah',
    seats: '18 peserta',
    category: 'Desain',
  },
  { 
    title: 'ENGLISH & TOEFL PREPARATION', 
    date: '29 Agustus 2025', 
    duration: '1 minggu', 
    price: 'Rp 900.000',
    description: 'Persiapan TOEFL dan pengembangan kemampuan bahasa Inggris untuk karir.',
    features: ['TOEFL Practice', 'Speaking Skills', 'Grammar Mastery', 'Sertifikat'],
    level: 'Semua Level',
    seats: '40 peserta',
    category: 'Bahasa',
  },
  { 
    title: 'GRAPHIC DESIGN', 
    date: '30 Agustus 2025', 
    duration: '12 minggu', 
    price: 'Rp 2.100.000',
    description: 'Kuasai desain grafis dengan Adobe Creative Suite dan prinsip desain modern.',
    features: ['Adobe Creative Suite', 'Design Principles', 'Brand Identity', 'Portfolio'],
    level: 'Pemula - Menengah',
    seats: '22 peserta',
    category: 'Desain',
  },
  { 
    title: 'SALES & BUSINESS DEVELOPMENT', 
    date: '31 Agustus 2025', 
    duration: '11 minggu', 
    price: 'Rp 2.000.000',
    description: 'Strategi sales, business development, dan teknik negosiasi untuk pertumbuhan bisnis.',
    features: ['Sales Techniques', 'Business Strategy', 'Negotiation Skills', 'Sertifikat'],
    level: 'Menengah - Advanced',
    seats: '28 peserta',
    category: 'Bisnis',
  },
];

const categories = ['Semua Program', ...Array.from(new Set(bootcampPrograms.map(p => p.category)))];

const BootcampSchedule = () => {
  const [selectedCategory, setSelectedCategory] = useState('Semua Program');
  const filteredPrograms = selectedCategory === 'Semua Program'
    ? bootcampPrograms
    : bootcampPrograms.filter(p => p.category === selectedCategory);

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-8">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white">
            Jadwal <span className="text-cyan-600">Bootcamp</span> Terdekat
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Pilih program bootcamp yang sesuai dengan karir impian Anda. 
            Semua program dirancang dengan kurikulum praktikal dan mentor berpengalaman.
          </p>
        </div>

        {/* Filter Section */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors border border-gray-200 dark:border-gray-600
                ${selectedCategory === cat
                  ? 'bg-cyan-600 text-white hover:bg-cyan-700'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredPrograms.map((program, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden group">
              {/* Card Header */}
              <div className="bg-gradient-to-r from-cyan-600 to-blue-500 p-6 text-white relative">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold">{program.title}</h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                    <span className="text-sm font-semibold">4.9</span>
                  </div>
                </div>
                {/* Badge kategori */}
                <span className="absolute top-6 right-6 bg-white/80 text-cyan-700 dark:bg-gray-900/80 dark:text-cyan-300 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-cyan-200 dark:border-cyan-800">
                  {program.category}
                </span>
                <p className="text-cyan-100 text-sm leading-relaxed mt-2">{program.description}</p>
              </div>

              {/* Card Body */}
              <div className="p-6">
                {/* Program Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-cyan-600" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Mulai</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{program.date}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-cyan-600" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Durasi</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{program.duration}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-cyan-600" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Level & Kuota</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{program.level} • {program.seats}</p>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Yang Anda Dapatkan:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {program.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Biaya Program</p>
                      <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{program.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Tersisa</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{program.seats}</p>
                    </div>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-500 hover:from-cyan-700 hover:to-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group-hover:scale-105">
                    Daftar Sekarang
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Belum Menemukan Program yang Cocok?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Hubungi tim konsultan kami untuk mendapatkan rekomendasi program yang sesuai dengan karir dan skill yang Anda inginkan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors">
              Konsultasi Gratis
            </button>
            <button className="bg-white dark:bg-gray-700 text-cyan-600 dark:text-cyan-400 font-semibold px-8 py-3 rounded-lg border-2 border-cyan-600 dark:border-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 transition-colors">
              Download Brosur
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BootcampSchedule; 