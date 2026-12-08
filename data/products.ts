
import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'p1',
    /* Fix: Added missing French translation for name */
    name: {
      en: 'Magical Prayer Mat',
      ar: 'سجادة الصلاة السحرية',
      fa: 'سجاده جادویی',
      fr: 'Tapis de Prière Magique'
    },
    /* Fix: Added missing French translation for description */
    description: {
      en: 'Soft and glow-in-the-dark mat for kids.',
      ar: 'سجادة ناعمة ومضيئة في الظلام للأطفال.',
      fa: 'سجاده نرم و شب تاب برای کودکان.',
      fr: 'Tapis doux et phosphorescent pour les enfants.'
    },
    /* Fix: Added missing French translation for longDescription */
    longDescription: {
      en: 'Our Magical Prayer Mat is designed to make prayer time a joyful and exciting part of every child\'s day. It features super-soft plush fabric and glow-in-the-dark stars that light up when the room is dark, guiding children to their prayer spot.',
      ar: 'تم تصميم سجادة الصلاة السحرية الخاصة بنا لتجعل وقت الصلاة جزءًا مبهجًا ومثيرًا من يوم كل طفل. تتميز بنسيج قطني فائق النعومة ونجوم تضيء في الظلام.',
      fa: 'سجاده جادویی ما طوری طراحی شده است که زمان نماز را به بخشی شاد و هیجان‌انگیز از روز هر کودک تبدیل کند. این محصول دارای پارچه مخملی بسیار نرم و ستاره‌های شب‌تاب است.',
      fr: 'Notre tapis de prière magique est conçu pour faire de l\'heure de la prière un moment joyeux et excitant pour chaque enfant.'
    },
    price: 150,
    category: 'gear',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviewsCount: 124,
    stock: 25,
    /* Fix: Added missing French translations for features */
    features: [
      { en: 'Glow-in-the-dark elements', ar: 'عناصر تضيء في الظلام', fa: 'عناصر شب‌تاب', fr: 'Éléments phosphorescents' },
      { en: 'Extra soft padding', ar: 'حشوة ناعمة إضافية', fa: 'لایه نرم اضافی', fr: 'Rembourrage extra doux' },
      { en: 'Washable fabric', ar: 'نسيج قابل للغسل', fa: 'پارچه قابل شستشو', fr: 'Tissu lavable' }
    ]
  },
  {
    id: 'p2',
    /* Fix: Added missing French translation for name */
    name: {
      en: 'Storybook: Owl & Moon',
      ar: 'قصة: البومة والقمر',
      fa: 'کتاب داستان: جغد و ماه',
      fr: 'Livre de contes : Hibou & Lune'
    },
    /* Fix: Added missing French translation for description */
    description: {
      en: 'A tale of kindness under the moonlight.',
      ar: 'حكاية عن اللطف تحت ضوء القمر.',
      fa: 'داستانی درباره مهربانی در زیر نور ماه.',
      fr: 'Un conte de bonté sous le clair de lune.'
    },
    /* Fix: Added missing French translation for longDescription */
    longDescription: {
      en: 'Join Little Owl as he learns the beauty of sharing and the importance of helping others under the watchful eye of the wise Moon. A beautifully illustrated story that teaches Islamic values of compassion and community.',
      ar: 'انضم إلى البومة الصغيرة وهي تتعلم جمال المشاركة وأهمية مساعدة الآخرين تحت عين القمر الحكيمة. قصة مصورة بشكل جميل تعلم القيم الإسلامية.',
      fa: 'با جغد کوچک همراه شوید تا زیبایی اشتراک‌گذاری و اهمیت کمک به دیگران را بیاموزد. یک داستان زیبا تصویرگری شده که ارزش‌های اسلامی را آموزش می‌دهد.',
      fr: "Rejoignez Petit Hibou alors qu'il apprend la beauté du partage et l'importance d'aider les autres."
    },
    price: 80,
    category: 'books',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600',
    rating: 5.0,
    reviewsCount: 45,
    stock: 12,
    /* Fix: Added missing French translations for features */
    features: [
      { en: 'High-quality illustrations', ar: 'رسومات عالية الجودة', fa: 'تصویرگری‌های با کیفیت', fr: 'Illustrations de haute qualité' },
      { en: 'Moral Islamic lessons', ar: 'دروس أخلاقية إسلامية', fa: 'درس‌های اخلاقی اسلامی', fr: 'Leçons morales islamiques' },
      { en: 'Perfect for bedtime', ar: 'مثالي لوقت النوم', fa: 'مناسب برای زمان خواب', fr: 'Parfait pour le coucher' }
    ]
  },
  {
    id: 'p3',
    /* Fix: Added missing French translation for name */
    name: {
      en: 'Hero Cape',
      ar: 'وشاح البطل',
      fa: 'شنل قهرمان',
      fr: 'Cape de Héros'
    },
    /* Fix: Added missing French translation for description */
    description: {
      en: 'Wear it when you do a good deed!',
      ar: 'ارتديه عندما تفعل عملاً صالحاً!',
      fa: 'وقتی کار خوبی انجام می دهید آن را بپوشید!',
      fr: 'Portez-la quand vous faites une bonne action !'
    },
    /* Fix: Added missing French translation for longDescription */
    longDescription: {
      en: 'Every child is a hero in the eyes of Allah when they help a friend or follow the Sunnah! This vibrant emerald cape is the perfect reward for reaching milestones in their learning journey.',
      ar: 'كل طفل هو بطل في عين الله عندما يساعد صديقاً! هذا الوشاح الزمردي النابض بالحياة هو المكافأة المثالية لإنجازاتهم.',
      fa: 'هر کودکی وقتی به دوستی کمک می‌کند، از نظر خدا یک قهرمان است! این شنل زمردی پاداش عالی برای دستاوردهای آن‌هاست.',
      fr: 'Chaque enfant est un héros aux yeux d\'Allah lorsqu\'il aide un ami ou suit la Sunnah !'
    },
    price: 200,
    category: 'apparel',
    image: 'https://images.unsplash.com/photo-1531323380765-a111714f8dc8?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    reviewsCount: 89,
    stock: 5,
    /* Fix: Added missing French translations for features */
    features: [
      { en: 'Shiny satin fabric', ar: 'قماش ساتان لامع', fa: 'پارچه ساتن براق', fr: 'Tissu en satin brillant' },
      { en: 'Easy velcro snap', ar: 'إغلاق فيلكرو سهل', fa: 'بستن چسبی آسان', fr: 'Fermeture velcro facile' },
      { en: 'Emerald Green color', ar: 'لون أخضر زمردي', fa: 'رنگ سبز زمردی', fr: 'Couleur vert émeraude' }
    ]
  }
];
