# LexiPro Dictionary

Modern online dictionary built with React and Vite

## 🚀 Quick Start

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Development
```bash
npm install
npm run dev
```

### Build for Production
```bash
npm run build
npm run preview
```

## 🌐 Deployment

### Vercel (Recommended)
This project is configured for easy deployment on Vercel:

1. **Push to Git Repository**
   ```bash
   git add .
   git commit -m "Fix Vercel deployment compatibility"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Vercel will auto-detect Vite configuration
   - Click Deploy

### Configuration Files
- `vercel.json` - Vercel deployment configuration
- `.vercelignore` - Files to exclude from deployment
- `.nvmrc` - Node.js version specification
- `vite.config.js` - Optimized build settings

### Features
- ✅ SPA routing with React Router
- ✅ Optimized build with manual chunks
- ✅ Cache headers for assets
- ✅ Automatic deployments on push
- ✅ Custom domain support
- ✅ Node.js 18.x compatibility

## 📁 Project Structure

```
src/
├── components/     # Reusable components
├── pages/         # Page components
├── hooks/         # Custom React hooks
├── utils/         # Utility functions
├── assets/        # Static assets
└── App.jsx        # Main app component
```

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite 4
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Deployment**: Vercel
- **Node.js**: 18.x

## 📖 Documentation

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
