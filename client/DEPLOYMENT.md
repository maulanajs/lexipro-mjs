# Deployment Guide - LexiPro Dictionary

## Deploy ke Vercel

### Prerequisites
- Akun GitHub/GitLab/Bitbucket
- Akun Vercel (gratis di [vercel.com](https://vercel.com))

### Langkah-langkah Deployment

#### 1. Push ke Repository Git
```bash
# Pastikan semua perubahan sudah di-commit
git add .
git commit -m "Fix workspace dependencies and PostCSS configuration"
git push origin main
```

#### 2. Deploy via Vercel Dashboard
1. Buka [vercel.com](https://vercel.com) dan login
2. Klik "New Project"
3. Import repository dari GitHub/GitLab/Bitbucket
4. Pilih repository `kamus-web`
5. Vercel akan otomatis mendeteksi framework Vite
6. Klik "Deploy"

#### 3. Konfigurasi Build (Otomatis)
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`
- **Node.js Version**: 18.17.0 (otomatis)

#### 4. Environment Variables (Jika diperlukan)
Jika nanti ada API calls, tambahkan environment variables di:
- Vercel Dashboard → Project Settings → Environment Variables

#### 5. Custom Domain (Opsional)
1. Di Vercel Dashboard, pilih project
2. Settings → Domains
3. Tambahkan custom domain

### File Konfigurasi yang Sudah Dibuat

#### `vercel.json` (Minimal)
- Hanya konfigurasi routing untuk SPA
- Konfigurasi minimal untuk menghindari konflik

#### `.vercelignore`
- Mengabaikan file yang tidak perlu di-deploy

#### `.nvmrc`
- Menentukan versi Node.js (18.17.0)

#### `package.json` (Updated)
- Node.js version specification (`engines`)
- Exact dependency versions
- React 18.2.0 for stability
- Vite 3.2.7 for compatibility
- Minimal dependencies

#### `vite.config.js` (Minimal)
- Konfigurasi minimal
- Hanya plugin React dan output directory

#### `postcss.config.js` (Fixed)
- Konfigurasi PostCSS yang sederhana
- Tailwind CSS dan autoprefixer terinstall di client

#### `eslint.config.js` (Traditional)
- Traditional ESLint configuration
- Compatible with ESLint 8.x

### Troubleshooting

#### Build Error (MODULE_NOT_FOUND)
**Penyebab**: Rollup native module issues di Vercel environment
**Solusi**: 
- Konfigurasi minimal untuk menghindari konflik
- Vite 3.2.7 yang lebih stabil
- Dependencies yang minimal
- Konfigurasi Vercel yang sederhana

#### PostCSS/Tailwind CSS Issues
**Penyebab**: Workspace dependencies tidak terinstall dengan benar
**Solusi**:
- Pastikan Tailwind CSS terinstall di client: `npm install tailwindcss autoprefixer postcss`
- Konfigurasi PostCSS yang sederhana
- Dependencies terinstall di level client

#### Node.js Version Issues
Jika Vercel masih menggunakan Node.js 22:
1. Pastikan file `.nvmrc` ada dengan versi 18.17.0
2. Check `engines` field di `package.json`
3. Redeploy project di Vercel

#### Dependency Conflicts
Jika ada konflik dependency:
1. Clean install: `rm -rf node_modules package-lock.json && npm install`
2. Pastikan menggunakan versi yang exact
3. Minimal dependencies

#### Test Build Lokal
```bash
# Test build lokal
npm install
npm run build
```

#### Routing Issues
- Pastikan `vercel.json` sudah ada dengan rewrite rules
- Test dengan `npm run preview`

### Monitoring
- Vercel Analytics (gratis)
- Performance monitoring
- Error tracking

### Update Deployment
Setiap push ke branch `main` akan otomatis trigger deployment baru.

### Recent Fixes
- ✅ Minimal Vercel configuration
- ✅ Vite 3.2.7 for stability
- ✅ Minimal dependencies
- ✅ Simplified build configuration
- ✅ Traditional ESLint configuration
- ✅ Removed problematic optimizations
- ✅ Single Node.js version specification
- ✅ Fixed PostCSS/Tailwind CSS workspace issues
- ✅ Dependencies installed at client level 