import React from 'react';
import { BookOpen, Shield, Eye, Lock, Users, FileText } from 'lucide-react';

const Privacy = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Shield className="w-12 h-12 text-cyan-600" />
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
              Kebijakan <span className="text-cyan-600">Privasi</span>
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Kami berkomitmen untuk melindungi privasi dan data pribadi Anda. Kebijakan ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Informasi yang Kami Kumpulkan */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <Eye className="w-6 h-6 text-cyan-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Informasi yang Kami Kumpulkan
              </h2>
            </div>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>
                Kami mengumpulkan informasi berikut untuk memberikan layanan terbaik kepada Anda:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Informasi Pribadi:</strong> Nama, alamat email, dan informasi kontak lainnya yang Anda berikan saat mendaftar atau menggunakan layanan kami.</li>
                <li><strong>Data Penggunaan:</strong> Informasi tentang bagaimana Anda menggunakan platform kami, termasuk kata yang dicari, riwayat pencarian, dan preferensi bahasa.</li>
                <li><strong>Data Teknis:</strong> Informasi tentang perangkat Anda, browser, alamat IP, dan data teknis lainnya yang diperlukan untuk mengoperasikan layanan.</li>
                <li><strong>Cookies:</strong> File kecil yang disimpan di perangkat Anda untuk meningkatkan pengalaman pengguna dan menganalisis penggunaan situs.</li>
              </ul>
            </div>
          </div>

          {/* Bagaimana Kami Menggunakan Informasi */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-6 h-6 text-cyan-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Bagaimana Kami Menggunakan Informasi
              </h2>
            </div>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>
                Kami menggunakan informasi yang dikumpulkan untuk:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Menyediakan dan meningkatkan layanan kamus online kami</li>
                <li>Memperbaiki akurasi terjemahan dan definisi kata</li>
                <li>Mengirimkan notifikasi penting tentang layanan kami</li>
                <li>Menganalisis penggunaan untuk meningkatkan pengalaman pengguna</li>
                <li>Mencegah penyalahgunaan dan memastikan keamanan platform</li>
                <li>Mengembangkan fitur baru berdasarkan kebutuhan pengguna</li>
              </ul>
            </div>
          </div>

          {/* Perlindungan Data */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-6 h-6 text-cyan-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Perlindungan Data
              </h2>
            </div>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>
                Kami menerapkan langkah-langkah keamanan yang ketat untuk melindungi data Anda:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Enkripsi:</strong> Semua data ditransmisikan menggunakan protokol HTTPS yang aman</li>
                <li><strong>Penyimpanan Aman:</strong> Data disimpan di server yang dilengkapi dengan keamanan tingkat tinggi</li>
                <li><strong>Akses Terbatas:</strong> Hanya personel yang berwenang yang dapat mengakses data pribadi</li>
                <li><strong>Pemantauan:</strong> Sistem kami terus dipantau untuk mendeteksi dan mencegah pelanggaran keamanan</li>
                <li><strong>Backup Reguler:</strong> Data Anda dibackup secara berkala untuk mencegah kehilangan data</li>
              </ul>
            </div>
          </div>

          {/* Berbagi Informasi */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Berbagi Informasi
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>
                Kami tidak menjual, memperdagangkan, atau mentransfer data pribadi Anda kepada pihak ketiga, kecuali dalam situasi berikut:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Persetujuan Anda:</strong> Kami dapat membagikan data jika Anda memberikan persetujuan eksplisit</li>
                <li><strong>Layanan Pihak Ketiga:</strong> Kami dapat menggunakan layanan pihak ketiga yang terpercaya untuk membantu mengoperasikan platform kami</li>
                <li><strong>Kepatuhan Hukum:</strong> Kami dapat membagikan data jika diperlukan oleh hukum atau untuk melindungi hak kami</li>
                <li><strong>Keamanan:</strong> Kami dapat membagikan informasi untuk mencegah penipuan atau penyalahgunaan</li>
              </ul>
            </div>
          </div>

          {/* Hak Pengguna */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Hak Pengguna
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>
                Anda memiliki hak berikut terkait data pribadi Anda:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Hak Akses:</strong> Anda dapat meminta salinan data pribadi yang kami simpan</li>
                <li><strong>Hak Perbaikan:</strong> Anda dapat meminta kami memperbaiki data yang tidak akurat</li>
                <li><strong>Hak Penghapusan:</strong> Anda dapat meminta kami menghapus data pribadi Anda</li>
                <li><strong>Hak Pembatasan:</strong> Anda dapat meminta kami membatasi pemrosesan data Anda</li>
                <li><strong>Hak Portabilitas:</strong> Anda dapat meminta kami mentransfer data Anda ke layanan lain</li>
                <li><strong>Hak Oposisi:</strong> Anda dapat menentang pemrosesan data Anda untuk tujuan tertentu</li>
              </ul>
            </div>
          </div>

          {/* Cookies */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Penggunaan Cookies
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>
                Kami menggunakan cookies untuk:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Mengingat preferensi bahasa dan pengaturan Anda</li>
                <li>Menganalisis penggunaan situs untuk meningkatkan layanan</li>
                <li>Menyediakan konten yang dipersonalisasi</li>
                <li>Memastikan keamanan dan mencegah penyalahgunaan</li>
              </ul>
              <p className="mt-4">
                Anda dapat mengontrol penggunaan cookies melalui pengaturan browser Anda. Namun, menonaktifkan cookies dapat mempengaruhi fungsionalitas situs kami.
              </p>
            </div>
          </div>

          {/* Perubahan Kebijakan */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Perubahan Kebijakan
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>
                Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Perubahan akan diposting di halaman ini dengan tanggal pembaruan terbaru. Kami mendorong Anda untuk secara berkala memeriksa halaman ini untuk informasi terbaru.
              </p>
              <p>
                Jika ada perubahan material pada cara kami menggunakan data pribadi Anda, kami akan memberikan pemberitahuan yang jelas sebelum perubahan tersebut berlaku.
              </p>
            </div>
          </div>

          {/* Kontak */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-6 h-6 text-cyan-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Hubungi Kami
              </h2>
            </div>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>
                Jika Anda memiliki pertanyaan tentang kebijakan privasi ini atau praktik privasi kami, silakan hubungi kami:
              </p>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p><strong>Email:</strong> privacy@lexipro.com</p>
                <p><strong>Telepon:</strong> +62 21 1234 5678</p>
                <p><strong>Alamat:</strong> Jl. Sudirman No. 123, Jakarta Pusat, 10220, Indonesia</p>
              </div>
              <p className="mt-4">
                Tim privasi kami akan merespons pertanyaan Anda dalam waktu 48 jam pada hari kerja.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Privacy; 