import { Heart, Volume2, Copy, MessageSquare } from 'lucide-react';
import { useState } from 'react';

const DictionaryResult = ({ word, isFavorite, onToggleFavorite }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(word.word);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const playAudio = () => {
    // In a real app, this would play the audio file
    console.log('Playing audio for:', word.word);
  };

  return (
    <div className="card max-w-4xl mx-auto">
      {/* Word Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-2">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              {word.word}
            </h2>
            <span className={`badge badge-${word.partOfSpeech.toLowerCase()}`}>
              {word.partOfSpeech}
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
            <span className="font-mono">{word.phonetic}</span>
            <button
              onClick={playAudio}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className={`p-2 rounded-lg transition-colors ${
              copied 
                ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
                : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600'
            }`}
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={onToggleFavorite}
            className={`p-2 rounded-lg transition-colors ${
              isFavorite
                ? 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400'
                : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Word Forms */}
      {word.wordForms && (
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
            Kata Turunan
          </h4>
          <div className="flex flex-wrap gap-2">
            {word.wordForms.map((form, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm"
              >
                {form}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Definitions */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wide">
          Arti
        </h4>
        <div className="space-y-4">
          {word.definitions.map((def, index) => (
            <div key={index} className="border-l-4 border-blue-500 pl-4">
              <p className="text-gray-900 dark:text-white mb-2">
                {def.definition}
              </p>
              {def.example && (
                <p className="text-gray-600 dark:text-gray-300 italic">
                  "{def.example}"
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Synonyms */}
      {word.synonyms && word.synonyms.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
            Sinonim
          </h4>
          <div className="flex flex-wrap gap-2">
            {word.synonyms.map((synonym, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-sm cursor-pointer hover:bg-green-200 dark:hover:bg-green-800 transition-colors"
              >
                {synonym}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Translations */}
      {word.translations && (
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
            Terjemahan
          </h4>
          <div className="flex flex-wrap gap-4">
            {word.translations.map((translation, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-lg">{translation.flag}</span>
                <span className="text-gray-900 dark:text-white">
                  {translation.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button className="btn btn-primary">
          <MessageSquare className="w-4 h-4" />
          Berikan Contoh Kalimat
        </button>
        <button className="btn btn-secondary">
          Lihat Lebih Banyak
        </button>
      </div>
    </div>
  );
};

export default DictionaryResult; 