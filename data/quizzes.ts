
import { QuizQuestion, MultiLanguageText } from '../types';

export interface QuizPerson {
  id: string;
  name: MultiLanguageText;
  image: string;
  category: 'Prophet' | 'Imam' | 'Lady';
}

export const quizPersons: QuizPerson[] = [
  // 5 Ulu'l Azm Prophets
  { id: 'mohammad', name: { en: 'Prophet Mohammad (PBUH)', ar: 'النبي محمد (ص)', fa: 'حضرت محمد (ص)', fr: 'Prophète Mohammad (PSLF)' }, category: 'Prophet', image: 'https://images.unsplash.com/photo-1564121211835-e88c852648ab?auto=format&fit=crop&q=80&w=800' }, // Al-Masjid an-Nabawi
  { id: 'noah', name: { en: 'Prophet Nuh (AS)', ar: 'النبي نوح (ع)', fa: 'حضرت نوح (ع)', fr: 'Prophète Nuh (AS)' }, category: 'Prophet', image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&q=80&w=800' }, // Sea/Waves
  { id: 'ibrahim', name: { en: 'Prophet Ibrahim (AS)', ar: 'النبي إبراهيم (ع)', fa: 'حضرت ابراهیم (ع)', fr: 'Prophète Ibrahim (AS)' }, category: 'Prophet', image: 'https://images.unsplash.com/photo-1565552629477-ff9785a27791?auto=format&fit=crop&q=80&w=800' }, // Kaaba
  { id: 'musa', name: { en: 'Prophet Musa (AS)', ar: 'النبي موسى (ع)', fa: 'حضرت موسی (ع)', fr: 'Prophète Musa (AS)' }, category: 'Prophet', image: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&q=80&w=800' }, // Desert/Sinai
  { id: 'isa', name: { en: 'Prophet Isa (AS)', ar: 'النبي عيسى (ع)', fa: 'حضرت عیسی (ع)', fr: 'Prophète Isa (AS)' }, category: 'Prophet', image: 'https://images.unsplash.com/photo-1544986581-efac024faf62?auto=format&fit=crop&q=80&w=800' }, // Jerusalem

  // Ladies
  { id: 'fatima', name: { en: 'Lady Fatima (SA)', ar: 'السيدة فاطمة (ع)', fa: 'حضرت فاطمه (س)', fr: 'Sainte Fatima (AS)' }, category: 'Lady', image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=800' }, // Islamic Art
  { id: 'maryam', name: { en: 'Lady Maryam (SA)', ar: 'السيدة مريم (ع)', fa: 'حضرت مریم (س)', fr: 'Sainte Maryam (AS)' }, category: 'Lady', image: 'https://images.unsplash.com/photo-1563080760-449793574c3e?auto=format&fit=crop&q=80&w=800' }, // Jerusalem

  // 12 Imams
  { id: 'ali', name: { en: 'Imam Ali (AS)', ar: 'الإمام علي (ع)', fa: 'امام علی (ع)', fr: 'Imam Ali (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1578894381163-e72c17f2b6d5?auto=format&fit=crop&q=80&w=800' }, // Najaf Golden Dome
  { id: 'hassan', name: { en: 'Imam Hassan (AS)', ar: 'الإمام الحسن (ع)', fa: 'امام حسن (ع)', fr: 'Imam Hassan (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1550951298-5c7b95a66b6c?auto=format&fit=crop&q=80&w=800' }, // Medina
  { id: 'hussain', name: { en: 'Imam Hussain (AS)', ar: 'الإمام الحسين (ع)', fa: 'امام حسین (ع)', fr: 'Imam Hussain (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&q=80&w=800' }, // Karbala
  { id: 'sajjad', name: { en: 'Imam Sajjad (AS)', ar: 'الإمام السجاد (ع)', fa: 'امام سجاد (ع)', fr: 'Imam Sajjad (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1594903332733-69022415552d?auto=format&fit=crop&q=80&w=800' }, // Prayer/Baqi
  { id: 'baqir', name: { en: 'Imam Baqir (AS)', ar: 'الإمام الباقر (ع)', fa: 'امام باقر (ع)', fr: 'Imam Baqir (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&q=80&w=800' }, // Knowledge
  { id: 'sadiq', name: { en: 'Imam Sadiq (AS)', ar: 'الإمام الصادق (ع)', fa: 'امام صادق (ع)', fr: 'Imam Sadiq (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800' }, // Teaching
  { id: 'kadhim', name: { en: 'Imam Kazim (AS)', ar: 'الإمام الكاظم (ع)', fa: 'امام کاظم (ع)', fr: 'Imam Kazim (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&q=80&w=800' }, // Kadhimiya
  { id: 'reza', name: { en: 'Imam Reza (AS)', ar: 'الإمام الرضا (ع)', fa: 'امام رضا (ع)', fr: 'Imam Reza (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1580220970634-314227181514?auto=format&fit=crop&q=80&w=800' }, // Mashhad
  { id: 'jawad', name: { en: 'Imam Jawad (AS)', ar: 'الإمام الجواد (ع)', fa: 'امام جواد (ع)', fr: 'Imam Jawad (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?auto=format&fit=crop&q=80&w=800' }, // Kadhimiya
  { id: 'hadi', name: { en: 'Imam Hadi (AS)', ar: 'الإمام الهادي (ع)', fa: 'امام هادی (ع)', fr: 'Imam Hadi (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1577269704230-07bfd754b207?auto=format&fit=crop&q=80&w=800' }, // Samarra
  { id: 'askari', name: { en: 'Imam Askari (AS)', ar: 'الإمام العسكري (ع)', fa: 'امام عسکری (ع)', fr: 'Imam Askari (AS)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1577269704230-07bfd754b207?auto=format&fit=crop&q=80&w=800' }, // Samarra
  { id: 'mahdi', name: { en: 'Imam Mahdi (AJ)', ar: 'الإمام المهدي (عج)', fa: 'امام زمان (عج)', fr: 'Imam Mahdi (AJ)' }, category: 'Imam', image: 'https://images.unsplash.com/photo-1577269704230-07bfd754b207?auto=format&fit=crop&q=80&w=800' }, // Samarra/Hidden
];

export const quizzes: QuizQuestion[] = [
  // ==================================================================================
  // QURAN QUIZZES (LEVEL 1, 2, 3) - RANDOMIZED ANSWERS
  // ==================================================================================

  // --- LEVEL 1: Quran Basics ---
  { 
    id: 'quran-l1-1', category: 'Quran', level: 1, 
    question: { en: 'How many Surahs are there in the Quran?', ar: 'كم عدد سور القرآن الكريم؟', fa: 'قرآن کریم چند سوره دارد؟', fr: 'Combien y a-t-il de sourates dans le Coran ?' }, 
    options: [
      { en: '110', ar: '١١٠', fa: '۱۱۰', fr: '110' }, 
      { en: '114', ar: '١١٤', fa: '۱۱۴', fr: '114' }, 
      { en: '99', ar: '٩٩', fa: '۹۹', fr: '99' }, 
      { en: '120', ar: '١٢٠', fa: '۱۲۰', fr: '120' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'quran-l1-2', category: 'Quran', level: 1, 
    question: { en: 'Which Surah is the first one in the Quran?', ar: 'ما هي أول سورة في القرآن؟', fa: 'اولین سوره قرآن کدام است؟', fr: 'Quelle est la première sourate du Coran ?' }, 
    options: [
      { en: 'Al-Baqarah', ar: 'البقرة', fa: 'بقره', fr: 'Al-Baqarah' }, 
      { en: 'An-Nas', ar: 'الناس', fa: 'ناس', fr: 'An-Nas' }, 
      { en: 'Al-Fatiha', ar: 'الفاتحة', fa: 'فاتحه', fr: 'Al-Fatiha' }, 
      { en: 'Al-Ikhlas', ar: 'الإخلاص', fa: 'اخلاص', fr: 'Al-Ikhlas' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'quran-l1-3', category: 'Quran', level: 1, 
    question: { en: 'Which Surah is known as the "Heart of the Quran"?', ar: 'أي سورة تسمى "قلب القرآن"؟', fa: 'کدام سوره به "قلب قرآن" معروف است؟', fr: 'Quelle sourate est connue comme le "Cœur du Coran" ?' }, 
    options: [
      { en: 'Yasin', ar: 'يس', fa: 'یس', fr: 'Yasin' }, 
      { en: 'Ar-Rahman', ar: 'الرحمن', fa: 'الرحمن', fr: 'Ar-Rahman' }, 
      { en: 'Al-Mulk', ar: 'الملك', fa: 'ملک', fr: 'Al-Mulk' }, 
      { en: 'Al-Kahf', ar: 'الكهف', fa: 'کهف', fr: 'Al-Kahf' }
    ], 
    correctAnswerIndex: 0 
  },
  { 
    id: 'quran-l1-4', category: 'Quran', level: 1, 
    question: { en: 'What is the shortest Surah in the Quran?', ar: 'ما هي أقصر سورة في القرآن؟', fa: 'کوتاه‌ترین سوره قرآن کدام است؟', fr: 'Quelle est la sourate la plus courte du Coran ?' }, 
    options: [
      { en: 'Al-Asr', ar: 'العصر', fa: 'عصر', fr: 'Al-Asr' }, 
      { en: 'Al-Kawthar', ar: 'الكوثر', fa: 'کوثر', fr: 'Al-Kawthar' }, 
      { en: 'Al-Ikhlas', ar: 'الإخلاص', fa: 'اخلاص', fr: 'Al-Ikhlas' }, 
      { en: 'An-Nas', ar: 'الناس', fa: 'ناس', fr: 'An-Nas' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'quran-l1-5', category: 'Quran', level: 1, 
    question: { en: 'What was the first word revealed to the Prophet (PBUH)?', ar: 'ما هي أول كلمة نزلت على النبي (ص)؟', fa: 'اولین کلمه‌ای که بر پیامبر (ص) نازل شد چه بود؟', fr: 'Quel a été le premier mot révélé au Prophète (PSLF) ?' }, 
    options: [
      { en: 'Write', ar: 'اكتب', fa: 'بنویس', fr: 'Écris' }, 
      { en: 'Read (Iqra)', ar: 'اقرأ', fa: 'بخوان (اقرأ)', fr: 'Lis (Iqra)' }, 
      { en: 'Listen', ar: 'استمع', fa: 'گوش کن', fr: 'Écoute' }, 
      { en: 'Speak', ar: 'تكلم', fa: 'صحبت کن', fr: 'Parle' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'quran-l1-6', category: 'Quran', level: 1, 
    question: { en: 'In which month was the Quran revealed?', ar: 'في أي شهر نزل القرآن؟', fa: 'قرآن در کدام ماه نازل شد؟', fr: 'Pendant quel mois le Coran a-t-il été révélé ?' }, 
    options: [
      { en: 'Rajab', ar: 'رجب', fa: 'رجب', fr: 'Rajab' }, 
      { en: 'Ramadan', ar: 'رمضان', fa: 'رمضان', fr: 'Ramadan' }, 
      { en: 'Sha\'ban', ar: 'شعبان', fa: 'شعبان', fr: 'Cha\'ban' }, 
      { en: 'Muharram', ar: 'محرم', fa: 'محرم', fr: 'Mouharram' }
    ], 
    correctAnswerIndex: 1 
  },

  // --- LEVEL 2: Stories & Meanings ---
  { 
    id: 'quran-l2-1', category: 'Quran', level: 2, 
    question: { en: 'Which Prophet is mentioned the most in the Quran?', ar: 'من هو النبي الأكثر ذكراً في القرآن؟', fa: 'نام کدام پیامبر بیشتر در قرآن آمده است؟', fr: 'Quel prophète est le plus mentionné dans le Coran ?' }, 
    options: [
      { en: 'Isa (AS)', ar: 'عيسى (ع)', fa: 'عیسی (ع)', fr: 'Isa (AS)' }, 
      { en: 'Ibrahim (AS)', ar: 'إبراهيم (ع)', fa: 'ابراهیم (ع)', fr: 'Ibrahim (AS)' }, 
      { en: 'Musa (AS)', ar: 'موسى (ع)', fa: 'موسی (ع)', fr: 'Musa (AS)' }, 
      { en: 'Mohammad (PBUH)', ar: 'محمد (ص)', fa: 'محمد (ص)', fr: 'Mohammad (PSLF)' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'quran-l2-2', category: 'Quran', level: 2, 
    question: { en: 'Which Surah is named after a woman?', ar: 'أي سورة سميت باسم امرأة؟', fa: 'کدام سوره به نام یک زن است؟', fr: 'Quelle sourate porte le nom d\'une femme ?' }, 
    options: [
      { en: 'Khadija', ar: 'خديجة', fa: 'خدیجه', fr: 'Khadija' }, 
      { en: 'Asiya', ar: 'آسيا', fa: 'آسیه', fr: 'Asiya' }, 
      { en: 'Maryam', ar: 'مريم', fa: 'مریم', fr: 'Maryam' }, 
      { en: 'Fatima', ar: 'فاطمة', fa: 'فاطمه', fr: 'Fatima' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'quran-l2-3', category: 'Quran', level: 2, 
    question: { en: 'In which Surah is "Ayatul Kursi" found?', ar: 'في أي سورة توجد "آية الكرسي"؟', fa: '"آیةالکرسی" در کدام سوره است؟', fr: 'Dans quelle sourate se trouve "Ayatul Kursi" ?' }, 
    options: [
      { en: 'Al-Imran', ar: 'آل عمران', fa: 'آل‌عمران', fr: 'Al-Imran' }, 
      { en: 'Al-Baqarah', ar: 'البقرة', fa: 'بقره', fr: 'Al-Baqarah' }, 
      { en: 'Yasin', ar: 'يس', fa: 'یس', fr: 'Yasin' }, 
      { en: 'Al-Mulk', ar: 'الملك', fa: 'ملک', fr: 'Al-Mulk' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'quran-l2-4', category: 'Quran', level: 2, 
    question: { en: 'What is the name of the cave where revelation started?', ar: 'ما اسم الغار الذي بدأ فيه الوحي؟', fa: 'نام غاری که وحی در آن آغاز شد چیست؟', fr: 'Quel est le nom de la grotte où la révélation a commencé ?' }, 
    options: [
      { en: 'Thawr', ar: 'ثور', fa: 'ثور', fr: 'Thawr' }, 
      { en: 'Hira', ar: 'حراء', fa: 'حرا', fr: 'Hira' }, 
      { en: 'Kahf', ar: 'الكهف', fa: 'کهف', fr: 'Kahf' }, 
      { en: 'Uhud', ar: 'أحد', fa: 'احد', fr: 'Uhud' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'quran-l2-5', category: 'Quran', level: 2, 
    question: { en: 'Which two Surahs are for protection (Al-Mu\'awwidhatayn)?', ar: 'ما هما السورتان المعوذتان؟', fa: 'دو سوره‌ای که برای پناه بردن هستند (معوذتین) کدامند؟', fr: 'Quelles sont les deux sourates de protection (Al-Mu\'awwidhatayn) ?' }, 
    options: [
      { en: 'Fatiha & Baqarah', ar: 'الفاتحة والبقرة', fa: 'فاتحه و بقره', fr: 'Fatiha & Baqarah' }, 
      { en: 'Yasin & Rahman', ar: 'يس والرحمن', fa: 'یس و الرحمن', fr: 'Yasin & Rahman' }, 
      { en: 'Falaq & Nas', ar: 'الفلق والناس', fa: 'فلق و ناس', fr: 'Falaq & Nas' }, 
      { en: 'Kawthar & Ikhlas', ar: 'الكوثر والإخلاص', fa: 'کوثر و اخلاص', fr: 'Kawthar & Ikhlas' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'quran-l2-6', category: 'Quran', level: 2, 
    question: { en: 'Laylat al-Qadr is better than...', ar: 'ليلة القدر خير من...', fa: 'شب قدر از ... بهتر است؟', fr: 'Laylat al-Qadr est meilleure que...' }, 
    options: [
      { en: '1000 Months', ar: 'ألف شهر', fa: 'هزار ماه', fr: '1000 Mois' }, 
      { en: '100 Years', ar: 'مئة سنة', fa: 'صد سال', fr: '100 Ans' }, 
      { en: '1000 Days', ar: 'ألف يوم', fa: 'هزار روز', fr: '1000 Jours' }, 
      { en: '10 Years', ar: 'عشر سنوات', fa: 'ده سال', fr: '10 Ans' }
    ], 
    correctAnswerIndex: 0 
  },

  // --- LEVEL 3: Deeper Knowledge ---
  { 
    id: 'quran-l3-1', category: 'Quran', level: 3, 
    question: { en: 'Which Surah has two Bismillahs?', ar: 'أي سورة فيها بسملتان؟', fa: 'کدام سوره دو بسم‌الله دارد؟', fr: 'Quelle sourate a deux Bismillah ?' }, 
    options: [
      { en: 'At-Tawbah', ar: 'التوبة', fa: 'توبه', fr: 'At-Tawbah' }, 
      { en: 'An-Naml', ar: 'النمل', fa: 'نمل', fr: 'An-Naml' }, 
      { en: 'Al-Baqarah', ar: 'البقرة', fa: 'بقره', fr: 'Al-Baqarah' }, 
      { en: 'An-Nahl', ar: 'النحل', fa: 'نحل', fr: 'An-Nahl' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'quran-l3-2', category: 'Quran', level: 3, 
    question: { en: 'Which Surah does NOT start with Bismillah?', ar: 'أي سورة لا تبدأ بالبسملة؟', fa: 'کدام سوره با بسم‌الله شروع نمی‌شود؟', fr: 'Quelle sourate ne commence pas par Bismillah ?' }, 
    options: [
      { en: 'An-Naml', ar: 'النمل', fa: 'نمل', fr: 'An-Naml' }, 
      { en: 'At-Tawbah', ar: 'التوبة', fa: 'توبه', fr: 'At-Tawbah' }, 
      { en: 'Muhammad', ar: 'محمد', fa: 'محمد', fr: 'Muhammad' }, 
      { en: 'Yasin', ar: 'يس', fa: 'یس', fr: 'Yasin' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'quran-l3-3', category: 'Quran', level: 3, 
    question: { en: 'How many years did the revelation of the Quran take?', ar: 'كم سنة استغرق نزول القرآن؟', fa: 'نزول قرآن چند سال طول کشید؟', fr: 'Combien d\'années a duré la révélation du Coran ?' }, 
    options: [
      { en: '40 years', ar: '٤٠ سنة', fa: '۴۰ سال', fr: '40 ans' }, 
      { en: '10 years', ar: '١٠ سنوات', fa: '۱۰ سال', fr: '10 ans' }, 
      { en: '23 years', ar: '٢٣ سنة', fa: '۲۳ سال', fr: '23 ans' }, 
      { en: '25 years', ar: '٢٥ سنة', fa: '۲۵ سال', fr: '25 ans' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'quran-l3-4', category: 'Quran', level: 3, 
    question: { en: 'Who is the only companion (Sahabi) mentioned by name in the Quran?', ar: 'من هو الصحابي الوحيد المذكور اسمه في القرآن؟', fa: 'تنها صحابه‌ای که نامش در قرآن آمده کیست؟', fr: 'Qui est le seul compagnon (Sahabi) mentionné par son nom dans le Coran ?' }, 
    options: [
      { en: 'Ali ibn Abi Talib', ar: 'علي بن أبي طالب', fa: 'علی بن ابی‌طالب', fr: 'Ali ibn Abi Talib' }, 
      { en: 'Abu Bakr', ar: 'أبو بكر', fa: 'ابوبکر', fr: 'Abou Bakr' }, 
      { en: 'Zayd ibn Harithah', ar: 'زيد بن حارثة', fa: 'زید بن حارثه', fr: 'Zayd ibn Harithah' }, 
      { en: 'Bilal', ar: 'بلال', fa: 'بلال', fr: 'Bilal' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'quran-l3-5', category: 'Quran', level: 3, 
    question: { en: 'Which drink is mentioned in the Quran as a healing for people?', ar: 'ما الشراب الذي ذكر في القرآن فيه شفاء للناس؟', fa: 'چه نوشیدنی در قرآن به عنوان شفا یاد شده است؟', fr: 'Quelle boisson est mentionnée dans le Coran comme une guérison pour les gens ?' }, 
    options: [
      { en: 'Milk', ar: 'اللبن', fa: 'شیر', fr: 'Le lait' }, 
      { en: 'Water', ar: 'الماء', fa: 'آب', fr: 'L\'eau' }, 
      { en: 'Honey', ar: 'العسل', fa: 'عسل', fr: 'Le miel' }, 
      { en: 'Olive Oil', ar: 'زيت الزيتون', fa: 'روغن زیتون', fr: 'L\'huile d\'olive' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'quran-l3-6', category: 'Quran', level: 3, 
    question: { en: 'Which Surah is named after "The Iron"?', ar: 'ما هي السورة التي سميت بـ "الحديد"؟', fa: 'کدام سوره به نام "آهن" است؟', fr: 'Quelle sourate porte le nom de "Le Fer" ?' }, 
    options: [
      { en: 'Al-Hadid', ar: 'الحديد', fa: 'حدید', fr: 'Al-Hadid' }, 
      { en: 'Al-Dhahab', ar: 'الذهب', fa: 'ذهب', fr: 'Al-Dhahab' }, 
      { en: 'Al-Fidda', ar: 'الفضة', fa: 'فضه', fr: 'Al-Fidda' }, 
      { en: 'Al-Nuhas', ar: 'النحاس', fa: 'نحاس', fr: 'Al-Nuhas' }
    ], 
    correctAnswerIndex: 0 
  },


  // ==================================================================================
  // PROPHETS & IMAMS QUIZZES - RANDOMIZED ANSWERS
  // ==================================================================================

  // --- IMAM REZA (AS) ---
  { 
    id: 'reza-l1-1', category: 'Prophets', personId: 'reza', level: 1, 
    question: { en: 'Which animal did Imam Reza (AS) protect from a hunter?', ar: 'أي حيوان حمى الإمام الرضا (ع) من الصياد؟', fa: 'امام رضا (ع) کدام حیوان را از شکارچی پناه داد؟', fr: 'Quel animal l\'Imam Reza (AS) a-t-il protégé d\'un chasseur ?' }, 
    options: [
      { en: 'A Lion', ar: 'أسد', fa: 'شیر', fr: 'Un lion' }, 
      { en: 'A Deer', ar: 'غزال', fa: 'آهو', fr: 'Une biche (cerf)' }, 
      { en: 'A Camel', ar: 'جمل', fa: 'شتر', fr: 'Un chameau' }, 
      { en: 'A Bird', ar: 'طائر', fa: 'پرنده', fr: 'Un oiseau' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'reza-l1-2', category: 'Prophets', personId: 'reza', level: 1, 
    question: { en: 'Imam Reza (AS) is known as "Damen-e-Ahu". What does it mean?', ar: 'ماذا يعني لقب "ضامن الغزال"؟', fa: 'لقب "ضامن آهو" به چه معناست؟', fr: 'L\'Imam Reza (AS) est connu sous le nom de "Damen-e-Ahu". Qu\'est-ce que cela signifie ?' }, 
    options: [
      { en: 'Friend of Animals', ar: 'صديق الحيوانات', fa: 'دوست حیوانات', fr: 'Ami des animaux' }, 
      { en: 'The Brave Hunter', ar: 'الصياد الشجاع', fa: 'شکارچی شجاع', fr: 'Le chasseur courageux' }, 
      { en: 'Guarantor of the Deer', ar: 'ضامن الغزال', fa: 'ضامن آهو', fr: 'Garant de la biche' }, 
      { en: 'King of the Desert', ar: 'ملك الصحراء', fa: 'پادشاه صحرا', fr: 'Roi du désert' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'reza-l1-3', category: 'Prophets', personId: 'reza', level: 1, 
    question: { en: 'In which city is the Holy Shrine of Imam Reza (AS)?', ar: 'في أي مدينة يقع ضريح الإمام الرضا (ع)؟', fa: 'حرم مطهر امام رضا (ع) در کدام شهر است؟', fr: 'Dans quelle ville se trouve le sanctuaire de l\'Imam Reza (AS) ?' }, 
    options: [
      { en: 'Tehran', ar: 'طهران', fa: 'تهران', fr: 'Téhéran' }, 
      { en: 'Mashhad', ar: 'مشهد', fa: 'مشهد', fr: 'Machhad' }, 
      { en: 'Qom', ar: 'قم', fa: 'قم', fr: 'Qom' }, 
      { en: 'Shiraz', ar: 'شيراز', fa: 'شیراز', fr: 'Chiraz' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'reza-l1-4', category: 'Prophets', personId: 'reza', level: 1, 
    question: { en: 'Which sister of Imam Reza (AS) is buried in Qom?', ar: 'من هي أخت الإمام الرضا (ع) المدفونة في قم؟', fa: 'کدام یک از خواهران ایشان در قم دفن شده است؟', fr: 'Quelle sœur de l\'Imam Reza (AS) est enterrée à Qom ?' }, 
    options: [
      { en: 'Lady Maryam', ar: 'السيدة مريم', fa: 'حضرت مریم', fr: 'Sainte Maryam' }, 
      { en: 'Lady Masuma (SA)', ar: 'السيدة معصومة (ع)', fa: 'حضرت معصومه (س)', fr: 'Sainte Ma\'souma (AS)' }, 
      { en: 'Lady Fatima', ar: 'السيدة فاطمة', fa: 'حضرت فاطمه', fr: 'Sainte Fatima' }, 
      { en: 'Lady Zainab', ar: 'السيدة زينب', fa: 'حضرت زینب', fr: 'Sainte Zainab' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'reza-l1-5', category: 'Prophets', personId: 'reza', level: 1, 
    question: { en: 'What color is the dome of Imam Reza\'s (AS) shrine?', ar: 'ما هو لون قبة ضريح الإمام الرضا (ع)؟', fa: 'گنبد حرم امام رضا (ع) چه رنگی است؟', fr: 'De quelle couleur est le dôme du sanctuaire de l\'Imam Reza (AS) ?' }, 
    options: [
      { en: 'Blue', ar: 'أزرق', fa: 'آبی', fr: 'Bleu' }, 
      { en: 'Green', ar: 'أخضر', fa: 'سبز', fr: 'Vert' }, 
      { en: 'Silver', ar: 'فضي', fa: 'نقره‌ای', fr: 'Argent' },
      { en: 'Golden', ar: 'ذهبي', fa: 'طلایی', fr: 'Doré' }
    ], 
    correctAnswerIndex: 3 
  },
  
  // --- PROPHET NUH (AS) ---
  { 
    id: 'noah-l1-1', category: 'Prophets', personId: 'noah', level: 1, 
    question: { en: 'What did Prophet Nuh (AS) build on dry land?', ar: 'ماذا بنى النبي نوح (ع) على الأرض اليابسة؟', fa: 'حضرت نوح (ع) در زمین خشک چه ساخت؟', fr: 'Qu\'a construit le Prophète Nuh (AS) sur la terre ferme ?' }, 
    options: [
      { en: 'A Pyramid', ar: 'هرم', fa: 'یک هرم', fr: 'Une pyramide' }, 
      { en: 'A Huge Ship (Ark)', ar: 'سفينة كبيرة', fa: 'یک کشتی بزرگ', fr: 'Un immense navire (Arche)' }, 
      { en: 'A Garden', ar: 'حديقة', fa: 'یک باغ', fr: 'Un jardin' }, 
      { en: 'A Tower', ar: 'برج', fa: 'یک برج', fr: 'Une tour' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'noah-l1-2', category: 'Prophets', personId: 'noah', level: 1, 
    question: { en: 'How many of each animal did Prophet Nuh (AS) take?', ar: 'كم عدد الحيوانات التي أخذها النبي نوح (ع) من كل نوع؟', fa: 'حضرت نوح (ع) از هر حیوان چند تا سوار کرد؟', fr: 'Combien d\'animaux de chaque espèce le Prophète Nuh (AS) a-t-il emmenés ?' }, 
    options: [
      { en: 'Ten', ar: 'عشرة', fa: 'ده تا', fr: 'Dix' }, 
      { en: 'One', ar: 'واحد', fa: 'یکی', fr: 'Un' }, 
      { en: 'A pair (two)', ar: 'زوج (اثنان)', fa: 'یک جفت (دو تا)', fr: 'Une paire (deux)' }, 
      { en: 'Seven', ar: 'سبعة', fa: 'هفت تا', fr: 'Sept' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'noah-l1-3', category: 'Prophets', personId: 'noah', level: 1, 
    question: { en: 'Why did the people laugh at Prophet Nuh (AS)?', ar: 'لماذا ضحك الناس على النبي نوح (ع)؟', fa: 'چرا مردم به حضرت نوح (ع) خندیدند؟', fr: 'Pourquoi les gens se moquaient-ils du Prophète Nuh (AS) ?' }, 
    options: [
      { en: 'He was talking to animals', ar: 'لأنه كان يتكلم مع الحيوانات', fa: 'چون با حیوانات حرف می‌زد', fr: 'Il parlait aux animaux' }, 
      { en: 'He was building a ship in the desert', ar: 'لأنه كان يبني سفينة في الصحراء', fa: 'چون در بیابان کشتی می‌ساخت', fr: 'Il construisait un navire dans le désert' }, 
      { en: 'He was wearing green', ar: 'لأنه كان يرتدي الأخضر', fa: 'چون لباس سبز می‌پوشید', fr: 'Il portait du vert' }, 
      { en: 'He was very old', ar: 'لأنه كان كبيراً في السن', fa: 'چون خیلی پیر بود', fr: 'Il était très vieux' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'noah-l1-4', category: 'Prophets', personId: 'noah', level: 1, 
    question: { en: 'What started the great flood?', ar: 'ما الذي بدأ الطوفان العظيم؟', fa: 'چه چیزی باعث شروع طوفان بزرگ شد؟', fr: 'Qu\'est-ce qui a déclenché le grand déluge ?' }, 
    options: [
      { en: 'A Giant Wave', ar: 'موجة عملاقة', fa: 'یک موج غول‌آسا', fr: 'Une vague géante' }, 
      { en: 'A Volcano', ar: 'بركان', fa: 'یک آتشفشان', fr: 'Un volcan' }, 
      { en: 'Heavy Rain', ar: 'مطر غزير', fa: 'باران شدید', fr: 'Une pluie battante' }, 
      { en: 'The Wind', ar: 'الرياح', fa: 'باد', fr: 'Le vent' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'noah-l1-5', category: 'Prophets', personId: 'noah', level: 1, 
    question: { en: 'How long did Prophet Nuh (AS) invite people to Allah?', ar: 'كم من الوقت دعا النبي نوح (ع) الناس إلى الله؟', fa: 'حضرت نوح (ع) چند سال مردم را به خدا دعوت کرد؟', fr: 'Pendant combien de temps le Prophète Nuh (AS) a-t-il invité les gens vers Allah ?' }, 
    options: [
      { en: '100 years', ar: '١٠٠ سنة', fa: '۱۰۰ سال', fr: '100 ans' }, 
      { en: '50 years', ar: '٥٠ سنة', fa: '۵۰ سال', fr: '50 ans' }, 
      { en: '1000 years', ar: '١٠٠٠ سنة', fa: '۱۰۰۰ سال', fr: '1000 ans' },
      { en: '950 years', ar: '٩٥٠ سنة', fa: '۹۵۰ سال', fr: '950 ans' }
    ], 
    correctAnswerIndex: 3 
  },

  // --- PROPHET IBRAHIM (AS) ---
  { 
    id: 'ibrahim-l1-1', category: 'Prophets', personId: 'ibrahim', level: 1, 
    question: { en: 'What happened when Prophet Ibrahim (AS) was thrown into the fire?', ar: 'ماذا حدث عندما ألقي النبي إبراهيم (ع) في النار؟', fa: 'وقتی حضرت ابراهیم (ع) را در آتش انداختند چه شد؟', fr: 'Que s\'est-il passé quand le Prophète Ibrahim (AS) a été jeté dans le feu ?' }, 
    options: [
      { en: 'He flew away', ar: 'طار بعيداً', fa: 'او پرواز کرد', fr: 'Il s\'est envolé' }, 
      { en: 'The fire became cool and safe', ar: 'أصبحت النار باردة وسلاماً', fa: 'آتش سرد و گلستان شد', fr: 'Le feu est devenu frais et sûr' }, 
      { en: 'The rain put it out', ar: 'أطفأها المطر', fa: 'باران آن را خاموش کرد', fr: 'La pluie l\'a éteint' }, 
      { en: 'He used a shield', ar: 'استخدم درعاً', fa: 'او از سپر استفاده کرد', fr: 'Il a utilisé un bouclier' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'ibrahim-l1-2', category: 'Prophets', personId: 'ibrahim', level: 1, 
    question: { en: 'Who did Prophet Ibrahim (AS) rebuild the Kaaba with?', ar: 'مع من أعاد النبي إبراهيم (ع) بناء الكعبة؟', fa: 'حضرت ابراهیم (ع) کعبه را با کمک چه کسی ساخت؟', fr: 'Avec qui le Prophète Ibrahim (AS) a-t-il reconstruit la Kaaba ?' }, 
    options: [
      { en: 'Prophet Nuh (AS)', ar: 'النبي نوح (ع)', fa: 'حضرت نوح (ع)', fr: 'Le Prophète Nuh (AS)' }, 
      { en: 'Prophet Musa (AS)', ar: 'النبي موسى (ع)', fa: 'حضرت موسی (ع)', fr: 'Le Prophète Musa (AS)' }, 
      { en: 'His son Ismail (AS)', ar: 'ابنه إسماعيل (ع)', fa: 'پسرش حضرت اسماعیل (ع)', fr: 'Son fils Ismaïl (AS)' }, 
      { en: 'Angel Jibraeel', ar: 'الملك جبريل', fa: 'حضرت جبرئیل', fr: 'L\'Ange Jibraïl' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'ibrahim-l1-3', category: 'Prophets', personId: 'ibrahim', level: 1, 
    question: { en: 'Prophet Ibrahim (AS) is called "Khalilullah". What does it mean?', ar: 'ماذا يعني لقب "خليل الله"؟', fa: 'لقب "خلیل‌الله" به چه معناست؟', fr: 'Le Prophète Ibrahim (AS) est appelé "Khalilullah". Qu\'est-ce que cela signifie ?' }, 
    options: [
      { en: 'Messenger of Allah', ar: 'رسول الله', fa: 'فرستاده خدا', fr: 'Le Messager d\'Allah' }, 
      { en: 'Friend of Allah', ar: 'خليل الله (صديق الله)', fa: 'دوست خدا', fr: 'L\'Ami d\'Allah' }, 
      { en: 'Servant of Allah', ar: 'عبد الله', fa: 'بنده خدا', fr: 'Le Serviteur d\'Allah' }, 
      { en: 'Sword of Allah', ar: 'سيف الله', fa: 'شمشیر خدا', fr: 'L\'Épée d\'Allah' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'ibrahim-l1-4', category: 'Prophets', personId: 'ibrahim', level: 1, 
    question: { en: 'What did Prophet Ibrahim (AS) use to break the idols?', ar: 'ماذا استخدم النبي إبراهيم (ع) لتحطيم الأصنام؟', fa: 'حضرت ابراهیم (ع) با چه چیزی بت‌ها را شکست؟', fr: 'Qu\'a utilisé le Prophète Ibrahim (AS) pour briser les idoles ?' }, 
    options: [
      { en: 'A Sword', ar: 'سيف', fa: 'شمشیر', fr: 'Une épée' }, 
      { en: 'His Hands', ar: 'يداه', fa: 'دست‌هایش', fr: 'Ses mains' }, 
      { en: 'An Axe', ar: 'فأس', fa: 'تبر', fr: 'Une hache' }, 
      { en: 'A Stone', ar: 'حجر', fa: 'سنگ', fr: 'Une pierre' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'ibrahim-l1-5', category: 'Prophets', personId: 'ibrahim', level: 1, 
    question: { en: 'Where was Prophet Ibrahim (AS) born?', ar: 'أين ولد النبي إبراهيم (ع)؟', fa: 'حضرت ابراهیم (ع) کجا به دنیا آمد؟', fr: 'Où est né le Prophète Ibrahim (AS) ?' }, 
    options: [
      { en: 'Babylon (Iraq)', ar: 'بابل (العراق)', fa: 'بابل (عراق)', fr: 'Babylone (Irak)' }, 
      { en: 'Mecca', ar: 'مكة', fa: 'مکه', fr: 'La Mecque' }, 
      { en: 'Egypt', ar: 'مصر', fa: 'مصر', fr: 'Égypte' }, 
      { en: 'Jerusalem', ar: 'القدس', fa: 'قدس', fr: 'Jérusalem' }
    ], 
    correctAnswerIndex: 0 
  },

  // --- PROPHET MUSA (AS) ---
  { 
    id: 'musa-l1-1', category: 'Prophets', personId: 'musa', level: 1, 
    question: { en: 'What did Prophet Musa (AS) staff turn into?', ar: 'ماذا تحولت عصا النبي موسى (ع)؟', fa: 'عصای حضرت موسی (ع) به چه چیزی تبدیل شد؟', fr: 'En quoi le bâton du Prophète Musa (AS) s\'est-il transformé ?' }, 
    options: [
      { en: 'A golden bird', ar: 'طائر ذهبي', fa: 'یک پرنده طلایی', fr: 'Un oiseau doré' }, 
      { en: 'A sword', ar: 'سيف', fa: 'یک شمشیر', fr: 'Une épée' }, 
      { en: 'A large snake', ar: 'ثعبان كبير', fa: 'یک مار بزرگ', fr: 'Un grand serpent' }, 
      { en: 'A tree', ar: 'شجرة', fa: 'یک درخت', fr: 'Un arbre' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'musa-l1-2', category: 'Prophets', personId: 'musa', level: 1, 
    question: { en: 'Which sea did Allah split for Prophet Musa (AS)?', ar: 'أي بحر شقه الله للنبي موسى (ع)؟', fa: 'خدا کدام دریا را برای حضرت موسی (ع) شکافت؟', fr: 'Quelle mer Allah a-t-il fendue pour le Prophète Musa (AS) ?' }, 
    options: [
      { en: 'The Dead Sea', ar: 'البحر الميت', fa: 'دریای مرده', fr: 'La Mer Morte' }, 
      { en: 'The Red Sea', ar: 'البحر الأحمر', fa: 'دریای سرخ', fr: 'La Mer Rouge' }, 
      { en: 'The Mediterranean', ar: 'البحر المتوسط', fa: 'دریای مدیترane', fr: 'La Méditerranée' }, 
      { en: 'The Caspian Sea', ar: 'بحر قزوين', fa: 'دریای خزر', fr: 'La Mer Caspienne' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'musa-l1-3', category: 'Prophets', personId: 'musa', level: 1, 
    question: { en: 'To which mountain did Musa (AS) go to talk to Allah?', ar: 'إلى أي جبل ذهب موسى (ع) ليكلم الله؟', fa: 'حضرت موسی (ع) برای سخن گفتن با خدا به کدام کوه رفت؟', fr: 'Sur quelle montagne Musa (AS) est-il allé pour parler à Allah ?' }, 
    options: [
      { en: 'Mount Uhud', ar: 'جبل أحد', fa: 'کوه احد', fr: 'Le Mont Uhud' }, 
      { en: 'Mount Hira', ar: 'جبل حراء', fa: 'کوه حرا', fr: 'Le Mont Hira' }, 
      { en: 'Mount Everest', ar: 'جبل إيفرست', fa: 'کوه اورست', fr: 'Le Mont Everest' },
      { en: 'Mount Sinai (Tur)', ar: 'جبل سيناء (الطور)', fa: 'کوه سینا (طور)', fr: 'Le Mont Sinaï (Tour)' }
    ], 
    correctAnswerIndex: 3 
  },
  { 
    id: 'musa-l1-4', category: 'Prophets', personId: 'musa', level: 1, 
    question: { en: 'What was the miracle of Prophet Musa (AS) hand?', ar: 'ما كانت معجزة يد النبي موسى (ع)؟', fa: 'معجزه دست حضرت موسی (ع) چه بود؟', fr: 'Quel était le miracle de la main du Prophète Musa (AS) ?' }, 
    options: [
      { en: 'It would turn into gold', ar: 'كانت تتحول لذهب', fa: 'به طلا تبدیل می‌شد', fr: 'Elle se transformait en or' }, 
      { en: 'It would shine brightly like a sun', ar: 'كانت تشع ضوءاً كالشمس', fa: 'مثل خورشید می‌درخشید', fr: 'Elle brillait comme un soleil' }, 
      { en: 'It could heal people', ar: 'كانت تشفي الناس', fa: 'مردم را شفا می‌داد', fr: 'Elle pouvait guérir les gens' }, 
      { en: 'It could fly', ar: 'كانت تطير', fa: 'پرواز می‌کرد', fr: 'Elle pouvait voler' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'musa-l1-5', category: 'Prophets', personId: 'musa', level: 1, 
    question: { en: 'Who was the king who tried to stop Prophet Musa (AS)?', ar: 'من هو الملك الذي حاول إيقاف النبي موسى (ع)؟', fa: 'پادشاهی که سعی کرد جلوی حضرت موسی (ع) را بگیرد که بود؟', fr: 'Qui était le roi qui a essayé d\'arrêter le Prophète Musa (AS) ?' }, 
    options: [
      { en: 'Namrud', ar: 'نمرود', fa: 'نمرود', fr: 'Nemrod' }, 
      { en: 'Pharaoh', ar: 'فرعون', fa: 'فرعون', fr: 'Pharaon' }, 
      { en: 'Abu Jahl', ar: 'أبو جهل', fa: 'ابوجهل', fr: 'Abu Jahl' }, 
      { en: 'Yazid', ar: 'يزيد', fa: 'یزید', fr: 'Yazid' }
    ], 
    correctAnswerIndex: 1 
  },

  // --- LADY FATIMA (SA) ---
  { 
    id: 'fatima-l1-1', category: 'Prophets', personId: 'fatima', level: 1, 
    question: { en: 'What is the special title of Lady Fatima (SA) that means "The Shining One"?', ar: 'ما هو لقب السيدة فاطمة (ع) الذي يعني "المشرقة"؟', fa: 'لقب حضرت فاطمه (س) که به معنای "درخشان" است چیست؟', fr: 'Quel est le titre spécial de Sainte Fatima (AS) qui signifie "L\'Éclatante" ?' }, 
    options: [
      { en: 'Al-Kubra', ar: 'الكبرى', fa: 'الکبری', fr: 'Al-Kubra' }, 
      { en: 'Az-Zahra', ar: 'الزهراء', fa: 'الزهرا', fr: 'Az-Zahra' }, 
      { en: 'Al-Mubarakah', ar: 'المباركة', fa: 'المبارکه', fr: 'Al-Mubarakah' }, 
      { en: 'Al-Hasanah', ar: 'الحسنة', fa: 'الحسنه', fr: 'Al-Hasanah' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'fatima-l1-2', category: 'Prophets', personId: 'fatima', level: 1, 
    question: { en: 'What is the name of the special dhikr (remembrance) given to her?', ar: 'ما هو اسم الذكر الخاص الذي أهدي لها؟', fa: 'نام تسبیح مخصوصی که به ایشان هدیه داده شد چیست؟', fr: 'Quel est le nom du dhikr (invocation) spécial qui lui a été enseigné ?' }, 
    options: [
      { en: 'Salawat', ar: 'الصلوات', fa: 'صلوات', fr: 'Salawat' }, 
      { en: 'Istighfar', ar: 'الاستغفار', fa: 'استغفار', fr: 'Istighfar' }, 
      { en: 'Tasbih of Fatima (SA)', ar: 'تسبيح فاطمة (ع)', fa: 'تسبیحات حضرت زهرا (س)', fr: 'Tasbih de Fatima (AS)' }, 
      { en: 'Tahmid', ar: 'التحميد', fa: 'تحمید', fr: 'Tahmid' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'fatima-l1-3', category: 'Prophets', personId: 'fatima', level: 1, 
    question: { en: 'Who are the two sons of Lady Fatima (SA)?', ar: 'من هما ابنا السيدة فاطمة (ع)؟', fa: 'دو پسر حضرت فاطمه (س) چه کسانی هستند؟', fr: 'Qui sont les deux fils de Sainte Fatima (AS) ?' }, 
    options: [
      { en: 'Ali and Abbas', ar: 'علي والعباس', fa: 'علی و عباس', fr: 'Ali et Abbas' }, 
      { en: 'Hassan and Hussain (AS)', ar: 'الحسن والحسين (ع)', fa: 'حسن و حسین (ع)', fr: 'Hassan et Hussain (AS)' }, 
      { en: 'Qasim and Abdullah', ar: 'القاسم وعبد الله', fa: 'قاسم و عبدالله', fr: 'Qasim et Abdullah' }, 
      { en: 'Zain and Abid', ar: 'زين وعابد', fa: 'زین و عابد', fr: 'Zain et Abid' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'fatima-l1-4', category: 'Prophets', personId: 'fatima', level: 1, 
    question: { en: 'Lady Fatima (SA) is the leader of...', ar: 'السيدة فاطمة (ع) هي سيدة...', fa: 'حضرت فاطمه (س) سرورِ ... هستند؟', fr: 'Sainte Fatima (AS) est la maîtresse de...' }, 
    options: [
      { en: 'All people', ar: 'كل الناس', fa: 'همه مردم', fr: 'Tous les peuples' }, 
      { en: 'All women of Paradise', ar: 'نساء أهل الجنة', fa: 'زنان اهل بهشت', fr: 'Toutes les femmes du Paradis' }, 
      { en: 'All angels', ar: 'كل الملائكة', fa: 'همه فرشتگان', fr: 'Tous les anges' }, 
      { en: 'All queens', ar: 'كل الملكات', fa: 'همه ملکه‌ها', fr: 'Toutes les reines' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'fatima-l1-5', category: 'Prophets', personId: 'fatima', level: 1, 
    question: { en: 'How did Lady Fatima (SA) treat the poor and orphans?', ar: 'كيف كانت السيدة فاطمة (ع) تعامل الفقراء والأيتام؟', fa: 'رفتار حضرت فاطمه (س) با فقرا و یتیمان چگونه بود؟', fr: 'Comment Sainte Fatima (AS) traitait-elle les pauvres et les orphelins ?' }, 
    options: [
      { en: 'She built them houses', ar: 'بنت لهم بيوتاً', fa: 'برایشان خانه می‌ساخت', fr: 'Elle leur construisait des maisons' }, 
      { en: 'She taught them skills', ar: 'علمتهم مهارات', fa: 'به آن‌ها مهارت می‌آموخت', fr: 'Elle leur apprenait des métiers' }, 
      { en: 'She gave them her own food', ar: 'كانت تعطيهم طعامها الخاص', fa: 'غذای خود را به آن‌ها می‌بخشید', fr: 'Elle leur donnait sa propre nourriture' }, 
      { en: 'She gave them gold', ar: 'أعطتهم ذهباً', fa: 'به آن‌ها طلا می‌داد', fr: 'Elle leur donnait de l\'or' }
    ], 
    correctAnswerIndex: 2 
  },

  // --- IMAM ALI (AS) ---
  { 
    id: 'ali-l1-1', category: 'Prophets', personId: 'ali', level: 1, 
    question: { en: 'Where was Imam Ali (AS) born?', ar: 'أين ولد الإمام علي (ع)؟', fa: 'امام علی (ع) کجا به دنیا آمدند؟', fr: 'Où est né l\'Imam Ali (AS) ?' }, 
    options: [
      { en: 'Inside the Kaaba', ar: 'داخل الكعبة', fa: 'داخل کعبه', fr: 'À l\'intérieur de la Kaaba' }, 
      { en: 'In a Garden', ar: 'في حديقة', fa: 'در یک باغ', fr: 'Dans un jardin' }, 
      { en: 'In Medina', ar: 'في المدينة', fa: 'در مدینه', fr: 'À Médine' }, 
      { en: 'In Cairo', ar: 'في القاهرة', fa: 'در قاهره', fr: 'Au Caire' }
    ], 
    correctAnswerIndex: 0 
  },
  { 
    id: 'ali-l1-2', category: 'Prophets', personId: 'ali', level: 1, 
    question: { en: 'What is the name of Imam Ali\'s (AS) famous sword?', ar: 'ما هو اسم سيف الإمام علي (ع) الشهير؟', fa: 'نام شمشیر معروف امام علی (ع) چیست؟', fr: 'Quel est le nom de la célèbre épée de l\'Imam Ali (AS) ?' }, 
    options: [
      { en: 'Al-Battar', ar: 'البتار', fa: 'البتار', fr: 'Al-Battar' }, 
      { en: 'Zulfiqar', ar: 'ذو الفقار', fa: 'ذوالفقار', fr: 'Zulfiqar' }, 
      { en: 'Samsam', ar: 'صمصام', fa: 'صمصام', fr: 'Samsam' }, 
      { en: 'Kalis', ar: 'كليس', fa: 'کلیس', fr: 'Kalis' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'ali-l1-3', category: 'Prophets', personId: 'ali', level: 1, 
    question: { en: 'The Prophet (PBUH) said: "I am the city of knowledge and Ali is its..."', ar: 'قال النبي (ص): "أنا مدينة العلم وعلي..."', fa: 'پیامبر (ص) فرمودند: "من شهر علم هستم و علی ..."؟', fr: 'Le Prophète (PSLF) a dit : "Je suis la cité du savoir et Ali en est la..."' }, 
    options: [
      { en: 'Key', ar: 'مفتاحها', fa: 'کلیدِ آن', fr: 'Clé' }, 
      { en: 'Gate', ar: 'بابها', fa: 'درِ آن', fr: 'Porte' }, 
      { en: 'Wall', ar: 'سورها', fa: 'دیوارِ آن', fr: 'Muraille' }, 
      { en: 'King', ar: 'ملكها', fa: 'پادشاهِ آن', fr: 'Roi' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'ali-l1-4', category: 'Prophets', personId: 'ali', level: 1, 
    question: { en: 'Which brave act did Imam Ali (AS) do on the night of Hijrah?', ar: 'أي عمل شجاع قام به الإمام علي (ع) ليلة الهجرة؟', fa: 'امام علی (ع) در شب هجرت چه کار شجاعانه‌ای انجام داد؟', fr: 'Quel acte courageux l\'Imam Ali (AS) a-t-il accompli la nuit de l\'Hégire ?' }, 
    options: [
      { en: 'He fought alone', ar: 'قاتل بمفرده', fa: 'تنهایی جنگید', fr: 'Il a combattu seul' }, 
      { en: 'He climbed the mountain', ar: 'تسلق الجبل', fa: 'از کوه بالا رفت', fr: 'Il a grimpé la montagne' }, 
      { en: 'He slept in the Prophet\'s bed', ar: 'نام في فراش النبي', fa: 'در بستر پیامبر (ص) خوابید', fr: 'Il a dormi dans le lit du Prophète' }, 
      { en: 'He rode the fastest horse', ar: 'ركب أسرع حصان', fa: 'سوار سریع‌ترین اسب شد', fr: 'Il a monté le cheval le plus rapide' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'ali-l1-5', category: 'Prophets', personId: 'ali', level: 1, 
    question: { en: 'What was Imam Ali (AS) known for the most?', ar: 'بماذا كان الإمام علي (ع) يشتهر أكثر؟', fa: 'امام علی (ع) بیشتر به چه چیزی معروف بودند؟', fr: 'Pour quoi l\'Imam Ali (AS) était-il le plus connu ?' }, 
    options: [
      { en: 'Wealth', ar: 'الثراء', fa: 'ثروت', fr: 'La Richesse' }, 
      { en: 'Poetry', ar: 'الشعر', fa: 'شاعری', fr: 'La Poésie' }, 
      { en: 'Justice and Courage', ar: 'العدل والشجاعة', fa: 'عدالت و شجاعت', fr: 'La Justice et le Courage' }, 
      { en: 'Traveling', ar: 'السفر', fa: 'سفر', fr: 'Les Voyages' }
    ], 
    correctAnswerIndex: 2 
  },

  // --- PROPHET ISA (AS) ---
  { 
    id: 'isa-l1-1', category: 'Prophets', personId: 'isa', level: 1, 
    question: { en: 'Who is the mother of Prophet Isa (AS)?', ar: 'من هي والدة النبي عيسى (ع)؟', fa: 'مادر حضرت عیسی (ع) کیست؟', fr: 'Qui est la mère du Prophète Isa (AS) ?' }, 
    options: [
      { en: 'Lady Fatima', ar: 'السيدة فاطمة', fa: 'حضرت فاطمه', fr: 'Sainte Fatima' }, 
      { en: 'Lady Sarah', ar: 'السيدة سارة', fa: 'حضرت ساره', fr: 'Sainte Sarah' }, 
      { en: 'Lady Maryam (SA)', ar: 'السيدة مريم (ع)', fa: 'حضرت مریم (س)', fr: 'Sainte Maryam (AS)' }, 
      { en: 'Lady Asia', ar: 'السيدة آسيا', fa: 'حضرت آسیه', fr: 'Sainte Assia' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'isa-l1-2', category: 'Prophets', personId: 'isa', level: 1, 
    question: { en: 'What miracle did Prophet Isa (AS) do as a baby?', ar: 'ما المعجزة التي قام بها النبي عيسى (ع) وهو طفل؟', fa: 'حضرت عیسی (ع) در نوزادی چه معجزه‌ای کرد؟', fr: 'Quel miracle le Prophète Isa (AS) a-t-il accompli étant bébé ?' }, 
    options: [
      { en: 'He walked on water', ar: 'مشى على الماء', fa: 'روی آب راه رفت', fr: 'Il a marché sur l\'eau' }, 
      { en: 'He spoke in the cradle', ar: 'تكلم في المهد', fa: 'در گهواره سخن گفت', fr: 'Il a parlé au berceau' }, 
      { en: 'He flew', ar: 'طار', fa: 'پرواز کرد', fr: 'Il a volé' }, 
      { en: 'He built a house', ar: 'بنى بيتاً', fa: 'خانه ساخت', fr: 'Il a construit une maison' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'isa-l1-3', category: 'Prophets', personId: 'isa', level: 1, 
    question: { en: 'What could Prophet Isa (AS) do with clay birds?', ar: 'ماذا كان النبي عيسى (ع) يفعل بطيور الطين؟', fa: 'حضرت عیسی (ع) با پرندگان گلی چه می‌کرد؟', fr: 'Que pouvait faire le Prophète Isa (AS) avec des oiseaux en argile ?' }, 
    options: [
      { en: 'Make them sing', ar: 'يجعلها تغني', fa: 'آن‌ها را به آواز وامی‌داشت', fr: 'Les faire chanter' }, 
      { en: 'Turn them to stone', ar: 'يحولها لحجر', fa: 'آن‌ها را سنگ می‌کرد', fr: 'Les transformer en pierre' }, 
      { en: 'Bring them to life', ar: 'ينفخ فيها الروح لتطير', fa: 'به آن‌ها جان می‌بخشید تا پرواز کنند', fr: 'Leur donner la vie' }, 
      { en: 'Bake them', ar: 'يخبزها', fa: 'آن‌ها را می‌پخت', fr: 'Les cuire' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'isa-l1-4', category: 'Prophets', personId: 'isa', level: 1, 
    question: { en: 'What book was revealed to Prophet Isa (AS)?', ar: 'ما الكتاب الذي نزل على النبي عيسى (ع)؟', fa: 'چه کتابی بر حضرت عیسی (ع) نازل شد؟', fr: 'Quel livre a été révélé au Prophète Isa (AS) ?' }, 
    options: [
      { en: 'Torah', ar: 'التوراة', fa: 'تورات', fr: 'La Torah' }, 
      { en: 'Injeel (Gospel)', ar: 'الإنجيل', fa: 'انجیل', fr: 'L\'Évangile (Injeel)' }, 
      { en: 'Zabur', ar: 'الزبور', fa: 'زبور', fr: 'Le Zabur' }, 
      { en: 'Quran', ar: 'القرآن', fa: 'قرآن', fr: 'Le Coran' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'isa-l1-5', category: 'Prophets', personId: 'isa', level: 1, 
    question: { en: 'How did Prophet Isa (AS) heal people?', ar: 'كيف كان النبي عيسى (ع) يشفي الناس؟', fa: 'حضرت عیسی (ع) چگونه مردم را شفا می‌داد؟', fr: 'Comment le Prophète Isa (AS) guérissait-il les gens ?' }, 
    options: [
      { en: 'By Allah\'s permission', ar: 'بإذن الله', fa: 'به اذن خداوند', fr: 'Par la permission d\'Allah' }, 
      { en: 'With medicine', ar: 'بالدواء', fa: 'با دارو', fr: 'Avec des médicaments' }, 
      { en: 'With magic', ar: 'بالسحر', fa: 'با جادو', fr: 'Avec de la magie' }, 
      { en: 'With herbs', ar: 'بالأعشاب', fa: 'با گیاهان دارویی', fr: 'Avec des herbes' }
    ], 
    correctAnswerIndex: 0 
  },

  // --- PROPHET MOHAMMAD (PBUH) ---
  { 
    id: 'moham-l1-1', category: 'Prophets', personId: 'mohammad', level: 1, 
    question: { en: 'In which city was Prophet Mohammad (PBUH) born?', ar: 'في أي مدينة ولد النبي محمد (ص)؟', fa: 'حضرت محمد (ص) در کدام شهر به دنیا آمدند؟', fr: 'Dans quelle ville est né le Prophète Mohammad (PSLF) ?' }, 
    options: [
      { en: 'Medina', ar: 'المدينة', fa: 'مدینه', fr: 'Médine' }, 
      { en: 'Mecca', ar: 'مكة', fa: 'مکه', fr: 'La Mecque' }, 
      { en: 'Taif', ar: 'الطائف', fa: 'طائف', fr: 'Taïf' }, 
      { en: 'Jerusalem', ar: 'القدس', fa: 'قدس', fr: 'Jérusalem' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'moham-l1-2', category: 'Prophets', personId: 'mohammad', level: 1, 
    question: { en: 'What was the title of the Prophet (PBUH) because of his honesty?', ar: 'ما هو لقب النبي (ص) لصدقه وأمانته؟', fa: 'لقب پیامبر (ص) به خاطر راستگویی و امانت‌داری چه بود؟', fr: 'Quel était le titre du Prophète (PSLF) en raison de son honnêteté ?' }, 
    options: [
      { en: 'As-Sadiq', ar: 'الصادق', fa: 'صادق', fr: 'As-Sadiq' }, 
      { en: 'Al-Karim', ar: 'الكريم', fa: 'کریم', fr: 'Al-Karim' }, 
      { en: 'Al-Amin', ar: 'الأمين', fa: 'امین', fr: 'Al-Amin' }, 
      { en: 'Al-Mubarak', ar: 'المبارك', fa: 'مبارک', fr: 'Al-Mubarak' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'moham-l1-3', category: 'Prophets', personId: 'mohammad', level: 1, 
    question: { en: 'Who was the first woman to believe in him?', ar: 'من هي أول امرأة آمنت به؟', fa: 'اولین زنی که به ایشان ایمان آورد که بود؟', fr: 'Qui était la première femme à avoir cru en lui ?' }, 
    options: [
      { en: 'Lady Fatima', ar: 'السيدة فاطمة', fa: 'حضرت فاطمه', fr: 'Sainte Fatima' }, 
      { en: 'Lady Khadija (SA)', ar: 'السيدة خديجة (ع)', fa: 'حضرت خدیجه (س)', fr: 'Sainte Khadija (AS)' }, 
      { en: 'Lady Maryam', ar: 'السيدة مريم', fa: 'حضرت مریم', fr: 'Sainte Maryam' }, 
      { en: 'Lady Aisha', ar: 'السيدة عائشة', fa: 'عایشه', fr: 'Aïcha' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'moham-l1-4', category: 'Prophets', personId: 'mohammad', level: 1, 
    question: { en: 'What is the name of the cave where the Quran first came down?', ar: 'ما اسم الغار الذي نزل فيه القرآن لأول مرة؟', fa: 'نام غاری که اولین بار قرآن در آن نازل شد چیست؟', fr: 'Quel est le nom de la grotte où le Coran est descendu pour la première fois ?' }, 
    options: [
      { en: 'Cave Thawr', ar: 'غار ثور', fa: 'غار ثور', fr: 'La grotte de Thawr' }, 
      { en: 'Cave Hira', ar: 'غار حراء', fa: 'غار حرا', fr: 'La grotte de Hira' }, 
      { en: 'Cave Uhud', ar: 'غار أحد', fa: 'غار احد', fr: 'La grotte d\'Uhud' }, 
      { en: 'Cave Badr', ar: 'غار بدر', fa: 'غار بدر', fr: 'La grotte de Badr' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'moham-l1-5', category: 'Prophets', personId: 'mohammad', level: 1, 
    question: { en: 'Which animal helped hide the Prophet (PBUH) by making a web?', ar: 'أي حيوان ساعد في إخفاء النبي (ص) بنسج خيوطه؟', fa: 'کدام حیوان با بافتن تارهایش به پنهان شدن پیامبر (ص) کمک کرد؟', fr: 'Quel animal a aidé à cacher le Prophète (PSLF) en tissant une toile ?' }, 
    options: [
      { en: 'A Lizard', ar: 'سحلية', fa: 'مارمولک', fr: 'Un lézard' }, 
      { en: 'A Bird', ar: 'طائر', fa: 'پرنده', fr: 'Un oiseau' }, 
      { en: 'A Spider', ar: 'عنكبوت', fa: 'عنکبوت', fr: 'Une araignée' }, 
      { en: 'A Cat', ar: 'قطة', fa: 'گربه', fr: 'Un chat' }
    ], 
    correctAnswerIndex: 2 
  },

  // --- IMAM HUSSAIN (AS) ---
  { 
    id: 'huss-l1-1', category: 'Prophets', personId: 'hussain', level: 1, 
    question: { en: 'Who is the grandfather of Imam Hussain (AS)?', ar: 'من هو جد الإمام الحسين (ع)؟', fa: 'جد امام حسین (ع) کیست؟', fr: 'Qui est le grand-père de l\'Imam Hussain (AS) ?' }, 
    options: [
      { en: 'Prophet Mohammad (PBUH)', ar: 'النبي محمد (ص)', fa: 'حضرت محمد (ص)', fr: 'Le Prophète Mohammad (PSLF)' }, 
      { en: 'Imam Ali (AS)', ar: 'الإمام علي (ع)', fa: 'امام علی (ع)', fr: 'L\'Imam Ali (AS)' }, 
      { en: 'Abu Talib', ar: 'أبو طالب', fa: 'ابوطالب', fr: 'Abou Talib' }, 
      { en: 'Hamza', ar: 'حمزة', fa: 'حمزه', fr: 'Hamza' }
    ], 
    correctAnswerIndex: 0 
  },
  { 
    id: 'huss-l1-2', category: 'Prophets', personId: 'hussain', level: 1, 
    question: { en: 'What is the name of the place where Imam Hussain (AS) stood for truth?', ar: 'ما اسم المكان الذي وقف فيه الإمام الحسين (ع) للحق؟', fa: 'نام مکانی که امام حسین (ع) برای حق قیام کرد چیست؟', fr: 'Quel est le nom de l\'endroit où l\'Imam Hussain (AS) s\'est levé pour la vérité ?' }, 
    options: [
      { en: 'Kufa', ar: 'الكوفة', fa: 'کوفه', fr: 'Kufa' }, 
      { en: 'Karbala', ar: 'كربلاء', fa: 'کربلا', fr: 'Karbala' }, 
      { en: 'Basra', ar: 'البصرة', fa: 'بصره', fr: 'Bassora' }, 
      { en: 'Baghdad', ar: 'بغداد', fa: 'بغداد', fr: 'Bagdad' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'huss-l1-3', category: 'Prophets', personId: 'hussain', level: 1, 
    question: { en: 'How many children did Imam Hussain (AS) take to Karbala?', ar: 'كم طفلاً أخذ الإمام الحسين (ع) معه إلى كربلاء؟', fa: 'امام حسین (ع) چند فرزند با خود به کربلا برد؟', fr: 'Combien d\'enfants l\'Imam Hussain (AS) a-t-il emmenés à Karbala ?' }, 
    options: [
      { en: 'None', ar: 'لا أحد', fa: 'هیچ کدام', fr: 'Aucun' }, 
      { en: 'Only the boys', ar: 'الأولاد فقط', fa: 'فقط پسرها', fr: 'Seulement les garçons' }, 
      { en: 'All of his family', ar: 'كل عائلته', fa: 'همه خانواده‌اش', fr: 'Toute sa famille' }, 
      { en: 'Only the girls', ar: 'البنات فقط', fa: 'فقط دخترها', fr: 'Seulement les filles' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'huss-l1-4', category: 'Prophets', personId: 'hussain', level: 1, 
    question: { en: 'Which day do we remember Imam Hussain (AS) most?', ar: 'أي يوم نتذكر فيه الإمام الحسين (ع) أكثر؟', fa: 'در چه روزی بیشتر از همه به یاد امام حسین (ع) هستیم؟', fr: 'Quel jour nous souvenons-nous le plus de l\'Imam Hussain (AS) ?' }, 
    options: [
      { en: 'Eid al-Fitr', ar: 'عيد الفطر', fa: 'عید فطر', fr: 'Aïd el-Fitr' }, 
      { en: 'Ashura', ar: 'عاشوراء', fa: 'عاشورا', fr: 'Achoura' }, 
      { en: 'Ramadan', ar: 'رمضان', fa: 'رمضان', fr: 'Ramadan' }, 
      { en: 'Mawlid', ar: 'المولد', fa: 'میلاد', fr: 'Mawlid' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'huss-l1-5', category: 'Prophets', personId: 'hussain', level: 1, 
    question: { en: 'Who was the brave brother of Imam Hussain (AS) in Karbala?', ar: 'من هو أخو الإمام الحسين (ع) الشجاع في كربلاء؟', fa: 'برادر شجاع امام حسین (ع) در کربلا که بود؟', fr: 'Qui était le frère courageux de l\'Imam Hussain (AS) à Karbala ?' }, 
    options: [
      { en: 'Ali Akbar', ar: 'علي الأكبر', fa: 'علی‌اکبر', fr: 'Ali Akbar' }, 
      { en: 'Abbas (AS)', ar: 'العباس (ع)', fa: 'حضرت عباس (ع)', fr: 'Abbas (AS)' }, 
      { en: 'Qasim', ar: 'القاسم', fa: 'قاسم', fr: 'Qasim' }, 
      { en: 'Zainul Abidin', ar: 'زين العابدين', fa: 'زین‌العابدین', fr: 'Zainul Abidin' }
    ], 
    correctAnswerIndex: 1 
  },

  // --- IMAM MAHDI (AJ) ---
  { 
    id: 'mahd-l1-1', category: 'Prophets', personId: 'mahdi', level: 1, 
    question: { en: 'Who is the father of Imam Mahdi (AJ)?', ar: 'من هو والد الإمام المهدي (عج)؟', fa: 'پدر امام زمان (عج) کیست؟', fr: 'Qui est le père de l\'Imam Mahdi (AJ) ?' }, 
    options: [
      { en: 'Imam Hassan al-Askari (AS)', ar: 'الإمام الحسن العسكري (ع)', fa: 'امام حسن عسکری (ع)', fr: 'L\'Imam Hassan al-Askari (AS)' }, 
      { en: 'Imam Ali al-Hadi (AS)', ar: 'الإمام علي الهادي (ع)', fa: 'امام علی نقی (ع)', fr: 'L\'Imam Ali al-Hadi (AS)' }, 
      { en: 'Imam Jawad (AS)', ar: 'الإمام الجواد (ع)', fa: 'امام جواد (ع)', fr: 'L\'Imam Jawad (AS)' }, 
      { en: 'Imam Ridha (AS)', ar: 'الإمام الرضا (ع)', fa: 'امام رضا (ع)', fr: 'L\'Imam Ridha (AS)' }
    ], 
    correctAnswerIndex: 0 
  },
  { 
    id: 'mahd-l1-2', category: 'Prophets', personId: 'mahdi', level: 1, 
    question: { en: 'What will Imam Mahdi (AJ) fill the world with?', ar: 'بماذا سيملأ الإمام المهدي (عج) العالم؟', fa: 'امام زمان (عج) جهان را از چه چیزی پر خواهند کرد؟', fr: 'De quoi l\'Imam Mahdi (AJ) remplira-t-il le monde ?' }, 
    options: [
      { en: 'Gold', ar: 'الذهب', fa: 'طلا', fr: 'Or' }, 
      { en: 'Justice and Peace', ar: 'العدل والسلام', fa: 'عدالت و صلح', fr: 'Justice et Paix' }, 
      { en: 'Water', ar: 'الماء', fa: 'آب', fr: 'Eau' }, 
      { en: 'Gardens', ar: 'الحدائق', fa: 'باغ‌ها', fr: 'Jardins' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'mahd-l1-3', category: 'Prophets', personId: 'mahdi', level: 1, 
    question: { en: 'The Imam is like the sun behind...', ar: 'الإمام كالشمس خلف...', fa: 'امام مانند خورشیدی است در پشت ...؟', fr: 'L\'Imam est comme le soleil derrière...' }, 
    options: [
      { en: 'The Mountain', ar: 'الجبل', fa: 'کوه', fr: 'La montagne' }, 
      { en: 'The Night', ar: 'الليل', fa: 'شب', fr: 'La nuit' }, 
      { en: 'The Sea', ar: 'البحر', fa: 'دریا', fr: 'La mer' },
      { en: 'The Clouds', ar: 'السحب', fa: 'ابرها', fr: 'Les nuages' }
    ], 
    correctAnswerIndex: 3 
  },
  { 
    id: 'mahd-l1-4', category: 'Prophets', personId: 'mahdi', level: 1, 
    question: { en: 'In which city was Imam Mahdi (AJ) born?', ar: 'في أي مدينة ولد الإمام المهدي (عج)؟', fa: 'امام زمان (عج) در کدام شهر به دنیا آمدند؟', fr: 'Dans quelle ville est né l\'Imam Mahdi (AJ) ?' }, 
    options: [
      { en: 'Baghdad', ar: 'بغداد', fa: 'بغداد', fr: 'Bagdad' }, 
      { en: 'Samarra', ar: 'سامراء', fa: 'سامرا', fr: 'Samarra' }, 
      { en: 'Mecca', ar: 'مكة', fa: 'مکه', fr: 'La Mecque' }, 
      { en: 'Medina', ar: 'المدينة', fa: 'مدینه', fr: 'Médine' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'mahd-l1-5', category: 'Prophets', personId: 'mahdi', level: 1, 
    question: { en: 'What do we say when we hear the name of the Imam?', ar: 'ماذا نقول عندما نسمع اسم الإمام؟', fa: 'وقتی نام مبارک امام زمان را می‌شنویم چه می‌کنیم؟', fr: 'Que faisons-nous quand nous entendons le nom de l\'Imam ?' }, 
    options: [
      { en: 'Sit down', ar: 'نجلس', fa: 'می‌نشینیم', fr: 'S\'asseoir' }, 
      { en: 'Close eyes', ar: 'نغمض أعيننا', fa: 'چشم‌ها را می‌بندیم', fr: 'Fermer les yeux' }, 
      { en: 'Stand up and put hand on head', ar: 'نقف ونضع يدنا على رأسنا', fa: 'بلند می‌شویم و دست بر سر می‌گذاریم', fr: 'Se lever et mettre la main sur la tête' }, 
      { en: 'Clap hands', ar: 'نصفق', fa: 'دست می‌زنیم', fr: 'Applaudir' }
    ], 
    correctAnswerIndex: 2 
  },

  // --- LADY MARYAM (SA) ---
  { 
    id: 'mary-l1-1', category: 'Prophets', personId: 'maryam', level: 1, 
    question: { en: 'Who is the son of Lady Maryam (SA)?', ar: 'من هو ابن السيدة مريم (ع)؟', fa: 'پسر حضرت مریم (س) کیست؟', fr: 'Qui est le fils de Sainte Maryam (AS) ?' }, 
    options: [
      { en: 'Prophet Isa (AS)', ar: 'النبي عيسى (ع)', fa: 'حضرت عیسی (ع)', fr: 'Le Prophète Isa (AS)' }, 
      { en: 'Prophet Yahya (AS)', ar: 'النبي يحيى (ع)', fa: 'حضرت يحيى (ع)', fr: 'Le Prophète Yahya (AS)' }, 
      { en: 'Prophet Zakariya (AS)', ar: 'النبي زكريا (ع)', fa: 'حضرت زکریا (ع)', fr: 'Le Prophète Zakariya (AS)' }, 
      { en: 'Prophet Musa (AS)', ar: 'النبي موسى (ع)', fa: 'حضرت موسی (ع)', fr: 'Le Prophète Musa (AS)' }
    ], 
    correctAnswerIndex: 0 
  },
  { 
    id: 'mary-l1-2', category: 'Prophets', personId: 'maryam', level: 1, 
    question: { en: 'Lady Maryam (SA) was very famous for her...', ar: 'اشتهرت السيدة مريم (ع) بـ...', fa: 'حضرت مریم (س) به چه چیزی معروف بودند؟', fr: 'Sainte Maryam (AS) était très célèbre pour sa...' }, 
    options: [
      { en: 'Wealth', ar: 'الثراء', fa: 'ثروت', fr: 'Richesse' }, 
      { en: 'Piety and Prayer', ar: 'التقوى والصلاة', fa: 'پاکی و عبادت', fr: 'Piété et Prière' }, 
      { en: 'Strength', ar: 'القوة', fa: 'قدرت', fr: 'Force' }, 
      { en: 'Travels', ar: 'الأسفار', fa: 'سفرها', fr: 'Voyages' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'mary-l1-3', category: 'Prophets', personId: 'maryam', level: 1, 
    question: { en: 'Which tree gave her fruit when she was tired?', ar: 'أي شجرة أعطتها ثماراً عندما كانت متعبة؟', fa: 'کدام درخت وقتی ایشان خسته بودند به ایشان میوه داد؟', fr: 'Quel arbre lui a donné des fruits quand elle était fatiguée ?' }, 
    options: [
      { en: 'Olive Tree', ar: 'زيتون', fa: 'درخت زیتون', fr: 'Un olivier' }, 
      { en: 'Date Palm', ar: 'نخلة', fa: 'درخت خرما', fr: 'Un palmier-dattier' }, 
      { en: 'Apple Tree', ar: 'تفاح', fa: 'درخت سیب', fr: 'Un pommier' }, 
      { en: 'Fig Tree', ar: 'تين', fa: 'درخت انجیر', fr: 'Un figuier' }
    ], 
    correctAnswerIndex: 1 
  },
  { 
    id: 'mary-l1-4', category: 'Prophets', personId: 'maryam', level: 1, 
    question: { en: 'Who was the guardian of Lady Maryam (SA) in the temple?', ar: 'من كان كفيل السيدة مريم (ع) في المحراب؟', fa: 'سرپرست حضرت مریم (س) در عبادتگاه که بود؟', fr: 'Qui était le tuteur de Sainte Maryam (AS) dans le temple ?' }, 
    options: [
      { en: 'Prophet Yahya (AS)', ar: 'النبي يحيى (ع)', fa: 'حضرت يحيى (ع)', fr: 'Le Prophète Yahya (AS)' }, 
      { en: 'Prophet Imran', ar: 'عمران', fa: 'عمران', fr: 'Imran' }, 
      { en: 'Prophet Zakariya (AS)', ar: 'النبي زكريا (ع)', fa: 'حضرت زکریا (ع)', fr: 'Le Prophète Zakariya (AS)' }, 
      { en: 'Angel Jibraeel', ar: 'جبريل', fa: 'جبرئیل', fr: 'L\'Ange Jibraïl' }
    ], 
    correctAnswerIndex: 2 
  },
  { 
    id: 'mary-l1-5', category: 'Prophets', personId: 'maryam', level: 1, 
    question: { en: 'Lady Maryam (SA) is mentioned in the Quran as...', ar: 'ذُكرت السيدة مريم (ع) في القرآن بـ...', fa: 'در قرآن از حضرت مریم (س) به عنوان ... یاد شده است؟', fr: 'Sainte Maryam (AS) est mentionnée dans le Coran comme...' }, 
    options: [
      { en: 'The best of all women', ar: 'أفضل النساء', fa: 'برترینِ زنان', fr: 'La meilleure de toutes les femmes' }, 
      { en: 'A queen', ar: 'ملكة', fa: 'یک ملکه', fr: 'Une reine' }, 
      { en: 'A traveler', ar: 'مسافرة', fa: 'یک مسافر', fr: 'Une voyageuse' }, 
      { en: 'A doctor', ar: 'طبيبة', fa: 'یک پزشک', fr: 'Un médecin' }
    ], 
    correctAnswerIndex: 0 
  },

  // --- DYNAMICALLY GENERATED PLACEHOLDERS (Randomized) ---
  ...quizPersons.filter(p => !['reza', 'noah', 'ibrahim', 'musa', 'fatima', 'ali', 'isa', 'mohammad', 'hussain', 'mahdi', 'maryam', 'hassan', 'sajjad', 'baqir', 'sadiq', 'kadhim', 'jawad', 'hadi', 'askari'].includes(p.id)).flatMap(p => [
    { 
      id: `${p.id}-l1-1`, category: 'Prophets', personId: p.id, level: 1, 
      question: { en: `Who was ${p.name.en}?`, ar: `من هو ${p.name.ar}؟`, fa: `${p.name.fa} که بود؟`, fr: `Qui était ${p.name.fr}?` }, 
      options: [
        { en: 'A chosen servant of Allah', ar: 'عبد من عباد الله المختارين', fa: 'بنده برگزیده خدا', fr: "Un serviteur choisi d'Allah" }, 
        { en: 'A King', ar: 'ملك', fa: 'یک پادشاه', fr: 'Un roi' }, 
        { en: 'A Soldier', ar: 'جندي', fa: 'یک سرباز', fr: 'Un soldat' }, 
        { en: 'A Merchant', ar: 'تاجر', fa: 'یک بازرگان', fr: 'Un marchand' }
      ], 
      correctAnswerIndex: 0 
    },
    { 
      id: `${p.id}-l1-2`, category: 'Prophets', personId: p.id, level: 1, 
      question: { en: `What did ${p.name.en} teach us?`, ar: `ماذا علمنا ${p.name.ar}؟`, fa: `${p.name.fa} به ما چه آموخت؟`, fr: `Qu'est-ce que ${p.name.fr} nous a enseigné ?` }, 
      options: [
        { en: 'Hunting', ar: 'الصيد', fa: 'شکار', fr: 'Chasse' }, 
        { en: 'Kindness and Faith', ar: 'اللطف والإيمان', fa: 'مهربانی و ایمان', fr: 'Bonté et Foi' }, 
        { en: 'Building Pyramids', ar: 'بناء الأهرامات', fa: 'ساختن اهرام', fr: 'Construction de pyramides' }, 
        { en: 'Cooking', ar: 'الطبخ', fa: 'آشپزی', fr: 'Cuisine' }
      ], 
      correctAnswerIndex: 1 
    },
    { 
      id: `${p.id}-l1-3`, category: 'Prophets', personId: p.id, level: 1, 
      question: { en: `Is ${p.name.en} our role model?`, ar: `هل ${p.name.ar} قدوتنا؟`, fa: `آیا ${p.name.fa} الگوی ماست؟`, fr: `Est-ce que ${p.name.fr} est notre modèle ?` }, 
      options: [
        { en: 'No', ar: 'لا', fa: 'خیر', fr: 'Non' }, 
        { en: 'Yes, always', ar: 'نعم، دائماً', fa: 'بله، همیشه', fr: 'Oui, toujours' }, 
        { en: 'Only on Fridays', ar: 'في الجمعة فقط', fa: 'فقط جمعه‌ها', fr: 'Seulement le vendredi' }, 
        { en: 'Maybe', ar: 'ربما', fa: 'شاید', fr: 'Peut-être' }
      ], 
      correctAnswerIndex: 1 
    },
    { 
      id: `${p.id}-l1-4`, category: 'Prophets', personId: p.id, level: 1, 
      question: { en: `Who sent ${p.name.en}?`, ar: `من أرسل ${p.name.ar}؟`, fa: `چه کسی ${p.name.fa} را فرستاد؟`, fr: `Qui a envoyé ${p.name.fr} ?` }, 
      options: [
        { en: 'The People', ar: 'الناس', fa: 'مردم', fr: 'Les gens' }, 
        { en: 'The Angels', ar: 'الملائكة', fa: 'فرشتگان', fr: 'Les anges' }, 
        { en: 'Allah (SWT)', ar: 'الله سبحانه وتعالى', fa: 'خداوند متعال', fr: 'Allah (SWT)' }, 
        { en: 'The Jinn', ar: 'الجن', fa: 'جن‌ها', fr: 'Les djinns' }
      ], 
      correctAnswerIndex: 2 
    },
    { 
      id: `${p.id}-l1-5`, category: 'Prophets', personId: p.id, level: 1, 
      question: { en: `Is ${p.name.en} mentioned in the Quran?`, ar: `هل ذُكر ${p.name.ar} في القرآن؟`, fa: `آیا نام ${p.name.fa} در قرآن آمده است؟`, fr: `Est-ce que ${p.name.fr} est mentionné dans le Coran ?` }, 
      options: [
        { en: 'No', ar: 'لا', fa: 'خیر', fr: 'Non' }, 
        { en: 'Only in stories', ar: 'في القصص فقط', fa: 'فقط در داستان‌ها', fr: 'Seulement dans les histoires' }, 
        { en: 'Some of them', ar: 'بعضهم', fa: 'بعضی از آن‌ها', fr: 'Certains d\'entre eux' },
        { en: 'Yes', ar: 'نعم', fa: 'بله', fr: 'Oui' }
      ], 
      correctAnswerIndex: 3 
    },
  ]) as QuizQuestion[]
];

// Helper to filter quizzes properly with personId
export const getQuizzesByTopicLevelAndPerson = (topic: 'Quran' | 'Prophets', level: 1 | 2 | 3, personId?: string) => {
  return quizzes.filter(q => {
    if (topic === 'Quran') return q.category === 'Quran' && q.level === level;
    return q.category === 'Prophets' && q.level === level && q.personId === personId;
  });
};
