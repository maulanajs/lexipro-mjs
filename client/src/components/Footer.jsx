import { BookOpen, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();
  
  const quickLinks = [
    { name: 'Bantuan', href: '/help', onClick: () => navigate('/help') },
    { name: 'Kontak', href: '/contact', onClick: () => navigate('/contact') },
    { name: 'Privasi', href: '/privacy', onClick: () => navigate('/privacy') },
    { name: 'Syarat Penggunaan', href: '#terms' },
  ];

  const socialLinks = [
    { name: 'Twitter', href: '#twitter' },
    { name: 'Facebook', href: '#facebook' },
    { name: 'Instagram', href: '#instagram' },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                LexiPro
              </h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4 max-w-md">
              Kamus online modern yang membantu Anda menemukan arti kata dengan cepat, 
              akurat, dan gratis. Dilengkapi dengan fitur audio, contoh kalimat, dan terjemahan multi-bahasa.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>for language learners</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  {link.onClick ? (
                    <button
                      onClick={link.onClick}
                      className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors text-left"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Ikuti Kami
            </h4>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            © 2024 LexiPro – Kamus Modern Online. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span>Version 1.0.0</span>
            <span>•</span>
            <span>Last updated: {new Date().toLocaleDateString('id-ID')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 