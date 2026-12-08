
import { Story } from '../types';

export const stories: Story[] = [
  {
    id: 'story-kisa',
    /* Fix: Added missing French translations for story titles and preview */
    title: {
      en: 'The Event of the Cloak',
      ar: 'حديث الكساء',
      fa: 'حدیث کساء',
      fr: "L'Événement du Manteau"
    },
    preview: {
      en: 'A beautiful day when the Prophet (PBUH) gathered his family under a special cloak.',
      ar: 'يوم جميل جمع فيه النبي (ص) عائلته تحت كساء خاص.',
      fa: 'روزی زیبا که پیامبر (ص) خانواده خود را زیر یک عبای خاص جمع کرد.',
      fr: "Un beau jour où le Prophète (PSLF) a rassemblé sa famille sous un manteau spécial."
    },
    /* Fix: Added missing French translations for content and author */
    content: {
      en: 'One day, Prophet Muhammad (PBUH) was at home. He took a large Yemeni cloak and called Imam Ali, Lady Fatima, Imam Hassan, and Imam Hussain (AS). They all gathered under the cloak. Then, Jibraeel came down and revealed the verse of purification...',
      ar: 'في أحد الأيام، كان النبي محمد (ص) في منزله. أخذ كساءً يمانياً ودعا الإمام علي والسيدة فاطمة والإمام الحسن والإمام الحسين (ع). تجمعوا جميعاً تحت الكساء. ثم نزل جبريل بآية التطهير...',
      fa: 'روزی پیامبر اکرم (ص) در خانه بودند. ایشان عبای یمانی بزرگی را گرفتند و امام علی، حضرت فاطمه، امام حسن و امام حسین (ع) را فراخواندند. همه زیر عبا جمع شدند. سپس جبرئیل نازل شد و آیه تطهیر را آورد...',
      fr: "Un jour, le Prophète Muhammad (PSLF) était chez lui. Il a pris un grand manteau yéménite et a appelé l'Imam Ali, Sainte Fatima, l'Imam Hassan et l'Imam Hussain (AS). Ils se sont tous rassemblés sous le manteau."
    },
    image: '/Assets/stories/ahal kisa.avif',
    author: {
      en: 'Auntie Fatima',
      ar: 'الخالة فاطمة',
      fa: 'خاله فاطمه',
      fr: 'Tante Fatima'
    }
  },
  {
    id: 'story-ghadir',
    /* Fix: Added missing French translations for story titles and preview */
    title: {
      en: 'The Master of Ghadir',
      ar: 'سيد الغدير',
      fa: 'مولای غدیر',
      fr: 'Le Maître de Ghadir'
    },
    preview: {
      en: 'How the Prophet (PBUH) chose a leader for the Muslims at Ghadir Khumm.',
      ar: 'كيف اختار النبي (ص) قائداً للمسلمين في غدير خم.',
      fa: 'چگونه پیامبر (ص) در غدیر خم رهبری برای مسلمانان برگزید.',
      fr: 'Comment le Prophète (PSLF) a choisi un chef pour les musulmans à Ghadir Khumm.'
    },
    /* Fix: Added missing French translations for content and author */
    content: {
      en: 'Under the hot sun, the Prophet stopped the large caravan. He made a pulpit of saddles and took Imam Ali’s hand, raising it high. "Whoever I am his master, Ali is his master," he proclaimed to everyone...',
      ar: 'تحت الشمس الحارقة، أوقف النبي القافلة الكبيرة. صنع منبراً من أقتاب الإبل وأخذ بيد الإمام علي ورفعها عالياً. قال للجميع: "من كنت مولاه فهذا علي مولاه"...',
      fa: 'زیر آفتاب داغ، پیامبر کاروان بزرگ را متوقف کرد. ایشان منبری از جهاز شتران ساختند و دست امام علی را گرفتند و بالا بردند. به همه فرمودند: "هر که من مولای او هستم، علی مولای اوست"...',
      fr: 'Sous le soleil brûlant, le Prophète a arrêté la grande caravane. Il a pris la main de l\'Imam Ali et l\'a levée haut. "Celui dont je suis le maître, Ali est son maître," proclama-t-il à tous.'
    },
    image: '/Assets/stories/eid ghadir.jpg',
    author: {
      en: 'Uncle Hassan',
      ar: 'العم حسن',
      fa: 'عمو حسن',
      fr: 'Oncle Hassan'
    }
  }
];
