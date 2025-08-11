# 🎯 Kamus Web - LexiPro

Website kamus modern yang dibangun dengan **Vite.js** dan **React.js**, menawarkan pengalaman pencarian kata yang cepat, akurat, dan gratis dengan UI/UX yang modern dan responsif.

## 🌟 Demo

Website kamus ini memiliki fitur-fitur berikut:

### ✨ Fitur Utama
- **🔍 Pencarian Real-time**: Cari kata secara instan saat mengetik
- **🌙 Dark Mode**: Toggle antara light dan dark mode
- **📱 Responsive Design**: Optimal di semua perangkat
- **❤️ Favorit**: Simpan kata-kata favorit
- **📚 Riwayat**: Lihat kata-kata yang pernah dicari
- **🎨 UI Modern**: Design system yang konsisten dengan Tailwind CSS

### 📖 Konten Kamus
- **Definisi Lengkap**: Arti kata dengan contoh kalimat
- **Fonetik**: Pelafalan kata dengan notasi IPA
- **Part of Speech**: Label jenis kata (Verb, Noun, Adjective)
- **Kata Turunan**: Bentuk-bentuk kata terkait
- **Sinonim**: Kata-kata dengan arti serupa
- **Terjemahan Multi-bahasa**: Terjemahan dalam berbagai bahasa

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js (versi 16 atau lebih baru)
- npm atau yarn

### Installation

1. **Clone repository**
   ```bash
   git clone https://github.com/yourusername/kamus-web.git
   cd kamus-web
   ```

2. **Install dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Jalankan development server**
   ```bash
   npm run dev
   ```

4. **Buka browser**
   ```
   http://localhost:5173
   ```

## 🛠️ Teknologi yang Digunakan

### Frontend
- **React 18**: Library JavaScript untuk UI
- **Vite**: Build tool yang cepat
- **Tailwind CSS**: Framework CSS utility-first
- **Lucide React**: Icon library
- **PostCSS**: CSS processing

### Features
- **React Hooks**: State management
- **Local Storage**: Data persistence
- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Theme switching
- **Search Functionality**: Real-time search

## 📁 Struktur Proyek

```
kamus-web/
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── DictionaryResult.jsx
│   │   │   └── Footer.jsx
│   │   ├── hooks/          # Custom hooks
│   │   │   └── useTheme.js
│   │   ├── utils/          # Utility functions
│   │   │   └── dictionaryData.js
│   │   ├── App.jsx         # Main component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── public/             # Static assets
│   ├── package.json        # Dependencies
│   ├── tailwind.config.js  # Tailwind config
│   └── README.md           # Frontend docs
├── server/                 # Backend (future)
└── README.md               # Project overview
```

## 🎨 Design System

### Colors
- **Primary Blue**: `#4A89FF`
- **Primary Purple**: `#8A2BE2`
- **Success Green**: `#10B981`
- **Warning Orange**: `#F59E0B`

### Typography
- **Headings**: Poppins (Bold, Semi-bold)
- **Body**: Inter (Regular, Medium)

### Components
- **Cards**: Rounded corners dengan shadow
- **Buttons**: Multiple variants (primary, secondary, ghost)
- **Badges**: Color-coded untuk part of speech
- **Input**: Focus states dengan ring effect

## 📊 Data Kamus

Saat ini menggunakan data dummy dengan 5 kata contoh:
- **Innovate** (Verb) - Memperkenalkan sesuatu yang baru
- **Serendipity** (Noun) - Kejadian menemukan sesuatu berharga secara tidak sengaja
- **Resilient** (Adjective) - Mampu pulih dengan cepat dari kesulitan
- **Ephemeral** (Adjective) - Berlangsung hanya untuk waktu singkat
- **Ubiquitous** (Adjective) - Hadir di mana-mana

## 🔮 Roadmap

### Fitur yang Akan Datang
- [ ] **Backend API**: Integrasi dengan database kamus real-time
- [ ] **Authentication**: Sistem login/register
- [ ] **Cloud Sync**: Sinkronisasi favorit antar perangkat
- [ ] **PWA**: Offline mode dengan service worker
- [ ] **Voice Search**: Pencarian dengan suara
- [ ] **Gamification**: Quiz dan challenges
- [ ] **Social Features**: Share dan comment
- [ ] **Advanced Filters**: Filter berdasarkan difficulty dan kategori

### Optimisasi
- [ ] **Performance**: Lazy loading dan code splitting
- [ ] **SEO**: Meta tags dan structured data
- [ ] **Accessibility**: ARIA labels dan keyboard navigation
- [ ] **Testing**: Unit tests dan integration tests

## 🤝 Kontribusi

Kontribusi sangat diterima! Berikut cara berkontribusi:

1. **Fork** proyek ini
2. **Buat branch** untuk fitur baru (`git checkout -b feature/AmazingFeature`)
3. **Commit** perubahan (`git commit -m 'Add some AmazingFeature'`)
4. **Push** ke branch (`git push origin feature/AmazingFeature`)
5. **Buat Pull Request**

### Guidelines
- Gunakan conventional commits
- Pastikan semua tests pass
- Update dokumentasi jika diperlukan
- Ikuti style guide yang ada

## 📄 Lisensi

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Kontak

- **Email**: contact@lexipro.com
- **Website**: https://lexipro.com
- **Twitter**: @LexiProApp

## 🙏 Acknowledgments

- **Vite**: Build tool yang luar biasa cepat
- **React**: Library UI yang powerful
- **Tailwind CSS**: Framework CSS yang fleksibel
- **Lucide**: Icon library yang beautiful
- **Google Fonts**: Typography yang excellent

---

<div align="center">
  <p>Made with ❤️ for language learners everywhere</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div> 