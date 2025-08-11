import React from 'react';
import { Check, Users, Video, GraduationCap, Calendar, ChevronDown, Star } from 'lucide-react';

const programs = [
  {
    icon: <Video className="w-8 h-8 text-purple-600" />, title: 'E-learning',
    desc: 'Belajar mandiri dengan ratusan materi, video, dan studi kasus.'
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-purple-600" />, title: 'Bootcamp',
    desc: 'Live class intensif bersama mentor dan komunitas.'
  },
  {
    icon: <Users className="w-8 h-8 text-purple-600" />, title: 'Mentoring',
    desc: 'Sesi mentoring privat/semi-privat untuk akselerasi skill.'
  },
  {
    icon: <Calendar className="w-8 h-8 text-purple-600" />, title: 'Webinar',
    desc: 'Event online gratis dan berbayar dengan topik kekinian.'
  },
];

const testimonials = [
  {
    name: 'Andi P.',
    job: 'Software Engineer',
    text: 'Program LexiPro sangat membantu saya upgrade skill. Materi dan mentornya keren!',
    rating: 5
  },
  {
    name: 'Sinta R.',
    job: 'Mahasiswa',
    text: 'Banyak pilihan program, bisa pilih sesuai kebutuhan. E-learning-nya mudah diikuti.',
    rating: 5
  },
];

const faqs = [
  {
    q: 'Apakah semua program berbayar?',
    a: 'Tidak, ada program gratis seperti webinar dan beberapa materi e-learning.'
  },
  {
    q: 'Bagaimana cara mendaftar program?',
    a: 'Pilih program yang diinginkan, klik daftar, dan ikuti instruksi pendaftaran.'
  },
  {
    q: 'Apakah dapat sertifikat?',
    a: 'Ya, peserta yang menyelesaikan program tertentu akan mendapatkan sertifikat.'
  },
];

const Program = () => (
  <section className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-0">
    {/* Hero Section */}
    <div className="container py-20 flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white font-heading drop-shadow-sm">
          Program <span className="text-purple-600">LexiPro</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-xl">
          Pilih program belajar sesuai kebutuhanmu. Semua program didesain untuk pembelajaran efektif, praktikal, dan relevan dengan dunia kerja.
        </p>
        <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold text-base md:text-lg px-8 py-3 md:px-10 md:py-4 rounded-lg shadow-lg transition-all duration-200 mb-4">
          Lihat Semua Program
        </button>
        <div className="flex gap-2 justify-center md:justify-start mt-2">
          {[...Array(5)].map((_,i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
          <span className="ml-2 text-sm text-gray-500">4.9/5 rating dari ribuan peserta</span>
        </div>
      </div>
      <div className="flex-1 flex justify-center">
        <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
          <div className="absolute w-full h-full bg-gradient-to-br from-purple-200 to-blue-200 dark:from-purple-900 dark:to-blue-900 rounded-full blur-2xl opacity-40"></div>
          <svg width="180" height="180" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="z-10">
            <rect x="60" y="60" width="80" height="80" rx="20" fill="#A5B4FC"/>
            <circle cx="100" cy="100" r="30" fill="#6366F1"/>
            <rect x="80" y="120" width="40" height="10" rx="5" fill="#C7D2FE"/>
            <circle cx="80" cy="80" r="8" fill="#00B8F4"/>
            <circle cx="120" cy="80" r="8" fill="#00B8F4"/>
          </svg>
        </div>
      </div>
    </div>

    {/* Program List Section */}
    <div className="container py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">Pilihan Program</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {programs.map((prog, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col items-center text-center">
            <div className="mb-4">{prog.icon}</div>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">{prog.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">{prog.desc}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Testimonial Section */}
    <div className="container py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">Testimoni Peserta</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col">
            <div className="flex items-center mb-4">
              {[...Array(t.rating)].map((_,j) => <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400 mr-1" />)}
            </div>
            <p className="text-gray-700 dark:text-gray-200 mb-4">"{t.text}"</p>
            <div className="mt-auto">
              <span className="font-semibold text-gray-900 dark:text-white">{t.name}</span>
              <span className="ml-2 text-sm text-gray-500">{t.job}</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* FAQ Section */}
    <div className="container py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">FAQ</h2>
      <div className="max-w-2xl mx-auto space-y-4">
        {faqs.map((f, i) => (
          <details key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 group">
            <summary className="flex items-center justify-between cursor-pointer font-semibold text-gray-900 dark:text-white text-base">
              {f.q}
              <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
            </summary>
            <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Program; 