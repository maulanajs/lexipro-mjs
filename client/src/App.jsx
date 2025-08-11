import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import DictionaryResult from './components/DictionaryResult';
import Footer from './components/Footer';
import { searchDictionary } from './utils/dictionaryData';
import ProdukKamus from './pages/ProdukKamus';
import ELearning from './pages/ELearning';
import Help from './pages/Help';
import Bootcamp from './pages/Bootcamp';
import BootcampSchedule from './pages/BootcampSchedule';
import Program from './pages/Program';
import EnglishDictionary from './pages/EnglishDictionary';
import IndonesianDictionary from './pages/IndonesianDictionary';
import Login from './pages/Login';
import Register from './pages/Register';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedWord, setSelectedWord] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  // Hapus state route, gunakan React Router

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = searchDictionary(query);
      setSearchResults(results);
      // Add to search history
      if (results.length > 0 && !searchHistory.includes(query)) {
        setSearchHistory(prev => [query, ...prev.slice(0, 9)]);
      }
    } else {
      setSearchResults([]);
    }
  };

  // Handle word selection
  const handleWordSelect = (word) => {
    setSelectedWord(word);
    setSearchQuery(word.word);
  };

  // Handle favorite toggle
  const handleToggleFavorite = (word) => {
    setFavorites(prev => {
      const isFavorite = prev.some(fav => fav.word === word.word);
      if (isFavorite) {
        return prev.filter(fav => fav.word !== word.word);
      } else {
        return [...prev, word];
      }
    });
  };

  // Check if word is favorite
  const isFavorite = (word) => {
    return favorites.some(fav => fav.word === word.word);
  };

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('lexipro-favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage when changed
  useEffect(() => {
    localStorage.setItem('lexipro-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const navigate = useNavigate();
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Handler untuk navigasi
  const handleNavigate = (nav) => {
    setSelectedWord(null);
    setSearchQuery('');
    setSearchResults([]);
    if (nav === 'home') navigate('/');
    else if (nav === 'kamus') navigate('/kamus');
    else if (nav === 'elearning') navigate('/elearning');
    else if (nav === 'help') navigate('/help');
    else if (nav === 'bootcamp') navigate('/bootcamp');
    else if (nav === 'program') navigate('/program');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header
        onSearch={handleSearch}
        onNavigate={handleNavigate}
        searchResults={searchResults}
        onSelectSearchResult={handleWordSelect}
      />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              {/* Hero Section - Show when no search results */}
              {!selectedWord && searchResults.length === 0 && <Hero />}
              {/* Search Results Section */}
              {searchResults.length > 0 && !selectedWord && (
                <section className="py-12">
                  <div className="container">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                      Hasil Pencarian untuk "{searchQuery}"
                    </h2>
                    <div className="grid gap-4">
                      {searchResults.map((word, index) => (
                        <div
                          key={index}
                          className="card cursor-pointer hover:shadow-lg transition-all"
                          onClick={() => handleWordSelect(word)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                {word.word}
                              </h3>
                              <p className="text-gray-600 dark:text-gray-300">
                                {word.phonetic}
                              </p>
                              <span className={`badge badge-${word.partOfSpeech.toLowerCase()}`}>
                                {word.partOfSpeech}
                              </span>
                            </div>
                            <div className="text-gray-400">
                              {word.definitions[0]?.definition.slice(0, 100)}...
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}
              {/* Selected Word Detail */}
              {selectedWord && (
                <section className="py-12">
                  <div className="container">
                    <button
                      onClick={() => {
                        setSelectedWord(null);
                        setSearchQuery('');
                      }}
                      className="btn btn-ghost mb-6"
                    >
                      ← Kembali ke Pencarian
                    </button>
                    <DictionaryResult
                      word={selectedWord}
                      isFavorite={isFavorite(selectedWord)}
                      onToggleFavorite={() => handleToggleFavorite(selectedWord)}
                    />
                  </div>
                </section>
              )}
              {/* Search History */}
              {searchHistory.length > 0 && !selectedWord && searchResults.length === 0 && (
                <section className="py-12">
                  <div className="container">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                      Riwayat Pencarian
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {searchHistory.map((query, index) => (
                        <button
                          key={index}
                          onClick={() => handleSearch(query)}
                          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-full text-sm transition-colors"
                        >
                          {query}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
              )}
              {/* Favorites Section */}
              {favorites.length > 0 && !selectedWord && searchResults.length === 0 && (
                <section className="py-12">
                  <div className="container">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                      Favorit Anda
                    </h2>
                    <div className="grid gap-4">
                      {favorites.map((word, index) => (
                        <div
                          key={index}
                          className="card cursor-pointer hover:shadow-lg transition-all"
                          onClick={() => handleWordSelect(word)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                {word.word}
                              </h3>
                              <p className="text-gray-600 dark:text-gray-300">
                                {word.phonetic}
                              </p>
                              <span className={`badge badge-${word.partOfSpeech.toLowerCase()}`}>
                                {word.partOfSpeech}
                              </span>
                            </div>
                            <div className="text-gray-400">
                              {word.definitions[0]?.definition.slice(0, 100)}...
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}
            </>
          } />
          <Route path="/kamus" element={<ProdukKamus />} />
          <Route path="/kamus-inggris" element={<EnglishDictionary />} />
          <Route path="/kamus-indonesia" element={<IndonesianDictionary />} />
          <Route path="/elearning" element={<ELearning />} />
          <Route path="/help" element={<Help />} />
          <Route path="/bootcamp" element={<Bootcamp />} />
          <Route path="/bootcamp-schedule" element={<BootcampSchedule />} />
          <Route path="/program" element={<Program />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
