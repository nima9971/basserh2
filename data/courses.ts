
import { Course } from '../types';

export const courses: Course[] = [
  {
    id: 'quran-reading',
    /* Fix: Added missing French translation for course title */
    title: {
      en: 'Learn Reading Quran',
      ar: 'تعلم قراءة القرآن',
      fa: 'آموزش روخوانی قرآن',
      fr: 'Apprendre à lire le Coran'
    },
    /* Fix: Added missing French translation for instructor */
    instructor: {
      en: 'Sheikh Ali',
      ar: 'الشيخ علي',
      fa: 'شیخ علی',
      fr: 'Cheikh Ali'
    },
    /* Fix: Added missing French translation for description */
    description: {
      en: 'Master the basics of Arabic letters and beautiful recitation.',
      ar: 'أتقن أساسيات الحروف العربية والتلاوة الجميلة.',
      fa: 'تسلط بر مبانی حروف عربی و تلاوت زیبا.',
      fr: 'Maîtrisez les bases des lettres arabes et une belle récitation.'
    },
    /* Fix: Added missing French translation for longDescription */
    longDescription: {
      en: 'A step-by-step journey for kids to learn the Arabic alphabet, pronunciation (Makhraj), and the basic rules of Tajweed. Designed to make the Holy Quran easy and fun to read.',
      ar: 'رحلة خطوة بخطوة للأطفال لتعلم الأبجدية العربية، والمخارج، وقواعد التجويد الأساسية. مصممة لجعل القرآن الكريم سهلاً وممتعاً في القراءة.',
      fa: 'سفری گام‌به‌گام برای کودکان برای یادگیری الفبای عربی، مخارج حروف و قواعد پایه تجوید. طراحی شده برای اینکه خواندن قرآن کریم آسان و لذت‌بخش باشد.',
      fr: "Un voyage étape par étape pour que les enfants apprennent l'alphabet arabe, la prononciation (Makhraj) et les règles de base du Tajweed. Conçu pour rendre la lecture du Saint Coran facile et amusante."
    },
    thumbnail: '/Assets/courses/quran.avif',
    ageGroup: '4-10',
    /* Fix: Added missing French translations for syllabus lessons */
    syllabus: [
      { id: 'lr1', title: { en: 'The Magic Letters', ar: 'الحروف السحرية', fa: 'حروف جادویی', fr: 'Les Lettres Magiques' }, content: { en: '...', ar: '...', fa: '...', fr: '...' }, duration: '10m' },
      { id: 'lr2', title: { en: 'Dancing with Harakat', ar: 'الرقص مع الحركات', fa: 'رقص با حرکات', fr: 'Danser avec les Harakat' }, content: { en: '...', ar: '...', fa: '...', fr: '...' }, duration: '15m' },
      { id: 'lr3', title: { en: 'Your First Word', ar: 'كلمتك الأولى', fa: 'اولین کلمه تو', fr: 'Votre Premier Mot' }, content: { en: '...', ar: '...', fa: '...', fr: '...' }, duration: '12m' }
    ]
  },
  {
    id: 'science-and-faith',
    /* Fix: Added missing French translation for course title */
    title: {
      en: 'Cosmos & Creator',
      ar: 'الكون والخالق',
      fa: 'کیهان و آفریدگار',
      fr: 'Cosmos & Créateur'
    },
    /* Fix: Added missing French translation for instructor */
    instructor: {
      en: 'Dr. Hussain',
      ar: 'د. حسين',
      fa: 'دکتر حسین',
      fr: 'Dr. Hussain'
    },
    /* Fix: Added missing French translation for description */
    description: {
      en: 'Explore the connection between modern science and Islamic philosophy.',
      ar: 'استكشف العلاقة بين العلم الحديث والفلسفة الإسلامية.',
      fa: 'بررسی رابطه بین علم مدرن و فلسفه اسلامی.',
      fr: 'Explorez le lien entre la science moderne et la philosophie islamique.'
    },
    /* Fix: Added missing French translation for longDescription */
    longDescription: {
      en: 'For our teen explorers (13-17), this advanced track looks at how the Quran encourages us to look at the stars, the atoms, and the wonders of biology. Discover why some of the greatest scientists in history were inspired by their faith.',
      ar: 'لمستكشفينا المراهقين (١٣-١٧)، يتناول هذا المسار المتقدم كيف يشجعنا القرآن على النظر إلى النجوم والذرات وعجائب البيولوجيا. اكتشف لماذا استلهم أعظم العلماء في التاريخ إيمانهم.',
      fa: 'برای کاوشگران نوجوان ما (۱۳-۱۷)، این مسیر پیشرفته به چگونگی تشویق قرآن به نگریستن به ستارگان، اتم‌ها و شگفتی‌های زیست‌شناسی می‌پردازد. کشف کنید که چرا برخی از بزرگترین دانشمندان تاریخ از ایمان خود الهام گرفته‌اند.',
      fr: "Pour nos explorateurs adolescents (13-17 ans), ce parcours avancé examine comment le Coran nous encourage à regarder les étoiles, les atomes et les merveilles de la biologie."
    },
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    ageGroup: '13-17',
    /* Fix: Added missing French translations for syllabus lessons */
    syllabus: [
      { id: 'sf1', title: { en: 'The Big Bang in the Verse', ar: 'الانفجار العظيم في الآيات', fa: 'بیگ‌بنگ در آیات', fr: 'Le Big Bang dans le Verset' }, content: { en: '...', ar: '...', fa: '...', fr: '...' }, duration: '25m' },
      { id: 'sf2', title: { en: 'Golden Age of Islamic Science', ar: 'العصر الذهبي للعلوم الإسلامية', fa: 'عصر طلایی علوم اسلامی', fr: "L'Âge d'Or de la Science Islamique" }, content: { en: '...', ar: '...', fa: '...', fr: '...' }, duration: '30m' },
      { id: 'sf3', title: { en: 'AI & Ethics', ar: 'الذكاء الاصطناعي والأخلاق', fa: 'هوش مصنوعی و اخلاق', fr: 'IA & Éthique' }, content: { en: '...', ar: '...', fa: '...', fr: '...' }, duration: '20m' }
    ]
  },
  {
    id: 'nahj-kids',
    /* Fix: Added missing French translation for course title */
    title: {
      en: 'Wisdom of the Gate',
      ar: 'حكم باب العلم',
      fa: 'حکمت‌های باب علم',
      fr: 'Sagesse de la Porte'
    },
    /* Fix: Added missing French translation for instructor */
    instructor: {
      en: 'Brother Abbas',
      ar: 'الأخ عباس',
      fa: 'برادر عباس',
      fr: 'Frère Abbas'
    },
    /* Fix: Added missing French translation for description */
    description: {
      en: 'Pearls of wisdom from Imam Ali (AS) adapted for deep thinkers.',
      ar: 'لآلئ الحكمة من الإمام علي (ع) مكيفة للمفكرين.',
      fa: 'مرواریدهای حکمت از امام علی (ع) مناسب برای متفکران.',
      fr: "Perles de sagesse de l'Imam Ali (AS) adaptées pour les penseurs profonds."
    },
    /* Fix: Added missing French translation for longDescription */
    longDescription: {
      en: 'Imam Ali (AS) was the gateway to the City of Knowledge. In this course, we learn his short sayings about leadership, friendship, honesty, and kindness, designed to build strong characters.',
      ar: 'كان الإمام علي (ع) باب مدينة العلم. في هذه الدورة، نتعلم أقواله القصيرة عن القيادة والصداقة والصدق، المصممة لبناء شخصيات قوية.',
      fa: 'امام علی (ع) باب شهر علم بود. در این دوره، ما سخنان کوتاه ایشان را درباره رهبری، دوستی و صداقت می‌آموزیم که برای ساختن شخصیت‌های قوی طراحی شده است.',
      fr: "L'Imam Ali (AS) était la porte de la Cité du Savoir. Dans ce cours, nous apprenons ses paroles courtes sur le leadership, l'amitié, l'honnêteté et la gentillesse."
    },
    thumbnail: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=400',
    ageGroup: '8-17',
    /* Fix: Added missing French translations for syllabus lessons */
    syllabus: [
      { id: 'nb1', title: { en: 'Leadership in Action', ar: 'القيادة في العمل', fa: 'رهبری در عمل', fr: 'Le Leadership en Action' }, content: { en: '...', ar: '...', fa: '...', fr: '...' }, duration: '15m' },
      { id: 'nb2', title: { en: 'The Value of a Friend', ar: 'قيمة الصديق', fa: 'ارزش یک دوست', fr: "La Valeur d'un Ami" }, content: { en: '...', ar: '...', fa: '...', fr: '...' }, duration: '15m' }
    ]
  }
];

export const getAllCourses = () => courses;
