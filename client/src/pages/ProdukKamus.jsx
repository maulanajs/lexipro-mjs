import React from 'react';
import CardProduk from '../components/CardProduk';
import { useNavigate } from 'react-router-dom';

const ProdukKamus = () => {
  const navigate = useNavigate();
  const produkKamus = [
    {
      title: 'Kamus Bahasa Inggris',
      description: 'Kamus lengkap untuk belajar dan menerjemahkan kata/kalimat dari dan ke Bahasa Inggris. Cocok untuk pelajar, mahasiswa, dan profesional.',
      image: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
      actionLabel: 'Lihat Kamus Inggris',
      badge: 'Populer',
      onAction: () => navigate('/kamus-inggris'),
    },
    {
      title: 'Kamus Bahasa Indonesia',
      description: 'Kamus modern Bahasa Indonesia dengan ribuan kata, definisi, dan contoh kalimat. Dilengkapi fitur pencarian cepat dan favorit.',
      image: 'https://cdn-icons-png.flaticon.com/512/3135/3135717.png',
      actionLabel: 'Lihat Kamus Indonesia',
      badge: 'Rekomendasi',
      onAction: () => navigate('/kamus-indonesia'),
    },
  ];

  return (
    <section className="py-20 min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="container">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900 dark:text-white font-heading tracking-tight drop-shadow-sm">
          Pilih Kamus Bahasa
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto animate-fade-in">
          {produkKamus.map((produk, idx) => (
            <CardProduk key={idx} {...produk} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProdukKamus;