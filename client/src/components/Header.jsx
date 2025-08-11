import { BookOpen, Moon, Sun, Search, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Header = ({ onSearch, onNavigate, searchResults = [], onSelectSearchResult }) => {
  const { isDark, toggleTheme } = useTheme();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    // Listen custom event for open search
    function handleOpenSearchEvent() {
      handleOpenSearch();
    }
    window.addEventListener('open-lexipro-search', handleOpenSearchEvent);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('open-lexipro-search', handleOpenSearchEvent);
    };
  }, []);

  useEffect(() => {
    setShowDropdown(searchResults && searchResults.length > 0);
  }, [searchResults]);

  const handleInput = (e) => {
    setInputValue(e.target.value);
    onSearch(e.target.value);
  };
  const handleClear = () => {
    setInputValue('');
    onSearch('');
    setShowDropdown(false);
  };
  const handleOpenSearch = () => {
    setShowSearch(true);
    setTimeout(() => {
      const input = document.getElementById('search-header-input');
      if (input) input.focus();
    }, 100);
  };
  const handleCloseSearch = () => {
    setShowSearch(false);
    setInputValue('');
    onSearch('');
    setShowDropdown(false);
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const handleRegister = () => {
    navigate('/register');
  };

  const navItems = [
    { name: 'Beranda', key: 'home' },
    { name: 'Kamus', key: 'kamus' },
    { name: 'E-learning', key: 'elearning' },
    { name: 'Bootcamp', key: 'bootcamp' },
    { name: 'Program', key: 'program' },
    { name: 'Help', key: 'help' },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 dark:bg-gray-900/80 shadow-md">
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Navigation wrapper */}
          <div className="flex items-center gap-x-8 w-full">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <BookOpen className="w-10 h-10 text-blue-600 drop-shadow" />
              <span className="text-2xl font-extrabold text-blue-700 dark:text-white tracking-tight font-heading drop-shadow-sm">LexiPro</span>
            </div>
            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-2 mx-auto">
              {navItems.map((item) => {
                const isActive = typeof window !== 'undefined' && window.location.pathname.includes(item.key === 'home' ? '/' : item.key);
                return (
                  <button
                    key={item.key}
                    onClick={() => onNavigate(item.key)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all duration-150 text-base border-none bg-transparent cursor-pointer 
                      ${isActive ? 'text-blue-700 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/40 shadow-sm' : 'text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20'}`}
                    style={{ outline: 'none' }}
                  >
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-4 flex justify-end">
            {/* Search Icon Only */}
            <button
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors"
              aria-label="Buka Pencarian"
              onClick={handleOpenSearch}
            >
              <Search className="w-6 h-6 text-gray-500" />
            </button>
            {/* Search Overlay/Page */}
            {showSearch && (
              <div className="fixed inset-0 z-[999] flex items-start md:items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
                <div className="w-full md:max-w-lg mx-auto bg-white dark:bg-gray-900 rounded-none md:rounded-2xl shadow-2xl p-4 md:p-8 mt-0 md:mt-24 relative" ref={searchRef}>
                  {/* Close Button */}
                  <button
                    className="absolute right-4 top-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    onClick={handleCloseSearch}
                    aria-label="Tutup Pencarian"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                  <input
                    id="search-header-input"
                    type="text"
                    placeholder="Cari kata atau frasa..."
                    className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-600 dark:text-white text-base md:text-lg transition-all duration-200 mb-2"
                    value={inputValue}
                    onChange={handleInput}
                    autoComplete="off"
                    style={{ minWidth: '0' }}
                  />
                  {/* Clear Button in input */}
                  {inputValue && (
                    <button
                      className="absolute right-16 top-4 md:top-8 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      onClick={handleClear}
                      aria-label="Clear search"
                      tabIndex={0}
                    >
                      <X className="w-4 h-4 text-gray-400" />
                    </button>
                  )}
                  {/* Dropdown Search Result */}
                  {showDropdown && (
                    <div className="absolute left-0 mt-2 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl z-[99] max-h-72 overflow-y-auto animate-fade-in p-1 md:p-2"
                      style={{ minWidth: '0', maxWidth: '100vw' }}
                    >
                      {searchResults.map((result, idx) => (
                        <button
                          key={idx}
                          className="w-full text-left px-4 py-3 hover:bg-blue-50 dark:hover:bg-blue-900/40 text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-700 last:border-b-0 transition-colors rounded-lg"
                          onClick={() => {
                            setShowDropdown(false);
                            onSelectSearchResult && onSelectSearchResult(result);
                            setInputValue('');
                            setShowSearch(false);
                          }}
                        >
                          <div className="font-semibold text-base md:text-base lg:text-lg">{result.word}</div>
                          <div className="text-xs text-gray-500">{result.partOfSpeech} {result.phonetic && `· ${result.phonetic}`}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-300 truncate">{result.definitions?.[0]?.definition}</div>
                        </button>
                      ))}
                      {searchResults.length === 0 && (
                        <div className="px-4 py-3 text-gray-500 text-center">Tidak ada hasil ditemukan.</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Button Masuk & Daftar */}
          <div className="hidden md:flex items-center gap-2 mr-2">
            <button 
              onClick={handleLogin}
              className="px-5 py-2 rounded-lg font-bold border-2 border-cyan-600 text-cyan-600 bg-white hover:bg-cyan-50 dark:bg-gray-900 dark:text-cyan-400 dark:border-cyan-400 dark:hover:bg-cyan-900/30 transition-all duration-150 shadow-sm"
            >
              Masuk
            </button>
            <button 
              onClick={handleRegister}
              className="px-5 py-2 rounded-lg font-bold bg-gradient-to-r from-cyan-600 to-blue-500 text-white hover:from-cyan-700 hover:to-blue-600 shadow-lg transition-all duration-150"
            >
              Daftar
            </button>
          </div>
          {/* Button mobile */}
          <div className="flex md:hidden items-center gap-2 mr-2">
            <button 
              onClick={handleLogin}
              className="px-4 py-2 rounded-lg font-bold border-2 border-cyan-600 text-cyan-600 bg-white hover:bg-cyan-50 dark:bg-gray-900 dark:text-cyan-400 dark:border-cyan-400 dark:hover:bg-cyan-900/30 transition-all duration-150 shadow-sm text-sm"
            >
              Masuk
            </button>
            <button 
              onClick={handleRegister}
              className="px-4 py-2 rounded-lg font-bold bg-gradient-to-r from-cyan-600 to-blue-500 text-white hover:from-cyan-700 hover:to-blue-600 shadow-lg transition-all duration-150 text-sm"
            >
              Daftar
            </button>
          </div>
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors ml-2"
            aria-label="Toggle dark mode"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header; 