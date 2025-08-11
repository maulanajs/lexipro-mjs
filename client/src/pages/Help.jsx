import React from 'react';

const faqs = [
  {
    q: 'Bagaimana cara menggunakan fitur pencarian kamus?',
    a: 'Cukup ketik kata atau frasa yang ingin dicari pada kotak pencarian di atas, hasil akan muncul secara otomatis.'
  },
  {
    q: 'Bagaimana cara menambah kata ke favorit?',
    a: 'Klik ikon hati (❤️) pada hasil pencarian atau detail kata untuk menambahkannya ke daftar favorit Anda.'
  },
  {
    q: 'Apakah E-learning gratis?',
    a: 'Ya, semua materi dan fitur E-learning di LexiPro dapat diakses secara gratis.'
  },
  {
    q: 'Bagaimana cara menghubungi tim LexiPro?',
    a: 'Anda dapat menghubungi kami melalui email di contact@lexipro.com atau melalui menu Kontak di footer.'
  },
];

const Help = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-20">
      <div className="container max-w-4xl mx-auto">
        {/* Hero */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white font-heading drop-shadow-sm">
              Bantuan & FAQ
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-xl">
              Temukan jawaban atas pertanyaan umum, panduan penggunaan fitur, dan cara menghubungi tim LexiPro.
            </p>
          </div>
          <div className="flex-1 flex justify-center">
            <img src="https://cdn-icons-png.flaticon.com/512/3135/3135768.png" alt="Help" className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-xl" />
          </div>
        </div>
        {/* FAQ */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Pertanyaan yang Sering Diajukan</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-200 dark:border-gray-700 pb-4">
                <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300 mb-2">{faq.q}</h3>
                <p className="text-gray-700 dark:text-gray-200 text-base">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        {/* Call to action */}
        <div className="text-center mt-8">
          <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Butuh bantuan lebih lanjut?</h2>
          <a href="mailto:contact@lexipro.com" className="btn btn-primary px-8 py-4 text-lg font-semibold rounded-xl shadow hover:scale-[1.03] hover:bg-primary-purple transition-all duration-150">
            Hubungi Tim LexiPro
          </a>
        </div>
      </div>
    </section>
  );
};

export default Help;