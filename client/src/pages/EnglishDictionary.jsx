import React from 'react';

const EnglishDictionary = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white">
            Kamus <span className="text-cyan-600">Bahasa Inggris</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Temukan arti kata, terjemahan, sinonim, antonim, dan contoh kalimat dalam Bahasa Inggris. Cocok untuk pelajar, mahasiswa, profesional, dan siapa saja yang ingin mahir berbahasa Inggris.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Fitur Kamus Inggris:</h2>
          <ul className="list-disc pl-6 text-gray-700 dark:text-gray-200 space-y-2 mb-8 text-left">
            <li>Pencarian kata dan frasa Bahasa Inggris-Indonesia & Indonesia-Inggris</li>
            <li>Definisi lengkap, sinonim, antonim, dan contoh penggunaan</li>
            <li>Audio pelafalan native speaker</li>
            <li>Bookmark & riwayat pencarian</li>
            <li>Mode gelap & tampilan responsif</li>
          </ul>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input type="text" placeholder="Cari kata dalam Bahasa Inggris..." className="w-full sm:w-2/3 px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-cyan-400 outline-none text-base mb-2 sm:mb-0" />
            <button className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow">
              Cari
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnglishDictionary; 