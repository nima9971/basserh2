
export type Language = 'en' | 'ar' | 'fa' | 'fr';

export interface MultiLanguageText {
  en: string;
  ar: string;
  fa: string;
  fr: string;
}

export interface HistoricalFigure {
  id: string;
  name: MultiLanguageText;
  titles: MultiLanguageText;
  category: 'Prophet' | 'Imam' | 'Lady';
  image: string;
  birth: MultiLanguageText;
  death: MultiLanguageText;
  father: MultiLanguageText;
  mother: MultiLanguageText;
  birthPlace: MultiLanguageText;
  shrinePlace: MultiLanguageText;
  knownFor: MultiLanguageText;
  summary: MultiLanguageText;
}

export interface Product {
  id: string;
  name: MultiLanguageText;
  description: MultiLanguageText;
  longDescription?: MultiLanguageText;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviewsCount: number;
  stock: number;
  features?: MultiLanguageText[];
}

export interface Lesson {
  id: string;
  title: MultiLanguageText;
  content: MultiLanguageText;
  duration: string;
}

export interface Course {
  id: string;
  title: MultiLanguageText;
  instructor: MultiLanguageText;
  description: MultiLanguageText;
  syllabus: Lesson[];
  thumbnail: string;
  ageGroup: string;
  longDescription?: MultiLanguageText;
}

export interface Story {
  id: string;
  title: MultiLanguageText;
  preview: MultiLanguageText;
  content: MultiLanguageText;
  image: string;
  author: MultiLanguageText;
}

export interface QuizQuestion {
  id: string;
  category: 'Quran' | 'Prophets';
  personId?: string;
  level: 1 | 2 | 3;
  question: MultiLanguageText;
  options: MultiLanguageText[];
  correctAnswerIndex: number;
}

export interface Dua {
  id: string;
  title: MultiLanguageText;
  arabic: string;
  translation: MultiLanguageText;
  transliteration: MultiLanguageText;
  category: string;
}

export interface Translations {
  nav: {
    home: string;
    courses: string;
    shop: string;
    games: string;
    duas: string;
    stories: string;
    stars: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    startLearning: string;
    featuredCourses: string;
  };
  login: {
    welcome: string;
    subtitle: string;
    emailLabel: string;
    passwordLabel: string;
    button: string;
    comingSoonTitle: string;
    comingSoonDesc: string;
  };
  stars: {
    title: string;
    subtitle: string;
    birth: string;
    death: string;
    father: string;
    mother: string;
    birthPlace: string;
    shrine: string;
    legacy: string;
  };
  games: {
    title: string;
    quiz: string;
    memory: string;
    quizDesc: string;
    memoryDesc: string;
    playNow: string;
    score: string;
    wellDone: string;
    tryAgain: string;
    selectTopic: string;
    selectLevel: string;
    quranTopic: string;
    prophetsTopic: string;
    level: string;
    selectCharacter: string;
  };
  shop: {
    title: string;
    buyNow: string;
    currency: string;
    rating: string;
    reviews: string;
    stock: string;
    features: string;
    inStock: string;
    outOfStock: string;
  };
  courses: {
    curriculum: string;
    lessons: string;
    enroll: string;
    about: string;
  };
  stories: {
    title: string;
    subtitle: string;
    readNow: string;
  };
  common: {
    loading: string;
    error: string;
    back: string;
  };
  // New Sections
  footer: {
    brandName: string;
    slogan: string;
    explore: string;
    support: string;
    rights: string;
    privacy: string;
    cookies: string;
    security: string;
    helpCenter: string;
    parentsGuide: string;
    safetyRules: string;
    terms: string;
    about: string;
  };
  hero: {
    badge: string;
    subtitle: string;
  };
  sections: {
    academyTitle: string;
    academySubtitle: string;
    viewTracks: string;
    gamesTitle: string;
    gamesSubtitle: string;
    duaTitle: string;
    duaSubtitle: string;
    duaBadge: string;
    gameArena: string;
    academyTracks: string;
  };
  games_ui: {
    moves: string;
    score: string;
    playAgain: string;
    watch: string;
    yourTurn: string;
    oops: string;
    gameOver: string;
    memoryWin: string;
    nourTitle: string;
    nourDesc: string;
    nourIntro: string;
    nourIntroDesc: string;
    tryAgain: string;
    back: string;
    level: string;
  };
  course_details: {
    age: string;
    with: string;
    ready: string;
    join: string;
    didYouKnow: string;
    didYouKnowText: string;
  };
  product_details: {
    secret: string;
    secretText: string;
    added: string;
  };
  stories_ui: {
    by: string;
  };
  support: {
    helpTitle: string;
    helpDesc: string;
    parentsTitle: string;
    parentsDesc: string;
    safetyTitle: string;
    safetyDesc: string;
    termsTitle: string;
    termsDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    visionTitle: string;
    visionDesc: string;
    backHome: string;
  };
}
