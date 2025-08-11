import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Calendar, Users, Star, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css/bundle';

const features = [
  {
    icon: <Check className="w-6 h-6 text-cyan-600" />,
    title: 'Kurikulum Praktikal',
    desc: 'Materi langsung praktik, studi kasus nyata, dan project building.'
  },
  {
    icon: <Users className="w-6 h-6 text-cyan-600" />,
    title: 'Mentoring Intensif',
    desc: 'Group mentoring semi-privat, diskusi, dan feedback portfolio.'
  },
  {
    icon: <Calendar className="w-6 h-6 text-cyan-600" />,
    title: 'Jadwal Fleksibel',
    desc: 'Sesi live & rekaman, bisa diakses kapan saja.'
  },
  {
    icon: <Star className="w-6 h-6 text-cyan-600" />,
    title: 'Tutor Berpengalaman',
    desc: 'Instruktur terkurasi, alumni perusahaan top, 30.000+ alumni.'
  },
];

const schedules = [
  { title: 'DIGITAL MARKETING', date: '10 Agustus 2025', duration: '7 minggu', price: 'Rp 1.100.000' },
  { title: 'MICROSOFT EXCEL', date: '20 Agustus 2025', duration: '1 minggu', price: 'Rp 1.000.000' },
  { title: 'DATA ANALYSIS', date: '22 Agustus 2025', duration: '10 minggu', price: 'Rp 2.000.000' },
  { title: 'HUMAN CAPITAL STAFF', date: '25 Agustus 2025', duration: '1 minggu', price: 'Rp 800.000' },
  { title: 'UI-UX RESEARCH AND DESIGN', date: '27 Agustus 2025', duration: '12 minggu', price: 'Rp 1.800.000' },
  { title: 'ENGLISH & TOEFL PREPARATION', date: '29 Agustus 2025', duration: '1 minggu', price: 'Rp 900.000' },
  { title: 'GRAPHIC DESIGN', date: '30 Agustus 2025', duration: '12 minggu', price: 'Rp 2.100.000' },
  { title: 'SALES & BUSINESS DEVELOPMENT', date: '31 Agustus 2025', duration: '11 minggu', price: 'Rp 2.000.000' },
];

const testimonials = [
  { name: 'Rizky A.', job: 'Frontend Developer', text: 'Bootcamp-nya sangat praktikal, langsung bisa diterapkan di kerjaan. Mentornya responsif dan komunitasnya suportif!', rating: 5 },
  { name: 'Dewi S.', job: 'UI/UX Designer', text: 'Materi up-to-date, banyak studi kasus. Portfolio saya jadi lebih kuat setelah ikut bootcamp ini.', rating: 5 },
  { name: 'Budi P.', job: 'Data Analyst', text: 'Sangat membantu untuk pemula maupun yang ingin upgrade skill. Penjelasan mudah dipahami.', rating: 5 },
  { name: 'Sari M.', job: 'Mahasiswa', text: 'Saya suka karena ada mentoring dan diskusi kelompok. Belajar jadi lebih seru!', rating: 5 },
  { name: 'Andika F.', job: 'Backend Developer', text: 'Studi kasusnya relevan dengan dunia kerja. Banyak tips praktis dari mentor.', rating: 5 },
  { name: 'Lina K.', job: 'Digital Marketer', text: 'Bootcamp ini sangat membantu saya memahami konsep baru dengan cepat.', rating: 5 },
  { name: 'Fajar D.', job: 'Mobile Developer', text: 'Materi dan tugasnya menantang, tapi sangat bermanfaat untuk portfolio.', rating: 5 },
  { name: 'Yuni A.', job: 'Freelancer', text: 'Bisa belajar kapan saja dengan rekaman. Komunitasnya juga aktif!', rating: 5 },
  { name: 'Rama S.', job: 'QA Engineer', text: 'Mentor selalu memberikan feedback yang membangun. Sangat recommended!', rating: 5 },
  { name: 'Nina T.', job: 'Product Designer', text: 'Saya jadi lebih percaya diri melamar kerja setelah ikut bootcamp ini.', rating: 5 },
  { name: 'Galih W.', job: 'Fullstack Developer', text: 'Kurikulum sangat terstruktur dan mudah diikuti. Banyak praktik langsung.', rating: 5 },
  { name: 'Putri L.', job: 'Content Creator', text: 'Banyak insight baru yang saya dapatkan. Materi mudah dipahami.', rating: 5 },
  { name: 'Dimas E.', job: 'DevOps Engineer', text: 'Sesi mentoring sangat membantu untuk memahami materi yang sulit.', rating: 5 },
  { name: 'Ayu R.', job: 'UI Designer', text: 'Tugas akhirnya membuat saya punya portfolio yang bisa dipamerkan.', rating: 5 },
  { name: 'Hendra J.', job: 'Web Developer', text: 'Sangat puas dengan bootcamp ini. Support dari mentor dan teman-teman luar biasa.', rating: 5 },
];

const faqs = [
  {
    q: 'Apakah ada sertifikat setelah lulus?',
    a: 'Ya, peserta yang menyelesaikan bootcamp dan project akhir akan mendapatkan sertifikat resmi.'
  },
  {
    q: 'Bagaimana sistem belajarnya?',
    a: 'Belajar live via Zoom, akses rekaman, diskusi grup, dan mentoring project.'
  },
  {
    q: 'Apakah bisa dicicil?',
    a: 'Tersedia opsi pembayaran cicilan dengan mitra kami.'
  },
];

