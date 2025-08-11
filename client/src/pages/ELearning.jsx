import React from 'react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css/bundle';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const fitur = [
  {
    icon: '📚',
    title: 'Materi Interaktif',
    desc: 'Belajar grammar, vocabulary, dan listening dengan modul interaktif dan latihan soal.'
  },
  {
    icon: '🎧',
    title: 'Audio & Video',
    desc: 'Akses ratusan audio dan video pembelajaran untuk meningkatkan kemampuan listening dan speaking.'
  },
  {
    icon: '📝',
    title: 'Quiz & Latihan',
    desc: 'Uji pemahaman dengan quiz, latihan soal, dan pembahasan otomatis.'
  },
  {
    icon: '🏆',
    title: 'Progress Tracker',
    desc: 'Pantau perkembangan belajar Anda dengan sistem poin dan badge.'
  },
];

const ELearning = () => {
  const navigate = useNavigate();
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-20">
      <div className="container">
        {/* Hero */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 mb-16">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white font-heading drop-shadow-sm">
              E-Learning Bahasa <span className="text-gradient">LexiPro</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-xl">
              Platform belajar bahasa Inggris & Indonesia yang interaktif, lengkap, dan gratis. Tingkatkan kemampuan bahasa Anda dengan materi, quiz, audio, dan video terkini.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="btn btn-primary px-8 py-4 text-lg font-semibold rounded-xl shadow hover:scale-[1.03] hover:bg-primary-purple transition-all duration-150"
            >
              Mulai Belajar Gratis
            </button>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
              <div className="absolute w-full h-full bg-gradient-to-br from-blue-200 to-purple-200 dark:from-blue-900 dark:to-purple-900 rounded-full blur-2xl opacity-40"></div>
              <img src="https://cdn-icons-png.flaticon.com/512/3135/3135789.png" alt="E-learning" className="w-48 h-48 md:w-64 md:h-64 object-contain z-10 drop-shadow-xl" />
            </div>
          </div>
        </div>

        {/* Banner Promo Skill */}
        <div className="rounded-3xl bg-[#e6f6fc] flex flex-col md:flex-row items-center justify-between gap-8 px-6 md:px-12 py-10 mb-16 shadow-lg">
          {/* Ilustrasi & Icon */}
          <div className="flex-1 flex justify-center mb-8 md:mb-0">
            <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
              <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=400&h=400&facepad=2" alt="Belajar" className="rounded-2xl w-48 h-48 md:w-64 md:h-64 object-cover z-10 border-4 border-white shadow-xl" />
              {/* Icon skill di sekeliling */}
              {/* Kumpulan icon, bisa diganti dengan logo asli jika ada */}
              {[
                {src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', top: '10%', left: '5%'},
                {src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', top: '5%', left: '40%'},
                {src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', top: '10%', right: '5%'},
                {src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', bottom: '10%', left: '10%'},
                {src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', bottom: '5%', left: '40%'},
                {src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', bottom: '10%', right: '10%'},
                {src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', top: '50%', left: '-8%'},
                {src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', top: '50%', right: '-8%'},
              ].map((icon, i) => (
                <img key={i} src={icon.src} alt="icon" className="absolute w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-md p-1" style={{...icon}} />
              ))}
            </div>
          </div>
          {/* Konten */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4 leading-tight">Kuasi Ratusan Skill, Bangun Portfolio &amp; Bersertifikat.</h2>
            <p className="text-lg text-gray-700 mb-6">Akses semua materi sekali bayar. Lebih dari sekadar nonton rekaman. Belajar fleksibel via • Video Materi • Case Study &amp; Praktik • Bahan Bacaan • Komunitas.</p>
            <div className="flex flex-col sm:flex-row gap-4 mb-2 justify-center md:justify-start">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold text-lg px-8 py-4 rounded-xl shadow transition-all duration-150">Mulai Berlangganan</button>
              <button className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-lg px-8 py-4 rounded-xl shadow transition-all duration-150">Lihat 1400+ Materi</button>
              <button className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-lg px-8 py-4 rounded-xl shadow transition-all duration-150">Dapatkan Promo</button>
            </div>
            <div className="text-pink-600 font-semibold text-base mt-2">2.000+ Orang Berlangganan Setiap Minggu</div>
          </div>
        </div>
        {/* Fitur utama */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {fitur.map((f, i) => (
            <div key={i} className="card flex flex-col items-center p-8 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 text-center">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white font-heading">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-base">{f.desc}</p>
            </div>
          ))}
        </div>
        {/* Call to action */}
        <div className="text-center mt-12 mb-16">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Siap meningkatkan kemampuan bahasa Anda?</h2>
          <button
            onClick={() => navigate('/register')}
            className="btn btn-primary px-8 py-4 text-lg font-semibold rounded-xl shadow hover:scale-[1.03] hover:bg-primary-purple transition-all duration-150"
          >
            Daftar & Mulai Belajar
          </button>
        </div>

        {/* Testimoni Slider */}
        <TestimoniSlider />
      </div>
    </section>
  );
};

export default ELearning;

// Komponen TestimoniSlider
const testimoniData = [
  {
    nama: 'Dewi Lestari', pekerjaan: 'Mahasiswa', foto: 'https://randomuser.me/api/portraits/women/65.jpg', pesan: 'Materi di E-learning LexiPro sangat lengkap dan mudah dipahami. Saya bisa belajar kapan saja tanpa takut ketinggalan. Sertifikatnya juga sangat membantu untuk melamar kerja!'
  },
  {
    nama: 'Rizky Pratama', pekerjaan: 'Karyawan Swasta', foto: 'https://randomuser.me/api/portraits/men/32.jpg', pesan: 'Fitur video dan quiz-nya interaktif banget! Saya jadi lebih percaya diri berbahasa Inggris di kantor. Komunitasnya juga aktif dan suportif.'
  },
  {
    nama: 'Siti Nurhaliza', pekerjaan: 'Ibu Rumah Tangga', foto: 'https://randomuser.me/api/portraits/women/44.jpg', pesan: 'Belajar di LexiPro fleksibel, bisa sambil mengurus anak. Banyak materi praktis dan tutor yang ramah. Sangat direkomendasikan!'
  },
  {
    nama: 'Andi Wijaya', pekerjaan: 'Fresh Graduate', foto: 'https://randomuser.me/api/portraits/men/45.jpg', pesan: 'Setelah ikut E-learning LexiPro, skor TOEFL saya naik drastis. Materi dan latihan soalnya sangat membantu. Terima kasih LexiPro!'
  },
  {
    nama: 'Putri Maharani', pekerjaan: 'Pelajar SMA', foto: 'https://randomuser.me/api/portraits/women/68.jpg', pesan: 'Saya suka cara penyampaian materi di LexiPro, sangat mudah dimengerti dan tidak membosankan.'
  },
  {
    nama: 'Budi Santoso', pekerjaan: 'Guru Bahasa Inggris', foto: 'https://randomuser.me/api/portraits/men/36.jpg', pesan: 'Platform ini sangat membantu saya dalam mengajar dan memperkaya materi untuk murid-murid saya.'
  },
  {
    nama: 'Lina Agustin', pekerjaan: 'Content Creator', foto: 'https://randomuser.me/api/portraits/women/50.jpg', pesan: 'Banyak tips praktis yang bisa langsung saya terapkan untuk meningkatkan kemampuan bahasa Inggris.'
  },
  {
    nama: 'Fajar Nugroho', pekerjaan: 'Programmer', foto: 'https://randomuser.me/api/portraits/men/60.jpg', pesan: 'Materi listening dan speaking-nya sangat membantu untuk komunikasi dengan klien luar negeri.'
  },
  {
    nama: 'Maya Sari', pekerjaan: 'Desainer Grafis', foto: 'https://randomuser.me/api/portraits/women/12.jpg', pesan: 'Saya suka fitur progress tracker-nya, jadi lebih semangat belajar setiap hari.'
  },
  {
    nama: 'Dian Prasetyo', pekerjaan: 'Wiraswasta', foto: 'https://randomuser.me/api/portraits/men/28.jpg', pesan: 'Belajar di LexiPro sangat fleksibel, bisa diakses kapan saja dan di mana saja.'
  },
  {
    nama: 'Salsa Bilqis', pekerjaan: 'Mahasiswi', foto: 'https://randomuser.me/api/portraits/women/21.jpg', pesan: 'Quiz dan latihan soalnya sangat menantang dan membuat saya lebih paham materi.'
  },
  {
    nama: 'Rama Putra', pekerjaan: 'Digital Marketer', foto: 'https://randomuser.me/api/portraits/men/22.jpg', pesan: 'Banyak materi yang relevan dengan dunia kerja saat ini. Sangat recommended!'
  },
  {
    nama: 'Nina Kurnia', pekerjaan: 'Ibu Rumah Tangga', foto: 'https://randomuser.me/api/portraits/women/33.jpg', pesan: 'Tutor di LexiPro sangat ramah dan selalu siap membantu jika ada kesulitan.'
  },
  {
    nama: 'Galih Saputra', pekerjaan: 'Pelajar', foto: 'https://randomuser.me/api/portraits/men/12.jpg', pesan: 'Saya jadi lebih percaya diri berbicara bahasa Inggris di depan kelas.'
  },
  {
    nama: 'Vina Melati', pekerjaan: 'Freelancer', foto: 'https://randomuser.me/api/portraits/women/55.jpg', pesan: 'Materi up-to-date dan selalu ada kelas baru setiap bulannya.'
  },
];

function TestimoniSlider() {
  return (
    <section className="py-12">
      <div className="container">
        <h2 className="text-3xl font-extrabold text-center mb-10 text-gray-900 dark:text-white">Testimoni Member E-learning.</h2>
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
              {testimoniData.map((t, i) => (
                <SwiperSlide key={i} className="flex h-full">
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col h-full min-h-[340px] w-full items-center transition-transform duration-300 hover:scale-[1.03] border border-gray-100 dark:border-gray-700 flex-grow">
                    <img src={t.foto} alt={t.nama} className="w-16 h-16 rounded-full mb-4 object-cover border-2 border-cyan-500 shadow" />
                    <p className="text-gray-700 dark:text-gray-200 mb-4 text-center text-base md:text-lg flex-1">"{t.pesan}"</p>
                    <div className="mt-auto text-center">
                      <span className="font-semibold text-gray-900 dark:text-white block text-base md:text-lg">{t.nama}</span>
                      <span className="text-sm text-gray-500">{t.pekerjaan}</span>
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
    </section>
  );
}