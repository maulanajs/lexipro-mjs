import React from 'react';

const CardProduk = ({ title, description, image, onAction, actionLabel, badge }) => {
  return (
    <div className="group card flex flex-col items-center text-center bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 p-8 relative overflow-hidden">
      {/* Badge */}
      {badge && (
        <span className="absolute top-4 left-4 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200 px-3 py-1 rounded-full text-xs font-semibold shadow-sm z-10">
          {badge}
        </span>
      )}
      {/* Gambar */}
      <div className="w-28 h-28 flex items-center justify-center mb-5 rounded-xl bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-700 dark:to-gray-800 shadow-inner group-hover:scale-105 transition-transform duration-200">
        <img
          src={image}
          alt={title}
          className="w-20 h-20 object-contain drop-shadow-xl"
          loading="lazy"
        />
      </div>
      {/* Judul */}
      <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white font-heading tracking-tight">
        {title}
      </h3>
      {/* Deskripsi */}
      <p className="text-gray-600 dark:text-gray-300 mb-6 text-base leading-relaxed min-h-[56px]">
        {description}
      </p>
      {/* Tombol */}
      <button
        className="btn btn-primary w-full py-3 text-base font-semibold rounded-xl shadow hover:scale-[1.03] hover:bg-primary-purple focus:ring-2 focus:ring-blue-300 focus:outline-none transition-all duration-150"
        onClick={onAction}
      >
        {actionLabel}
      </button>
    </div>
  );
};

export default CardProduk;