const Bootcamp = () => {
  const navigate = useNavigate();

  const handleViewSchedule = () => {
    navigate('/bootcamp-schedule');
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-0">
      {/* Hero Section */}
      <div className="container py-20 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white font-heading drop-shadow-sm">
            Bootcamp <span className="text-cyan-600">Profesional</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-xl">
            Intensive Live Class bersama <span className="font-semibold text-cyan-600">Experts</span>. Praktikal, Mendalam, dan Kolaboratif. Bangun portfolio dan skill siap kerja!
          </p>
          <button
            onClick={handleViewSchedule}
            className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base md:text-lg px-8 py-3 md:px-10 md:py-4 rounded-lg shadow-lg transition-all duration-200 mb-4"
          >
            Lihat Jadwal Bootcamp
          </button>
          <div className="flex gap-2 justify-center md:justify-start mt-2">
            {[...Array(5)].map((_,i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
            <span className="ml-2 text-sm text-gray-500">4.9/5 rating dari 30.000+ alumni</span>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
            <div className="absolute w-full h-full bg-gradient-to-br from-blue-200 to-purple-200 dark:from-blue-900 dark:to-purple-900 rounded-full blur-2xl opacity-40"></div>
            <svg width="180" height="180" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="z-10">
              <rect x="50" y="70" width="100" height="60" rx="16" fill="#6366F1"/>
              <rect x="70" y="90" width="60" height="20" rx="6" fill="#A5B4FC"/>
              <rect x="80" y="100" width="40" height="8" rx="4" fill="#C7D2FE"/>
              <circle cx="100" cy="80" r="10" fill="#A5B4FC"/>
              <circle cx="70" cy="120" r="12" fill="#B2E6FB"/>
              <circle cx="130" cy="120" r="12" fill="#B2E6FB"/>
              <circle cx="100" cy="60" r="8" fill="#00B8F4"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">Kenapa Pilih Bootcamp Kami?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col items-center text-center">
              <div className="mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Section */}
      <div className="container py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">Jadwal Bootcamp Terdekat</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl dark:shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            <thead className="bg-cyan-600 dark:bg-cyan-700">
              <tr>
                <th className="py-4 px-6 text-left text-base font-bold text-white">Program</th>
                <th className="py-4 px-6 text-left text-base font-bold text-white">Mulai</th>
                <th className="py-4 px-6 text-left text-base font-bold text-white">Durasi</th>
                <th className="py-4 px-6 text-left text-base font-bold text-white">Biaya</th>
                <th className="py-4 px-6"></th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((s, i) => (
                <tr
                  key={i}
                  className={`transition-all duration-150 ${i % 2 === 0 ? 'bg-gray-50 dark:bg-gray-900/40' : 'bg-white dark:bg-gray-800'} hover:bg-cyan-50 dark:hover:bg-cyan-900/40`}
                >
                  <td className="py-4 px-6 font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-cyan-600 mr-2"></span>
                    {s.title}
                  </td>
                  <td className="py-4 px-6 text-gray-700 dark:text-gray-300">{s.date}</td>
                  <td className="py-4 px-6 text-gray-700 dark:text-gray-300">{s.duration}</td>
                  <td className="py-4 px-6 text-cyan-700 dark:text-cyan-300 font-bold">{s.price}</td>
                  <td className="py-4 px-6">
                    <button 
                      onClick={handleViewSchedule}
                      className="bg-gradient-to-r from-cyan-600 to-blue-500 hover:from-cyan-700 hover:to-blue-600 text-white px-6 py-2 rounded-lg font-bold text-sm shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2"
                    >
                      Daftar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="container py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">Apa Kata Alumni?</h2>
        <div className="relative flex items-center">
          {/* Custom Navigation Buttons - Desktop */}
          <button className="swiper-button-prev-custom hidden md:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:bg-cyan-100 dark:hover:bg-cyan-900/40 transition-all duration-200 group" aria-label="Sebelumnya">
            <ChevronLeft className="w-6 h-6 text-cyan-600 group-hover:scale-125 transition-transform" />
          </button>
          <div className="w-full">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={32}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }}
              pagination={{ clickable: true }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              className="!pb-12"
            >
              {testimonials.map((t, i) => (
                <SwiperSlide key={i} className="flex h-full">
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col h-full min-h-[340px] w-full items-center transition-transform duration-300 hover:scale-[1.03] border border-gray-100 dark:border-gray-700 flex-grow">
                    <div className="flex items-center mb-4">
                      {[...Array(t.rating)].map((_,j) => <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400 mr-1" />)}
                    </div>
                    <p className="text-gray-700 dark:text-gray-200 mb-4 text-center text-base md:text-lg flex-1">"{t.text}"</p>
                    <div className="mt-auto text-center">
                      <span className="font-semibold text-gray-900 dark:text-white block text-base md:text-lg">{t.name}</span>
                      <span className="text-sm text-gray-500">{t.job}</span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <button className="swiper-button-next-custom hidden md:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:bg-cyan-100 dark:hover:bg-cyan-900/40 transition-all duration-200 group" aria-label="Selanjutnya">
            <ChevronRight className="w-6 h-6 text-cyan-600 group-hover:scale-125 transition-transform" />
          </button>
        </div>
        {/* Mobile Arrow Buttons (overlay bottom center) */}
        <div className="flex md:hidden justify-center gap-4 mt-4">
          <button className="swiper-button-prev-custom flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow hover:bg-cyan-100 dark:hover:bg-cyan-900/40 transition-all duration-200 group" aria-label="Sebelumnya">
            <ChevronLeft className="w-5 h-5 text-cyan-600 group-hover:scale-125 transition-transform" />
          </button>
          <button className="swiper-button-next-custom flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow hover:bg-cyan-100 dark:hover:bg-cyan-900/40 transition-all duration-200 group" aria-label="Selanjutnya">
            <ChevronRight className="w-5 h-5 text-cyan-600 group-hover:scale-125 transition-transform" />
          </button>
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
};

export default Bootcamp; 