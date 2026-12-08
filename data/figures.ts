
import { HistoricalFigure } from '../types';

export const historicalFigures: HistoricalFigure[] = [
  // --- 5 ULU'L AZM PROPHETS ---
  {
    id: 'mohammad',
    name: { en: 'Prophet Mohammad (PBUH)', ar: 'النبي محمد (ص)', fa: 'حضرت محمد (ص)', fr: 'Prophète Mohammad (PSLF)' },
    titles: { en: 'Al-Amin, Khatam al-Anbiya', ar: 'الأمين، خاتم الأنبياء', fa: 'امین، خاتم‌الانبیاء', fr: 'Al-Amin, Khatam al-Anbiya' },
    category: 'Prophet',
    image: '/Assets/prophet.png',
    birth: { en: '17th Rabi al-Awwal', ar: '١٧ ربيع الأول', fa: '۱۷ ربیع‌الاول', fr: '17 Rabi al-Awwal' },
    death: { en: '28th Safar', ar: '٢٨ صفر', fa: '۲۸ صفر', fr: '28 Safar' },
    father: { en: 'Abdullah ibn Abdul-Muttalib', ar: 'عبد الله بن عبد المطلب', fa: 'عبدالله بن عبدالمطلب', fr: 'Abdullah ibn Abdul-Muttalib' },
    mother: { en: 'Aminah bint Wahb', ar: 'آمنة بنت وهب', fa: 'آمنه بنت وهب', fr: 'Aminah bint Wahb' },
    birthPlace: { en: 'Mecca', ar: 'مكة المكرمة', fa: 'مکه', fr: 'La Mecque' },
    shrinePlace: { en: 'Al-Masjid an-Nabawi, Medina', ar: 'المسجد النبوي، المدينة المنورة', fa: 'مسجدالنبی، مدینه', fr: 'Médine' },
    knownFor: { en: 'Bringing the Holy Quran and Mercy to all worlds', ar: 'جاء بالقرآن الكريم ورحمة للعالمين', fa: 'آوردن قرآن کریم و رحمت برای جهانیان', fr: 'Apporter le Saint Coran et la miséricorde au monde' },
    summary: { en: 'The final messenger of Allah, known for his perfect character and bringing the message of Islam to humanity.', ar: 'خاتم الأنبياء والمرسلين، صاحب الخلق العظيم الذي أرسله الله رحمة للعالمين.', fa: 'آخرین پیامبر خدا، صاحب اخلاق نیکو که خداوند او را به عنوان رحمتی برای جهانیان فرستاد.', fr: "Le dernier messager d'Allah, connu pour son caractère parfait et pour avoir apporté le message de l'Islam à l'humanité." }
  },
  {
    id: 'noah',
    name: { en: 'Prophet Nuh (AS)', ar: 'النبي نوح (ع)', fa: 'حضرت نوح (ع)', fr: 'Prophète Nuh (AS)' },
    titles: { en: 'Najiyullah', ar: 'نجي الله', fa: 'نجی‌الله', fr: 'Najiyullah' },
    category: 'Prophet',
    image: '/Assets/prophet.png', // Sea/Waves
    birth: { en: 'Ancient Times', ar: 'العصور القديمة', fa: 'دوران کهن', fr: 'Temps anciens' },
    death: { en: 'After the Flood', ar: 'بعد الطوفان', fa: 'پس از طوفان', fr: 'Après le déluge' },
    father: { en: 'Lamech', ar: 'لامك', fa: 'لمک', fr: 'Lamech' },
    mother: { en: 'Unknown', ar: 'غير معروف', fa: 'نامشخص', fr: 'Inconnu' },
    birthPlace: { en: 'Mesopotamia', ar: 'بلاد الرافدين', fa: 'بین‌النهرین', fr: 'Mésopotamie' },
    shrinePlace: { en: 'Najaf, Iraq (near Imam Ali)', ar: 'النجف، العراق (قرب الإمام علي)', fa: 'نجف، عراق (نزدیک امام علی)', fr: 'Najaf, Irak' },
    knownFor: { en: 'Building the Ark and surviving the Flood', ar: 'بناء السفينة والنجاة من الطوفان', fa: 'ساختن کشتی و نجات از طوفان', fr: "Construire l'Arche et survivre au déluge" },
    summary: { en: 'One of the five great Ulu\'l Azm prophets who built a massive ark to save the believers and animals from a global flood.', ar: 'أحد أولي العزم من الرسل، بنى السفينة لإنقاذ المؤمنين من الطوفان العظيم.', fa: 'یکی از پنج پیامبر اولوالعزم که کشتی بزرگی ساخت تا مؤمنان و حیوانات را از طوفان بزرگ نجات دهد.', fr: "L'un des cinq grands prophètes Ulu'l Azm qui a construit une arche massive pour sauver les croyants." }
  },
  {
    id: 'ibrahim',
    name: { en: 'Prophet Ibrahim (AS)', ar: 'النبي إبراهيم (ع)', fa: 'حضرت ابراهیم (ع)', fr: 'Prophète Ibrahim (AS)' },
    titles: { en: 'Khalilullah', ar: 'خليل الله', fa: 'خلیل‌الله', fr: 'Khalilullah' },
    category: 'Prophet',
    image: '/Assets/prophet.png', // Kaaba
    birth: { en: 'Ancient Babylon', ar: 'بابل القديمة', fa: 'بابل باستان', fr: 'Babylone antique' },
    death: { en: 'Ancient Palestine', ar: 'فلسطين القديمة', fa: 'فلسطین باستان', fr: 'Palestine antique' },
    father: { en: 'Tarukh', ar: 'تارخ', fa: 'تارخ', fr: 'Tarukh' },
    mother: { en: 'Nuna / Vila', ar: 'نونا', fa: 'نونا', fr: 'Nuna' },
    birthPlace: { en: 'Ur, Iraq', ar: 'أور، العراق', fa: 'اور، عراق', fr: 'Ur, Irak' },
    shrinePlace: { en: 'Hebron (Al-Khalil), Palestine', ar: 'الخليل، فلسطين', fa: 'خلیل (الخلیل)، فلسطین', fr: 'Hébron, Palestine' },
    knownFor: { en: 'Rebuilding the Kaaba and destroying idols', ar: 'إعادة بناء الكعبة وتحطيم الأصنام', fa: 'بازسازی کعبه و شکستن بت‌ها', fr: 'Reconstruire la Kaaba et détruire les idoles' },
    summary: { en: 'The Father of Prophets who survived the fire of Namrud and established the foundation of Monotheism.', ar: 'خليل الرحمن وأبو الأنبياء، الذي نجا من نار نمرود وأقام قواعد البيت الحرام.', fa: 'خلیل‌الرحمن و پدر پیامبران که از آتش نمرود جان سالم به در برد و پایه‌های توحید را بنا نهاد.', fr: "Le Père des Prophètes qui a survécu au feu de Nemrod et a établi les fondements du monothéisme." }
  },
  {
    id: 'musa',
    name: { en: 'Prophet Musa (AS)', ar: 'النبي موسى (ع)', fa: 'حضرت موسی (ع)', fr: 'Prophète Musa (AS)' },
    titles: { en: 'Kalimullah', ar: 'كليم الله', fa: 'کلیم‌الله', fr: 'Kalimullah' },
    category: 'Prophet',
    image: '/Assets/prophet.png', // Desert/Sinai
    birth: { en: 'Egypt', ar: 'مصر', fa: 'مصر', fr: 'Égypte' },
    death: { en: 'Desert of Tih', ar: 'تيه سيناء', fa: 'بیابان تیه', fr: 'Désert de Tih' },
    father: { en: 'Imran', ar: 'عمران', fa: 'عمران', fr: 'Imran' },
    mother: { en: 'Yukabid', ar: 'يوكابد', fa: 'یوکابد', fr: 'Yukabid' },
    birthPlace: { en: 'Egypt', ar: 'مصر', fa: 'مصر', fr: 'Égypte' },
    shrinePlace: { en: 'Jericho / Mt Nebo', ar: 'أريحا / جبل نيبو', fa: 'اریحا / کوه نِبو', fr: 'Mont Nébo' },
    knownFor: { en: 'Splitting the Sea and talking to Allah', ar: 'شق البحر وتكليم الله سبحانه', fa: 'شکافتن دریا و سخن گفتن با خداوند', fr: 'Fendre la mer et parler à Allah' },
    summary: { en: 'The prophet sent to free Bani Israel from Pharaoh, given the miracle of the shining staff.', ar: 'النبي الذي أرسله الله لتحرير بني إسرائيل من فرعون، صاحب العصا والمعجزات.', fa: 'پیامبری که برای آزادی بنی‌اسرائیل از فرعون فرستاده شد و معجزه عصای درخشان به او داده شد.', fr: "Le prophète envoyé pour libérer les Bani Israël de Pharaon, doté du miracle du bâton flamboyant." }
  },
  {
    id: 'isa',
    name: { en: 'Prophet Isa (AS)', ar: 'النبي عيسى (ع)', fa: 'حضرت عیسی (ع)', fr: 'Prophète Isa (AS)' },
    titles: { en: 'Ruhullah', ar: 'روح الله', fa: 'روح‌الله', fr: 'Ruhullah' },
    category: 'Prophet',
    image: '/Assets/prophet.png', // Jerusalem/Dome
    birth: { en: '25th December (approx)', ar: '٢٥ ديسمبر تقريباً', fa: '۲۵ دسامبر (تقریبی)', fr: '25 Décembre (approx)' },
    death: { en: 'Raised to Heaven', ar: 'رُفع إلى السماء', fa: 'عروج به آسمان', fr: 'Élevé au Ciel' },
    father: { en: 'Miraculous Birth', ar: 'ولادة معجزة', fa: 'تولد معجزه‌آسا', fr: 'Naissance miraculeuse' },
    mother: { en: 'Lady Maryam (SA)', ar: 'السيدة مريم (ع)', fa: 'حضرت مریم (س)', fr: 'Sainte Maryam (AS)' },
    birthPlace: { en: 'Bethlehem', ar: 'بيت لحم', fa: 'بیت‌لحم', fr: 'Bethléem' },
    shrinePlace: { en: 'Will return with Imam Mahdi', ar: 'سيعود مع الإمام المهدي', fa: 'همراه با امام زمان باز می‌گردد', fr: 'Reviendra avec l\'Imam Mahdi' },
    knownFor: { en: 'Healing the blind and raising the dead by Allah\'s will', ar: 'إبراء الأكمه وإحياء الموتى بإذن الله', fa: 'شفای نابینایان و زنده کردن مردگان به اذن خدا', fr: "Guérir les aveugles et ressusciter les morts par la volonté d'Allah" },
    summary: { en: 'The prophet born to a virgin mother, who performed many miracles and will return to establish peace.', ar: 'النبي الذي ولد من مريم العذراء، صاحب المعجزات الذي سيعود لنشر السلام.', fa: 'پیامبری که از مادری باکره متولد شد، معجزات بسیاری انجام داد و برای برقراری صلح باز خواهد گشت.', fr: "Le prophète né d'une mère vierge, qui a accompli de nombreux miracles et reviendra établir la paix." }
  },

  // --- 2 GREAT LADIES ---
  {
    id: 'maryam',
    name: { en: 'Lady Maryam (SA)', ar: 'السيدة مريم (ع)', fa: 'حضرت مریم (س)', fr: 'Sainte Maryam (AS)' },
    titles: { en: 'Al-Adhra (The Virgin)', ar: 'العذراء، المصطفاة', fa: 'عذرا، برگزیده', fr: 'Al-Adhra (La Vierge)' },
    category: 'Lady',
    image: '/Assets/lady fatima.jfif', // Jerusalem
    birth: { en: 'Ancient Jerusalem', ar: 'القدس القديمة', fa: 'قدس باستان', fr: 'Jérusalem antique' },
    death: { en: 'Jerusalem', ar: 'القدس', fa: 'قدس', fr: 'Jérusalem' },
    father: { en: 'Imran', ar: 'عمران', fa: 'عمران', fr: 'Imran' },
    mother: { en: 'Hannah', ar: 'حنة', fa: 'حنه', fr: 'Hannah' },
    birthPlace: { en: 'Jerusalem', ar: 'القدس الشريف', fa: 'قدس', fr: 'Jérusalem' },
    shrinePlace: { en: 'Mount of Olives, Jerusalem', ar: 'جبل الزيتون، القدس', fa: 'کوه زیتون، قدس', fr: 'Mont des Oliviers, Jérusalem' },
    knownFor: { en: 'Purity and the Miraculous birth of Isa (AS)', ar: 'الطهارة والولادة الإعجازية لعيسى (ع)', fa: 'پاکی و تولد معجزه‌آسای حضرت عیسی (ع)', fr: 'La pureté et la naissance miraculeuse d\'Isa (AS)' },
    summary: { en: 'One of the four greatest women in Islam, famous for her devotion to Allah in the temple.', ar: 'واحدة من خير نساء العالمين، اشتهرت بعبادتها لله في المحراب.', fa: 'یکی از چهار زن برتر اسلام، مشهور به عبادت خالصانه در محراب.', fr: "L'une des quatre plus grandes femmes de l'Islam, célèbre pour sa dévotion à Allah dans le temple." }
  },
  {
    id: 'fatima',
    name: { en: 'Lady Fatima al-Zahra (SA)', ar: 'السيدة فاطمة الزهراء (ع)', fa: 'حضرت فاطمه زهرا (س)', fr: 'Sainte Fatima al-Zahra (AS)' },
    titles: { en: 'Al-Zahra, Sayyidat Nisa al-Alamin', ar: 'الزهراء، سيدة نساء العالمين', fa: 'زهرا، سیده نساء العالمین', fr: 'Al-Zahra, Sayyidat Nisa al-Alamin' },
    category: 'Lady',
    image: '/Assets/lady.jfif', // Islamic Art (Hidden)
    birth: { en: '20th Jumada al-Thani', ar: '٢٠ جمادى الثانية', fa: '۲۰ جمادی‌الثانی', fr: '20 Joumada al-Thani' },
    death: { en: '3rd Jumada al-Thani', ar: '٣ جمادى الثانية', fa: '۳ جمادی‌الثانی', fr: '3 Joumada al-Thani' },
    father: { en: 'Prophet Mohammad (PBUH)', ar: 'النبي محمد (ص)', fa: 'حضرت محمد (ص)', fr: 'Prophète Mohammad (PSLF)' },
    mother: { en: 'Lady Khadija (SA)', ar: 'السيدة خديجة (ع)', fa: 'حضرت خدیجه (س)', fr: 'Sainte Khadija (AS)' },
    birthPlace: { en: 'Mecca', ar: 'مكة المكرمة', fa: 'مکه', fr: 'La Mecque' },
    shrinePlace: { en: 'Jannat al-Baqi / Hidden', ar: 'البقيع / مخفي', fa: 'بقیع / مخفی', fr: 'Jannat al-Baqi / Caché' },
    knownFor: { en: 'Leader of all women in Paradise', ar: 'سيدة نساء أهل الجنة', fa: 'سرور زنان اهل بهشت', fr: 'La maîtresse de toutes les femmes du Paradis' },
    summary: { en: 'The beloved daughter of the Prophet, wife of Imam Ali, and mother of the Imams. She is the perfect role model.', ar: 'بنت النبي المصطفى وزوجة علي المرتضى وأم الأئمة النجباء.', fa: 'دختر محبوب پیامبر، همسر امام علی و مادر امامان. او الگوی کامل برای همگان است.', fr: "La fille bien-aimée du Prophète, épouse de l'Imam Ali et mère des Imams. Elle est le modèle parfait." }
  },

  // --- 12 IMAMS ---
  {
    id: 'ali',
    name: { en: 'Imam Ali ibn Abi Talib (AS)', ar: 'الإمام علي بن أبي طالب (ع)', fa: 'امام علی بن ابی‌طالب (ع)', fr: 'Imam Ali ibn Abi Talib (AS)' },
    titles: { en: 'Amir al-Mu\'minin, Haydar', ar: 'أمير المؤمنين، حيدر', fa: 'امیرالمؤمنین، حیدر', fr: 'Amir al-Mou\'minin, Haydar' },
    category: 'Imam',
    image: '/Assets/Imam ali.jfif', // Najaf Golden Dome
    birth: { en: '13th Rajab', ar: '١٣ رجب', fa: '۱۳ رجب', fr: '13 Rajab' },
    death: { en: '21st Ramadan', ar: '٢١ رمضان', fa: '۲۱ رمضان', fr: '21 Ramadan' },
    father: { en: 'Abu Talib ibn Abdul-Muttalib', ar: 'أبو طالب بن عبد المطلب', fa: 'ابوطالب بن عبدالمطلب', fr: 'Abu Talib' },
    mother: { en: 'Fatimah bint Asad', ar: 'فاطمة بنت أسد', fa: 'فاطمه بنت اسد', fr: 'Fatimah bint Asad' },
    birthPlace: { en: 'Inside the Kaaba, Mecca', ar: 'جوف الكعبة، مكة المكرمة', fa: 'داخل کعبه، مکه', fr: 'À l\'intérieur de la Kaaba, La Mecque' },
    shrinePlace: { en: 'Najaf, Iraq', ar: 'النجف الأشرف، العراق', fa: 'نجف، عراق', fr: 'Najaf, Irak' },
    knownFor: { en: 'Gate of Knowledge and Justice', ar: 'باب مدينة العلم والعدالة المطلقة', fa: 'درِ شهر علم و عدالت مطلق', fr: 'La Porte de la Connaissance et de la Justice' },
    summary: { en: 'The first Imam and cousin of the Prophet, born inside the Kaaba, known for unmatched courage and wisdom.', ar: 'الإمام الأول ووصي النبي، ولد في الكعبة المشرفة، اشتهر بالشجاعة والحكمة والعدل.', fa: 'امام اول و پسرعموی پیامبر، متولد شده در کعبه، مشهور به شجاعت و حکمت و عدالت بی‌نظیر.', fr: "Le premier Imam et cousin du Prophète, né à l'intérieur de la Kaaba, connu pour son courage et sa sagesse inégalés." }
  },
  {
    id: 'hassan',
    name: { en: 'Imam Hassan al-Mujtaba (AS)', ar: 'الإمام الحسن المجتبى (ع)', fa: 'امام حسن مجتبی (ع)', fr: 'Imam Hassan al-Mujtaba (AS)' },
    titles: { en: 'Al-Mujtaba, Sibt al-Mustafa', ar: 'المجتبى، سبط المصطفى', fa: 'مجتبی، سبط مصطفی', fr: 'Al-Mujtaba, Sibt al-Mustafa' },
    category: 'Imam',
    image: '/Assets/Imam hassan.jfif', // Medina/Baqi (Green)
    birth: { en: '15th Ramadan', ar: '١٥ رمضان', fa: '۱۵ رمضان', fr: '15 Ramadan' },
    death: { en: '7th or 28th Safar', ar: '٧ أو ٢٨ صفر', fa: '۷ یا ۲۸ صفر', fr: '7 ou 28 Safar' },
    father: { en: 'Imam Ali (AS)', ar: 'الإمام علي (ع)', fa: 'امام علی (ع)', fr: 'Imam Ali (AS)' },
    mother: { en: 'Lady Fatima (SA)', ar: 'السيدة فاطمة (ع)', fa: 'حضرت فاطمه (س)', fr: 'Sainte Fatima (AS)' },
    birthPlace: { en: 'Medina', ar: 'المدينة المنورة', fa: 'مدینه', fr: 'Médine' },
    shrinePlace: { en: 'Jannat al-Baqi, Medina', ar: 'جنة البقيع، المدينة المنورة', fa: 'قبرستان بقیع، مدینه', fr: 'Jannat al-Baqi, Médine' },
    knownFor: { en: 'Generosity and the Peace Treaty', ar: 'الكرم الحاتمي وصلح الحسن التاريخي', fa: 'بخشندگی و صلح تاریخی امام حسن', fr: 'Générosité et Traité de Paix' },
    summary: { en: 'The second Imam and eldest grandson of the Prophet, known for his patience and extreme kindness.', ar: 'الإمام الثاني وسبط النبي الأكبر، صاحب الصبر والحلم والكرم العظيم.', fa: 'امام دوم و نوه بزرگ پیامبر، مشهور به صبر، بردباری و بخشندگی بسیار.', fr: "Le deuxième Imam et petit-fils aîné du Prophète, connu pour sa patience et son extrême gentillesse." }
  },
  {
    id: 'hussain',
    name: { en: 'Imam Hussain ibn Ali (AS)', ar: 'الإمام الحسين بن علي (ع)', fa: 'امام حسین بن علی (ع)', fr: 'Imam Hussain ibn Ali (AS)' },
    titles: { en: 'Sayyid al-Shuhada', ar: 'سيد الشهداء', fa: 'سیدالشهدا', fr: 'Sayyid al-Shuhada' },
    category: 'Imam',
    image: '/Assets/imam hussein.jfif', // Karbala Shrine
    birth: { en: '3rd Sha\'ban', ar: '٣ شعبان', fa: '۳ شعبان', fr: '3 Cha\'ban' },
    death: { en: '10th Muharram (Ashura)', ar: '١٠ محرم (عاشوراء)', fa: '۱۰ محرم (عاشورا)', fr: '10 Mouharram (Achoura)' },
    father: { en: 'Imam Ali (AS)', ar: 'الإمام علي (ع)', fa: 'امام علی (ع)', fr: 'Imam Ali (AS)' },
    mother: { en: 'Lady Fatima (SA)', ar: 'السيدة فاطمة (ع)', fa: 'حضرت فاطمه (س)', fr: 'Sainte Fatima (AS)' },
    birthPlace: { en: 'Medina', ar: 'المدينة المنورة', fa: 'مدینه', fr: 'Médine' },
    shrinePlace: { en: 'Karbala, Iraq', ar: 'كربلاء المقدسة، العراق', fa: 'کربلا، عراق', fr: 'Karbala, Irak' },
    knownFor: { en: 'Standing against injustice in Karbala', ar: 'النهضة الحسينية ضد الظلم في كربلاء', fa: 'قیام علیه ظلم در کربلا', fr: 'Se dresser contre l\'injustice à Karbala' },
    summary: { en: 'The third Imam who sacrificed everything to save Islam, showing the world that truth always wins over falsehood.', ar: 'الإمام الثالث الذي ضحى بكل شيء لحفظ الدين، سيد الأحرار في العالم.', fa: 'امام سوم که همه چیز خود را برای حفظ دین فدا کرد و به جهانیان نشان داد که حق همیشه بر باطل پیروز است.', fr: "Le troisième Imam qui a tout sacrifié pour sauver l'Islam, montrant au monde que la vérité l'emporte toujours." }
  },
  {
    id: 'sajjad',
    name: { en: 'Imam Ali ibn Hussain (AS)', ar: 'الإمام علي بن الحسين (ع)', fa: 'امام علی بن حسین (ع)', fr: 'Imam Ali ibn Hussain (AS)' },
    titles: { en: 'Zayn al-Abidin, Sajjad', ar: 'زين العابدين، السجاد', fa: 'زین‌العابدین، سجاد', fr: 'Zayn al-Abidin, Sajjad' },
    category: 'Imam',
    image: '/Assets/imam mohammad bakir.jfif', // Prayer/Baqi
    birth: { en: '5th Sha\'ban', ar: '٥ شعبان', fa: '۵ شعبان', fr: '5 Cha\'ban' },
    death: { en: '25th Muharram', ar: '٢٥ محرم', fa: '۲۵ محرم', fr: '25 Mouharram' },
    father: { en: 'Imam Hussain (AS)', ar: 'الإمام الحسين (ع)', fa: 'امام حسین (ع)', fr: 'Imam Hussain (AS)' },
    mother: { en: 'Lady Shahrbanu', ar: 'السيدة شهربانو', fa: 'شهربانو', fr: 'Sainte Shahrbanou' },
    birthPlace: { en: 'Medina', ar: 'المدينة المنورة', fa: 'مدینه', fr: 'Médine' },
    shrinePlace: { en: 'Jannat al-Baqi, Medina', ar: 'جنة البقيع، المدينة المنورة', fa: 'بقیع، مدینه', fr: 'Jannat al-Baqi, Médine' },
    knownFor: { en: 'Devotion and "Sahifa Sajjadiya"', ar: 'العبادة والدموع والصحيفة السجادية', fa: 'عبادت، گریه بر شهیدان کربلا و صحیفه سجادیه', fr: 'Dévotion et Sahifa Sajjadiya' },
    summary: { en: 'The fourth Imam, witness of Karbala, who kept the message of Imam Hussain alive through prayers and tears.', ar: 'الإمام الرابع وشاهد واقعة كربلاء، صاحب الأدعية والدموع التي خلدت النهضة.', fa: 'امام چهارم و شاهد واقعه کربلا که پیام امام حسین را با دعا و اشک زنده نگاه داشت.', fr: "Le quatrième Imam, témoin de Karbala, qui a gardé vivant le message de l'Imam Hussain par ses prières." }
  },
  {
    id: 'baqir',
    name: { en: 'Imam Muhammad ibn Ali (AS)', ar: 'الإمام محمد بن علي الباقر (ع)', fa: 'امام محمد بن علی باقر (ع)', fr: 'Imam Muhammad ibn Ali (AS)' },
    titles: { en: 'Baqir al-Ulum', ar: 'باقر العلوم', fa: 'باقرالعلوم', fr: 'Baqir al-Ulum' },
    category: 'Imam',
    image: '/Assets/imam mohammad bakir.jfif', // Knowledge/Books
    birth: { en: '1st Rajab', ar: '١ رجب', fa: '۱ رجب', fr: '1er Rajab' },
    death: { en: '7th Dhu al-Hijjah', ar: '٧ ذو الحجة', fa: '۷ ذی‌الحجه', fr: '7 Dhou al-Hijja' },
    father: { en: 'Imam Sajjad (AS)', ar: 'الإمام السجاد (ع)', fa: 'امام سجاد (ع)', fr: 'Imam Sajjad (AS)' },
    mother: { en: 'Lady Fatimah bint Hassan', ar: 'السيدة فاطمة بنت الحسن', fa: 'فاطمه بنت حسن', fr: 'Fatimah bint Hassan' },
    birthPlace: { en: 'Medina', ar: 'المدينة المنورة', fa: 'مدینه', fr: 'Médine' },
    shrinePlace: { en: 'Jannat al-Baqi, Medina', ar: 'جنة البقيع، المدينة المنورة', fa: 'بقیع، مدینه', fr: 'Jannat al-Baqi, Médine' },
    knownFor: { en: 'Splitting open the knowledge of the Prophets', ar: 'بقر العلم وبناء مدرسة أهل البيت العلمية', fa: 'شکافنده علوم و بنیان‌گذار نهضت علمی اهل‌بیت', fr: 'Le fendeur de la science des Prophètes' },
    summary: { en: 'The fifth Imam, known for expanding the scientific and religious school of thought for Islam.', ar: 'الإمام الخامس، مؤسس النهضة العلمية وناشر علوم آل محمد.', fa: 'امام پنجم، مشهور به گسترش نهضت علمی و مذهبی اسلام.', fr: "Le cinquième Imam, connu pour avoir développé l'école de pensée scientifique et religieuse de l'Islam." }
  },
  {
    id: 'sadiq',
    name: { en: 'Imam Ja\'far ibn Muhammad (AS)', ar: 'الإمام جعفر بن محمد الصادق (ع)', fa: 'امام جعفر بن محمد صادق (ع)', fr: 'Imam Ja\'far ibn Muhammad (AS)' },
    titles: { en: 'As-Sadiq', ar: 'الصادق', fa: 'صادق', fr: 'As-Sadiq' },
    category: 'Imam',
    image: '/Assets/imam mohammad bakir.jfif', // Teaching/Books
    birth: { en: '17th Rabi al-Awwal', ar: '١٧ ربيع الأول', fa: '۱۷ ربیع‌الاول', fr: '17 Rabi al-Awwal' },
    death: { en: '25th Shawwal', ar: '٢٥ شوال', fa: '۲۵ شوال', fr: '25 Shawwal' },
    father: { en: 'Imam Baqir (AS)', ar: 'الإمام الباقر (ع)', fa: 'امام باقر (ع)', fr: 'Imam Baqir (AS)' },
    mother: { en: 'Lady Umm Farwah', ar: 'السيدة أم فروة', fa: 'ام‌فروه', fr: 'Umm Farwah' },
    birthPlace: { en: 'Medina', ar: 'المدينة المنورة', fa: 'مدینه', fr: 'Médine' },
    shrinePlace: { en: 'Jannat al-Baqi, Medina', ar: 'جنة البقيع، المدينة المنورة', fa: 'بقیع، مدینه', fr: 'Jannat al-Baqi, Médine' },
    knownFor: { en: 'Teaching 4,000 students and Fiqh al-Ja\'fari', ar: 'تخريج ٤٠٠٠ عالم وبناء الفقه الجعفري', fa: 'تربیت ۴۰۰۰ شاگرد و بنیان‌گذاری فقه جعفری', fr: 'L\'enseignement de 4000 étudiants et le Fiqh Ja\'fari' },
    summary: { en: 'The sixth Imam, who organized the true Islamic laws and science, influencing the whole world.', ar: 'الإمام السادس وناشر الفقه الإسلامي الأصيل، رئيس المذهب الجعفري.', fa: 'امام ششم که قوانین و علوم حقیقی اسلام را تنظیم کرد و بر کل جهان تأثیر گذاشت.', fr: "Le sixième Imam, qui a organisé les lois et les sciences islamiques authentiques." }
  },
  {
    id: 'kadhim',
    name: { en: 'Imam Musa ibn Ja\'far (AS)', ar: 'الإمام موسى بن جعفر الكاظم (ع)', fa: 'امام موسی بن جعفر کاظم (ع)', fr: 'Imam Musa ibn Ja\'far (AS)' },
    titles: { en: 'Al-Kadhim, Bab al-Hawa\'ij', ar: 'الكاظم، باب الحوائج', fa: 'کاظم، باب‌الحوائج', fr: 'Al-Kadhim, Bab al-Hawa\'ij' },
    category: 'Imam',
    image: '/Assets/imam mohammad bakir.jfif', // Kadhimiya
    birth: { en: '7th Safar', ar: '٧ صفر', fa: '۷ صفر', fr: '7 Safar' },
    death: { en: '25th Rajab', ar: '٢٥ رجب', fa: '۲۵ رجب', fr: '25 Rajab' },
    father: { en: 'Imam Sadiq (AS)', ar: 'الإمام الصادق (ع)', fa: 'امام صادق (ع)', fr: 'Imam Sadiq (AS)' },
    mother: { en: 'Lady Hamidah', ar: 'السيدة حميدة', fa: 'حمیده مصفاة', fr: 'Hamidah' },
    birthPlace: { en: 'Al-Abwa (near Medina)', ar: 'الأبواء (قرب المدينة)', fa: 'ابواء (نزدیک مدینه)', fr: 'Al-Abwa' },
    shrinePlace: { en: 'Kadhimiya, Iraq', ar: 'الكاظمية المقدسة، العراق', fa: 'کاظمین، عراق', fr: 'Kadhimiya, Irak' },
    knownFor: { en: 'Restraining anger and spending life in prison for truth', ar: 'كظم الغيظ والصبر في غياهب السجون', fa: 'فرو بردن خشم و تحمل سال‌ها زندان برای حق', fr: 'La maîtrise de la colère et la patience en prison' },
    summary: { en: 'The seventh Imam, known for his extreme patience and kindness even to his enemies.', ar: 'الإمام السابع، رمز الصبر والكاظم للغيظ، صاحب المزار المهيب في الكاظمية.', fa: 'امام هفتم، مظهر صبر و بردباری که حتی در زندان نیز به عبادت و هدایت پرداخت.', fr: "Le septième Imam, connu pour sa patience extrême et sa gentillesse, même envers ses ennemis." }
  },
  {
    id: 'reza',
    name: { en: 'Imam Ali ibn Musa al-Ridha (AS)', ar: 'الإمام علي بن موسى الرضا (ع)', fa: 'امام علی بن موسی الرضا (ع)', fr: 'Imam Ali ibn Musa al-Ridha (AS)' },
    titles: { en: 'Al-Ridha, Damen-e-Ahu', ar: 'الرضا، ضامن الغزال', fa: 'رضا، ضامن آهو', fr: 'Al-Ridha, Damen-e-Ahu' },
    category: 'Imam',
    image: '/Assets/imam mohammad bakir.jfif', // Mashhad
    birth: { en: '11th Dhu al-Qi\'dah', ar: '١١ ذو القعدة', fa: '۱۱ ذی‌القعده', fr: '11 Dhou al-Qi\'da' },
    death: { en: 'Last day of Safar', ar: 'آخر صفر', fa: 'آخر صفر', fr: 'Dernier jour de Safar' },
    father: { en: 'Imam Musa al-Kadhim (AS)', ar: 'الإمام موسى الكاظم (ع)', fa: 'امام موسی کاظم (ع)', fr: 'Imam Musa al-Kadhim (AS)' },
    mother: { en: 'Lady Najmah', ar: 'السيدة نجمة', fa: 'نجمه خاتون', fr: 'Najmah' },
    birthPlace: { en: 'Medina', ar: 'المدينة المنورة', fa: 'مدینه', fr: 'Médine' },
    shrinePlace: { en: 'Mashhad, Iran', ar: 'مشهد، إيران', fa: 'مشهد، ایران', fr: 'Machhad, Iran' },
    knownFor: { en: 'The Guarantor of the Gazelle and Knowledge', ar: 'ضامن الغزال وعالم آل محمد', fa: 'ضامن آهو و عالم آل محمد', fr: 'Le Garant de la Biche et le Savant' },
    summary: { en: 'The 8th Imam, famous for his wisdom, debating skills, and his beautiful shrine in Mashhad which is a place of peace.', ar: 'الإمام الثامن، اشتهر بحكمته ومناظراته العلمية وضريحه المبارك في مشهد.', fa: 'امام هشتم، مشهور به حکمت، مناظرات علمی و حرم زیبای ایشان در مشهد که مکانی برای آرامش است.', fr: "Le 8ème Imam, célèbre pour sa sagesse, ses talents de débatteur et son magnifique sanctuaire à Machhad." }
  },
  {
    id: 'jawad',
    name: { en: 'Imam Muhammad ibn Ali (AS)', ar: 'الإمام محمد بن علي الجواد (ع)', fa: 'امام محمد بن علی جواد (ع)', fr: 'Imam Muhammad ibn Ali (AS)' },
    titles: { en: 'Al-Jawad, At-Taqi', ar: 'الجواد، التقي', fa: 'جواد، تقی', fr: 'Al-Jawad, At-Taqi' },
    category: 'Imam',
    image: '/Assets/imam mohammad bakir.jfif', // Kadhimiya
    birth: { en: '10th Rajab', ar: '١٠ رجب', fa: '۱۰ رجب', fr: '10 Rajab' },
    death: { en: 'Last day of Dhu al-Qi\'dah', ar: 'آخر ذي القعدة', fa: 'آخر ذی‌القعده', fr: 'Dernier jour de Dhou al-Qi\'da' },
    father: { en: 'Imam Ridha (AS)', ar: 'الإمام الرضا (ع)', fa: 'امام رضا (ع)', fr: 'Imam Ridha (AS)' },
    mother: { en: 'Lady Sabikah / Khaizuran', ar: 'السيدة سبيكة', fa: 'سبيکه', fr: 'Sabikah' },
    birthPlace: { en: 'Medina', ar: 'المدينة المنورة', fa: 'مدینه', fr: 'Médine' },
    shrinePlace: { en: 'Kadhimiya, Iraq', ar: 'الكاظمية المقدسة، العراق', fa: 'کاظمین، عراق', fr: 'Kadhimiya, Irak' },
    knownFor: { en: 'Wisdom at a very young age', ar: 'الجود والكرم والعلم في سن مبكر', fa: 'بخشندگی و رسیدن به امامت در سن کودکی', fr: 'Sagesse et générosité dès son plus jeune âge' },
    summary: { en: 'The ninth Imam, who became the leader of Muslims at age 7 and amazed the scholars with his knowledge.', ar: 'الإمام التاسع، أصغر الأئمة سناً وأعظمهم جوداً وعلماً.', fa: 'امام نهم که در سن ۷ سالگی به امامت رسید و دانشمندان را با علم خود شگفت‌زده کرد.', fr: "Le neuvième Imam, devenu chef des musulmans à l'âge de 7 ans et ayant émerveillé les savants par son savoir." }
  },
  {
    id: 'hadi',
    name: { en: 'Imam Ali ibn Muhammad (AS)', ar: 'الإمام علي بن محمد الهادي (ع)', fa: 'امام علی بن محمد هادی (ع)', fr: 'Imam Ali ibn Muhammad (AS)' },
    titles: { en: 'Al-Hadi, An-Naqi', ar: 'الهادي، النقي', fa: 'هادی، نقی', fr: 'Al-Hadi, An-Naqi' },
    category: 'Imam',
    image: '/Assets/imam mohammad bakir.jfif', // Samarra
    birth: { en: '15th Dhu al-Hijjah', ar: '١٥ ذو الحجة', fa: '۱۵ ذی‌الحجه', fr: '15 Dhou al-Hijja' },
    death: { en: '3rd Rajab', ar: '٣ رجب', fa: '۳ رجب', fr: '3 Rajab' },
    father: { en: 'Imam Jawad (AS)', ar: 'الإمام الجواد (ع)', fa: 'امام جواد (ع)', fr: 'Imam Jawad (AS)' },
    mother: { en: 'Lady Sammanah', ar: 'السيدة سمانة', fa: 'سمانه', fr: 'Sammanah' },
    birthPlace: { en: 'Medina', ar: 'المدينة المنورة', fa: 'مدینه', fr: 'Médine' },
    shrinePlace: { en: 'Samarra, Iraq', ar: 'سامراء المقدسة، العراق', fa: 'سامرا، عراق', fr: 'Samarra, Irak' },
    knownFor: { en: 'Ziyarat al-Jami\'ah al-Kabirah', ar: 'الهداية والزيارة الجامعة الكبيرة', fa: 'هدایت مردم و زیارت جامعه کبیره', fr: 'Ziyarat al-Jami\'ah al-Kabirah' },
    summary: { en: 'The tenth Imam, who guided the Muslims from Samarra and left the beautiful Ziyarat Jami\'ah.', ar: 'الإمام العاشر، منار الهدى وصاحب الزيارة الجامعة.', fa: 'امام دهم که از سامرا مسلمانان را هدایت می‌کرد و زیارت جامعه کبیره از ایشان به یادگار مانده است.', fr: "Le dixième Imam, qui a guidé les musulmans depuis Samarra et a laissé la magnifique Ziyarat Jami'ah." }
  },
  {
    id: 'askari',
    name: { en: 'Imam Hassan ibn Ali (AS)', ar: 'الإمام الحسن بن علي العسكري (ع)', fa: 'امام حسن بن علی عسکری (ع)', fr: 'Imam Hassan ibn Ali (AS)' },
    titles: { en: 'Al-Askari', ar: 'العسكري', fa: 'عسکری', fr: 'Al-Askari' },
    category: 'Imam',
    image: '/Assets/imam mohammad bakir.jfif', // Samarra
    birth: { en: '8th Rabi al-Thani', ar: '٨ ربيع الثاني', fa: '۸ ربیع‌الثانی', fr: '8 Rabi al-Thani' },
    death: { en: '8th Rabi al-Awwal', ar: '٨ ربيع الأول', fa: '۸ ربیع‌اول', fr: '8 Rabi al-Awwal' },
    father: { en: 'Imam Hadi (AS)', ar: 'الإمام الهادي (ع)', fa: 'امام هادی (ع)', fr: 'Imam Hadi (AS)' },
    mother: { en: 'Lady Hudayth', ar: 'السيدة حديث', fa: 'حدیث', fr: 'Hudayth' },
    birthPlace: { en: 'Medina', ar: 'المدينة المنورة', fa: 'مدینه', fr: 'Médine' },
    shrinePlace: { en: 'Samarra, Iraq', ar: 'سامراء المقدسة، العراق', fa: 'سامرا، عراق', fr: 'Samarra, Irak' },
    knownFor: { en: 'Preparing Muslims for the Occultation', ar: 'التمهيد لغيبة الإمام المهدي (عج)', fa: 'آماده‌سازی مسلمانان برای غیبت امام زمان', fr: 'Préparer les musulmans à l\'Occultation' },
    summary: { en: 'The eleventh Imam, father of the Savior, who lived under strict surveillance in Samarra.', ar: 'الإمام الحادي عشر، والد منقذ البشرية الإمام المهدي (عج).', fa: 'امام یازدهم، پدر منجی عالم بشریت که در سامرا تحت نظر زندگی می‌کرد.', fr: "Le onzième Imam, père du Sauveur, qui a vécu sous surveillance stricte à Samarra." }
  },
  {
    id: 'mahdi',
    name: { en: 'Imam Muhammad ibn Hassan (AJ)', ar: 'الإمام محمد بن الحسن المهدي (عج)', fa: 'امام محمد بن حسن مهدی (عج)', fr: 'Imam Muhammad ibn Hassan (AJ)' },
    titles: { en: 'Al-Mahdi, Al-Hujjah', ar: 'المهدي، الحجة', fa: 'مهدی، حجت', fr: 'Al-Mahdi, Al-Hujjah' },
    category: 'Imam',
    image: '/Assets/imam mahdi.jfif', // Samarra (birthplace) or symbolic
    birth: { en: '15th Sha\'ban', ar: '١٥ شعبان', fa: '۱۵ شعبان', fr: '15 Cha\'ban' },
    death: { en: 'Alive in Occultation', ar: 'حي غائب', fa: 'زنده و غایب', fr: 'Vivant en Occultation' },
    father: { en: 'Imam Hassan al-Askari (AS)', ar: 'الإمام الحسن العسكري (ع)', fa: 'امام حسن عسکری (ع)', fr: 'Imam Hassan al-Askari (AS)' },
    mother: { en: 'Lady Narjis', ar: 'السيدة نرجس', fa: 'نرجس خاتون', fr: 'Narjis' },
    birthPlace: { en: 'Samarra, Iraq', ar: 'سامراء المقدسة، العراق', fa: 'سامرا، عراق', fr: 'Samarra, Irak' },
    shrinePlace: { en: 'Expected to appear in Mecca', ar: 'يظهر في مكة المكرمة', fa: 'در مکه ظهور خواهند کرد', fr: 'Apparaîtra à La Mecque' },
    knownFor: { en: 'Establishing global peace and justice', ar: 'نشر العدل والقسط في كل الأرض', fa: 'برقراری صلح و عدالت در تمام جهان', fr: 'Établir la paix et la justice universelles' },
    summary: { en: 'The 12th Imam and the promised Savior, currently in occultation, who will return to fill the world with justice.', ar: 'الإمام الثاني عشر، الحجة المنتظر الذي سيملأ الأرض قسطاً وعدلاً.', fa: 'امام دوازدهم و منجی موعود که در غیبت به سر می‌برند و برای پر کردن جهان از عدالت باز خواهند گشت.', fr: "Le 12ème Imam et le Sauveur promis, qui reviendra pour remplir le monde de justice." }
  }
];
