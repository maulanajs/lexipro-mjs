import { BookOpen, Sparkles, Check } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  
  // Animasi angka statistik
  const stats = [
    { label: 'Kata dalam Database', value: 50000, color: 'text-blue-600' },
    { label: 'Bahasa Tersedia', value: 10, color: 'text-purple-600' },
    { label: 'Gratis Selamanya', value: 100, color: 'text-green-600', isPercent: true },
  ];

  // Simple count up effect
  const statRefs = useRef([]);
  useEffect(() => {
    statRefs.current.forEach((ref, idx) => {
      if (!ref) return;
      let start = 0;
      const end = stats[idx].value;
      const duration = 1200;
      const step = Math.ceil(end / 60);
      let current = start;
      const timer = setInterval(() => {
        current += step;
        if (current >= end) {
          current = end;
          clearInterval(timer);
        }
        ref.innerText = stats[idx].isPercent ? `${current}%` : current.toLocaleString();
      }, duration / (end / step));
      return () => clearInterval(timer);
    });
  }, []);

  // Scroll ke input pencarian di Header
  const handleMulaiMencari = () => {
    // Trigger custom event untuk membuka search overlay
    window.dispatchEvent(new CustomEvent('open-lexipro-search'));
  };

  // Navigasi ke halaman E-Learning
  const handleLihatMateri = () => {
    navigate('/elearning');
  };

  // Navigasi ke halaman Bootcamp
  const handleLihatBootcamp = () => {
    navigate('/bootcamp');
  };
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 animate-fade-in">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left animate-slide-in-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4 animate-fade-in delay-100">
              <Sparkles className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full dark:bg-blue-900 dark:text-blue-300">
                Kamus Modern Online
              </span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in delay-200">
              Temukan Arti Kata dalam{' '}
              <span className="text-gradient">Sekejap</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl animate-fade-in delay-300">
              Cepat, akurat, dan gratis! Kamus online terpercaya dengan ribuan kata dalam berbagai bahasa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in delay-400">
              <button className="btn btn-primary text-lg px-8 py-4" onClick={handleMulaiMencari}>
                Mulai Mencari
              </button>
              <button className="btn btn-secondary text-lg px-8 py-4" onClick={() => {
                window.location.href = '/help';
              }}>
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>
          {/* Illustration */}
          <div className="flex-1 flex justify-center animate-slide-in-right">
            <div className="relative">
              {/* Main Book */}
              <div className="w-80 h-96 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-2xl transform rotate-3 relative animate-float">
                <div className="absolute inset-4 bg-white rounded-xl flex items-center justify-center">
                  <BookOpen className="w-24 h-24 text-blue-600" />
                </div>
                {/* Pages */}
                <div className="absolute top-8 right-8 w-16 h-20 bg-white rounded transform -rotate-12 shadow-lg"></div>
                <div className="absolute top-12 right-12 w-12 h-16 bg-gray-100 rounded transform -rotate-6 shadow-lg"></div>
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center animate-bounce-slow">
                <span className="text-2xl">📚</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-green-400 rounded-full shadow-lg flex items-center justify-center animate-bounce-slow2">
                <span className="text-xl">🔍</span>
              </div>
              <div className="absolute top-1/2 -right-8 w-8 h-8 bg-pink-400 rounded-full shadow-lg animate-pulse"></div>
            </div>
          </div>
        </div>
        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in delay-500">
          {stats.map((stat, i) => (
            <div className="text-center" key={stat.label}>
              <div ref={el => statRefs.current[i] = el} className={`text-3xl font-bold mb-2 ${stat.color} transition-all duration-500`}>0</div>
              <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
        {/* Section Berbagai Program LexiPro - now below hero and stats */}
        <section id="lexipro-section" className="mt-20 animate-fade-in delay-600">
          <div className="mx-auto max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-xl px-6 py-10 md:py-14 md:px-12 flex flex-col md:flex-row items-center gap-8">
            {/* Illustration */}
            <div className="flex-shrink-0 w-32 h-32 md:w-48 md:h-48 flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-800 dark:to-gray-700 rounded-full shadow-lg mb-6 md:mb-0">
              <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="100" cy="100" rx="90" ry="90" fill="#6366F1" fillOpacity="0.15"/>
                <rect x="50" y="70" width="100" height="60" rx="16" fill="#6366F1"/>
                <rect x="70" y="90" width="60" height="20" rx="6" fill="#A5B4FC"/>
                <rect x="80" y="100" width="40" height="8" rx="4" fill="#C7D2FE"/>
                <circle cx="100" cy="80" r="10" fill="#A5B4FC"/>
              </svg>
            </div>
            {/* Content */}
            <div className="flex-1">
              <div className="text-center md:text-left">
                <div className="text-base font-semibold text-blue-600 mb-1 tracking-wide uppercase">Berbagai Program LexiPro</div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">E-learning</h1>
                <h2 className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-200 mb-5 leading-snug">Pelajari Ratusan Skill Sekali Bayar. Praktik dan Bersertifikat</h2>
                <ul className="space-y-3 mb-7">
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-200 text-base md:text-lg">
                    <span className="mt-1"><Check className="w-5 h-5 text-green-500" /></span>
                    <span>Belajar fleksibel via Video Materi, Bahan Bacaan, Project dan Studi Kasus.</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-200 text-base md:text-lg">
                    <span className="mt-1"><Check className="w-5 h-5 text-green-500" /></span>
                    <span>Praktikal & Actionable. Bertahap dari level Dasar hingga Lanjut.</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-200 text-base md:text-lg">
                    <span className="mt-1"><Check className="w-5 h-5 text-green-500" /></span>
                    <span>Grup Komunitas Diskusi Lifetime. Kelas Gratis Tiap Bulannya.</span>
                  </li>
                </ul>
                <button className="btn btn-primary text-base md:text-lg px-8 py-3 md:px-10 md:py-4 rounded-lg shadow-md w-full md:w-auto" onClick={handleLihatMateri}>Lihat Materi</button>
              </div>
            </div>
          </div>
        </section>
        {/* Section Bootcamp */}
        <section className="mt-14 animate-fade-in delay-700">
          <div className="mx-auto max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-xl px-6 py-10 md:py-14 md:px-12 flex flex-col md:flex-row items-center gap-8">
            {/* Content */}
            <div className="flex-1 order-2 md:order-1">
              <div className="text-center md:text-left">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">Bootcamp</h1>
                <h2 className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-200 mb-5 leading-snug">Intensive Live Class bersama Experts. Praktikal & Mendalam</h2>
                <ul className="space-y-3 mb-7">
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-200 text-base md:text-lg">
                    <span className="mt-1"><Check className="w-5 h-5 text-green-500" /></span>
                    <span>Kombinasi Case Study, Diskusi dan Praktik di Tiap Sesi. Basic to Advanced</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-200 text-base md:text-lg">
                    <span className="mt-1"><Check className="w-5 h-5 text-green-500" /></span>
                    <span>Group Mentoring Semi-Privat untuk Bangun Portfolio</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700 dark:text-gray-200 text-base md:text-lg">
                    <span className="mt-1"><Check className="w-5 h-5 text-green-500" /></span>
                    <span>Tutor Terkurasi. Memiliki Lebih dari 30.000 Alumni</span>
                  </li>
                </ul>
                <button className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base md:text-lg px-8 py-3 md:px-10 md:py-4 rounded-lg shadow-lg w-full md:w-auto transition-all duration-200" style={{boxShadow:'0 6px 24px 0 rgba(0,188,212,0.18)'}} onClick={handleLihatBootcamp}>Lihat Ragam Bootcamp</button>
              </div>
            </div>
            {/* Illustration */}
            <div className="flex-shrink-0 w-40 h-40 md:w-56 md:h-56 flex items-center justify-center order-1 md:order-2 mb-6 md:mb-0">
              {/* SVG illustration, blue theme, similar to the image */}
              <svg width="100%" height="100%" viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="70" y="40" width="120" height="120" rx="12" fill="url(#paint0_linear)"/>
                <path d="M100 70 Q130 100 160 70" stroke="#009FE3" strokeWidth="5" fill="none"/>
                <rect x="80" y="110" width="80" height="12" rx="6" fill="#B2E6FB"/>
                <rect x="100" y="130" width="40" height="8" rx="4" fill="#E0F7FA"/>
                <circle cx="100" cy="70" r="16" fill="#00B8F4"/>
                <g>
                  <circle cx="60" cy="120" r="16" fill="#B2E6FB"/>
                  <path d="M54 124c2 4 8 4 12 0" stroke="#009FE3" strokeWidth="2" fill="none"/>
                  <circle cx="56" cy="118" r="2" fill="#009FE3"/>
                  <circle cx="64" cy="118" r="2" fill="#009FE3"/>
                </g>
                <g>
                  <circle cx="200" cy="60" r="14" fill="#B2E6FB"/>
                  <path d="M194 62c2 3 6 3 10 0" stroke="#009FE3" strokeWidth="2" fill="none"/>
                  <circle cx="196" cy="58" r="1.5" fill="#009FE3"/>
                  <circle cx="202" cy="58" r="1.5" fill="#009FE3"/>
                </g>
                <g>
                  <circle cx="180" cy="160" r="12" fill="#00B8F4"/>
                  <rect x="172" y="158" width="16" height="4" rx="2" fill="#B2E6FB"/>
                </g>
                <g>
                  <circle cx="90" cy="40" r="12" fill="#00B8F4"/>
                  <rect x="82" y="38" width="16" height="4" rx="2" fill="#B2E6FB"/>
                </g>
                <g>
                  <circle cx="60" cy="60" r="18" fill="#00B8F4"/>
                  <rect x="50" y="54" width="20" height="8" rx="4" fill="#B2E6FB"/>
                </g>
                <g>
                  <circle cx="180" cy="40" r="18" fill="#00B8F4"/>
                  <rect x="170" y="34" width="20" height="8" rx="4" fill="#B2E6FB"/>
                </g>
                <g>
                  <circle cx="60" cy="180" r="10" fill="#B2E6FB"/>
                  <rect x="54" y="178" width="12" height="4" rx="2" fill="#00B8F4"/>
                </g>
                <g>
                  <circle cx="220" cy="120" r="10" fill="#B2E6FB"/>
                  <rect x="214" y="118" width="12" height="4" rx="2" fill="#00B8F4"/>
                </g>
                <g>
                  <circle cx="210" cy="180" r="8" fill="#00B8F4"/>
                  <rect x="204" y="178" width="12" height="4" rx="2" fill="#B2E6FB"/>
                </g>
                <g>
                  <circle cx="130" cy="30" r="18" fill="#00B8F4"/>
                  <rect x="120" y="24" width="20" height="8" rx="4" fill="#B2E6FB"/>
                </g>
                <g>
                  <circle cx="200" cy="100" r="8" fill="#00B8F4"/>
                  <rect x="194" y="98" width="12" height="4" rx="2" fill="#B2E6FB"/>
                </g>
                <g>
                  <circle cx="40" cy="100" r="8" fill="#00B8F4"/>
                  <rect x="34" y="98" width="12" height="4" rx="2" fill="#B2E6FB"/>
                </g>
                <defs>
                  <linearGradient id="paint0_linear" x1="70" y1="40" x2="190" y2="160" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#B2E6FB"/>
                    <stop offset="1" stopColor="#00B8F4"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </section>
      </div>
      {/* Animasi CSS tambahan */}
      <style>{`
        .animate-fade-in { animation: fadeIn 1s both; }
        .animate-fade-in.delay-100 { animation-delay: .1s; }
        .animate-fade-in.delay-200 { animation-delay: .2s; }
        .animate-fade-in.delay-300 { animation-delay: .3s; }
        .animate-fade-in.delay-400 { animation-delay: .4s; }
        .animate-fade-in.delay-500 { animation-delay: .5s; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(30px);} to { opacity: 1; transform: none; } }
        .animate-slide-in-left { animation: slideInLeft 1s both; }
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-40px);} to { opacity: 1; transform: none; } }
        .animate-slide-in-right { animation: slideInRight 1s both; }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(40px);} to { opacity: 1; transform: none; } }
        .animate-float { animation: float 3s ease-in-out infinite alternate; }
        @keyframes float { from { transform: translateY(0) rotate(3deg);} to { transform: translateY(-16px) rotate(3deg);} }
        .animate-bounce-slow { animation: bounceSlow 2.5s infinite alternate; }
        @keyframes bounceSlow { from { transform: translateY(0);} to { transform: translateY(-12px);} }
        .animate-bounce-slow2 { animation: bounceSlow2 2.2s infinite alternate; }
        @keyframes bounceSlow2 { from { transform: translateY(0);} to { transform: translateY(10px);} }
      `}</style>
    </section>
  );
};

export default Hero; 