export const dictionaryData = [
  {
    word: "Innovate",
    phonetic: "/ˈɪn.ə.veɪt/",
    partOfSpeech: "Verb",
    wordForms: ["Innovation (n)", "Innovative (adj)", "Innovator (n)"],
    definitions: [
      {
        definition: "Memperkenalkan sesuatu yang baru atau berbeda.",
        example: "Perusahaan ini terus berinovasi dalam teknologi."
      },
      {
        definition: "Mengubah atau memperbarui metode lama.",
        example: "Kita perlu berinovasi dalam cara mengajar."
      }
    ],
    synonyms: ["Create", "Revolutionize", "Pioneer", "Transform", "Modernize"],
    translations: [
      { flag: "🇮🇩", text: "Berinovasi" },
      { flag: "🇪🇸", text: "Innovar" },
      { flag: "🇫🇷", text: "Innover" }
    ]
  },
  {
    word: "Serendipity",
    phonetic: "/ˌser.ənˈdɪp.ə.ti/",
    partOfSpeech: "Noun",
    wordForms: ["Serendipitous (adj)", "Serendipitously (adv)"],
    definitions: [
      {
        definition: "Kejadian menemukan sesuatu yang berharga secara tidak sengaja.",
        example: "Pertemuan dengan investor itu adalah serendipity yang mengubah hidupnya."
      }
    ],
    synonyms: ["Chance", "Fortune", "Luck", "Coincidence", "Fate"],
    translations: [
      { flag: "🇮🇩", text: "Keberuntungan" },
      { flag: "🇪🇸", text: "Serendipia" }
    ]
  },
  {
    word: "Resilient",
    phonetic: "/rɪˈzɪl.jənt/",
    partOfSpeech: "Adjective",
    wordForms: ["Resilience (n)", "Resiliently (adv)"],
    definitions: [
      {
        definition: "Mampu pulih dengan cepat dari kesulitan atau perubahan.",
        example: "Anak-anak sangat resilient dalam menghadapi perubahan."
      },
      {
        definition: "Tahan terhadap tekanan atau stres.",
        example: "Material ini sangat resilient terhadap panas."
      }
    ],
    synonyms: ["Flexible", "Adaptable", "Tough", "Strong", "Durable"],
    translations: [
      { flag: "🇮🇩", text: "Tangguh" },
      { flag: "🇪🇸", text: "Resistente" }
    ]
  },
  {
    word: "Ephemeral",
    phonetic: "/ɪˈfem.ər.əl/",
    partOfSpeech: "Adjective",
    wordForms: ["Ephemerally (adv)", "Ephemerality (n)"],
    definitions: [
      {
        definition: "Berlangsung hanya untuk waktu yang singkat.",
        example: "Ketenaran di media sosial seringkali ephemeral."
      }
    ],
    synonyms: ["Temporary", "Brief", "Fleeting", "Momentary", "Transient"],
    translations: [
      { flag: "🇮🇩", text: "Sementara" },
      { flag: "🇪🇸", text: "Efímero" }
    ]
  },
  {
    word: "Ubiquitous",
    phonetic: "/juːˈbɪk.wɪ.təs/",
    partOfSpeech: "Adjective",
    wordForms: ["Ubiquitously (adv)", "Ubiquity (n)"],
    definitions: [
      {
        definition: "Hadir di mana-mana atau sangat umum.",
        example: "Smartphone telah menjadi ubiquitous dalam kehidupan modern."
      }
    ],
    synonyms: ["Omnipresent", "Universal", "Pervasive", "Widespread", "Common"],
    translations: [
      { flag: "🇮🇩", text: "Ada di mana-mana" },
      { flag: "🇪🇸", text: "Ubicuo" }
    ]
  }
];

export const searchDictionary = (query) => {
  if (!query.trim()) return [];
  
  const searchTerm = query.toLowerCase();
  return dictionaryData.filter(word => 
    word.word.toLowerCase().includes(searchTerm) ||
    word.definitions.some(def => 
      def.definition.toLowerCase().includes(searchTerm)
    ) ||
    word.synonyms.some(synonym => 
      synonym.toLowerCase().includes(searchTerm)
    )
  );
}; 