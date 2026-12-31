import { LookItem, ReviewItem, ServiceItem } from '../types';

export const SERVICE_PREVIEW_IMAGES: Record<number, string> = {
  1: '/images/works/work-14.webp', // Day makeup — fresh natural mature radiance
  2: '/images/works/work-08.webp', // Classic Red Lips
  3: '/images/works/work-17.webp', // Evening / Occasion — sculpted wet-look glam
  4: '/images/works/work-01.webp', // Photographic / Commercial — editorial flash glam
  5: '/images/works/work-12.webp', // Bridal / Timeless luminous bronze look (bespoke)
  6: '/images/works/work-06.webp', // Bridal Trial — clean winged liner & matte nude
  7: '/images/works/work-11.webp', // On-Location Makeup
};

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    category: 'day',
    durationMin: 60,
    pricePln: 180,
    previewImage: SERVICE_PREVIEW_IMAGES[1],
    title: {
      ua: 'Макіяж денний',
      pl: 'Makijaż dzienny',
      en: 'Day Makeup',
    },
    subtitle: {
      ua: 'Свіжий, природний образ на щодень або ділову зустріч',
      pl: 'Świeży, naturalny makijaż na co dzień lub spotkanie biznesowe',
      en: 'Fresh, natural look for daytime events or meetings',
    },
    description: {
      ua: 'Легкий тон без перевантаження, м’яка корекція рис, доглянуті брови та делікатні відтінки, що виглядають природно при денному світлі.',
      pl: 'Lekka, oddychająca cera, miękkie modelowanie twarzy, ułożone brwi i naturalne odcienie idealne do światła dziennego.',
      en: 'Lightweight complexion, soft sculpting, groomed brows, and understated tones designed for natural daylight.',
    },
    includes: {
      ua: ['Підготовка та зволоження шкіри', 'Індивідуальний підбір тону', 'Природна фіксація на весь день'],
      pl: ['Przygotowanie i nawilżenie cery', 'Indywidualny dobór podkładu', 'Naturalne utrwalenie na cały dzień'],
      en: ['Hydrating skin prep', 'Custom undertone matching', 'Lightweight all-day setting'],
    },
  },
  {
    id: 2,
    category: 'classic',
    durationMin: 90,
    pricePln: 200,
    previewImage: SERVICE_PREVIEW_IMAGES[2],
    title: {
      ua: 'Макіяж класичний — Red Lips & Eyeliner',
      pl: 'Makijaż klasyczny — Red Lips & Eyeliner',
      en: 'Classic Makeup — Red Lips & Eyeliner',
    },
    subtitle: {
      ua: 'Вічна класика: чітка стрілка та бездоганні червоні губи',
      pl: 'Ponadczasowa klasyka: precyzyjna kreska i czerwone usta',
      en: 'Timeless elegance: crisp eyeliner and sculpted red lips',
    },
    description: {
      ua: 'Чистий оксамитовий тон, геометрично вивірена стрілка під форму ока та стійкий червоний відтінок, підібраний саме до вашого підтону.',
      pl: 'Czysta satynowa cera, idealnie wyprofilowana kreska oraz trwała czerwień dobrana dokładnie do Twojej urody.',
      en: 'Clean satin complexion, eye-flattering precision liner, and long-wear red lips matched to your undertone.',
    },
    includes: {
      ua: ['Підготовка шкіри та губ', 'Підбір ідеального відтінку червоного', 'Пучкові вії за бажанням'],
      pl: ['Przygotowanie cery i ust', 'Dobór idealnego odcienia czerwieni', 'Kępki rzęs w cenie'],
      en: ['Skin and lip prep', 'Tailored red shade selection', 'Optional lash clusters included'],
    },
  },
  {
    id: 3,
    category: 'evening',
    durationMin: 90,
    pricePln: 210,
    featured: true,
    previewImage: SERVICE_PREVIEW_IMAGES[3],
    title: {
      ua: 'Макіяж вечірній / на подію',
      pl: 'Makijaż wieczorowy / okolicznościowy',
      en: 'Evening / Occasion Makeup',
    },
    subtitle: {
      ua: 'Для святкувань, вечірок, бенкетів та особливих виходів',
      pl: 'Na przyjęcia, wesela, gale i wyjątkowe okazje',
      en: 'For celebrations, parties, galas, and special occasions',
    },
    description: {
      ua: 'Виразний стійкий образ з продуманим балансом акцентів: від теплого нюдового smoky до сяйва шампань і скульптурних вилиць.',
      pl: 'Wyrazisty, trwały makijaż z wyważonymi akcentami: od miękkiego smoky po rozświetlenie i piękne konturowanie.',
      en: 'Long-wear statement makeup balancing refined eyes, sculpted cheekbones, and luminous skin.',
    },
    includes: {
      ua: ['Доглядова підготовка шкіри', 'Пучкові вії під розріз очей', 'Стійкість до 18 годин'],
      pl: ['Pielęgnacyjne przygotowanie cery', 'Kępki rzęs dopasowane do oka', 'Trwałość do 18 godzin'],
      en: ['Targeted skin preparation', 'Custom lash clusters', 'Up to 18-hour wear'],
    },
  },
  {
    id: 4,
    category: 'editorial',
    durationMin: 90,
    pricePln: 210,
    previewImage: SERVICE_PREVIEW_IMAGES[4],
    title: {
      ua: 'Макіяж фотографічний / комерційний',
      pl: 'Makijaż fotograficzny / komercyjny',
      en: 'Photographic / Commercial Makeup',
    },
    subtitle: {
      ua: 'Для портретних фотосесій, лукбуків та кампейнів',
      pl: 'Do sesji zdjęciowych, lookbooków i kampanii',
      en: 'For portrait sessions, lookbooks, and brand campaigns',
    },
    description: {
      ua: 'Макіяж, розрахований на об’єктив і студійне світло: контроль блиску, точна світлотінь і бездоганна текстура шкіри в кадрі.',
      pl: 'Makijaż dopracowany pod aparat i światło studyjne: kontrola błysku, czysty światłocień i nienaganna cera na zdjęciach.',
      en: 'Calibrated for cameras and studio lighting with controlled shine, clean dimension, and natural skin texture.',
    },
    includes: {
      ua: ['Адаптація під денне або студійне світло', 'Фініш без білого відблиску від спалаху', 'Опрацювання зони шиї та ключиць'],
      pl: ['Dopasowanie do światła dziennego lub studyjnego', 'Wykończenie bez efektu flashback', 'Wyrównanie kolorytu szyi i dekoltu'],
      en: ['Daylight or flash calibration', 'Flashback-free finish', 'Neck & collarbone blending'],
    },
  },
  {
    id: 5,
    category: 'bridal',
    durationMin: 120,
    pricePln: 220,
    featured: true,
    previewImage: SERVICE_PREVIEW_IMAGES[5],
    title: {
      ua: 'Макіяж весільний',
      pl: 'Makijaż ślubny',
      en: 'Bridal Makeup',
    },
    subtitle: {
      ua: 'Ніжний, стійкий образ нареченої на весь день',
      pl: 'Świetlisty, trwały makijaż panny młodej na cały dzień',
      en: 'Luminous, tear-resistant bridal makeup for your wedding day',
    },
    description: {
      ua: 'Витончений весільний макіяж, що однаково красиво виглядає наживо, при природному освітленні та на весільних фото і відео.',
      pl: 'Elegancki makijaż ślubny, który wygląda pięknie na żywo, w świetle dziennym oraz na zdjęciach i filmie.',
      en: 'Timeless bridal radiance designed to look effortless in person, in natural light, and across photo and video.',
    },
    includes: {
      ua: ['Глибока підготовка та зволоження шкіри', 'Пучкові вії та водостійка фіксація', 'Рекомендації для корекції протягом дня'],
      pl: ['Głębokie nawilżenie i przygotowanie cery', 'Kępki rzęs i wodoodporne utrwalenie', 'Wskazówki do poprawek w ciągu dnia'],
      en: ['Deep hydrating skin prep', 'Lash clusters & waterproof hold', 'Touch-up guidance for the day'],
    },
  },
  {
    id: 6,
    category: 'bridal',
    durationMin: 90,
    pricePln: 200,
    previewImage: SERVICE_PREVIEW_IMAGES[6],
    title: {
      ua: 'Пробний весільний макіяж',
      pl: 'Makijaż próbny ślubny',
      en: 'Bridal Trial Makeup',
    },
    subtitle: {
      ua: 'Спокійне тестування відтінків, стійкості та деталей перед весіллям',
      pl: 'Test odcieni, trwałości i charakteru stylizacji przed ślubem',
      en: 'Testing shades, finish, and longevity ahead of your wedding day',
    },
    description: {
      ua: 'Разом узгоджуємо палітру під сукню, букет і освітлення, перевіряємо поведінку косметики на вашій шкірі та фіксуємо фінальний план образу.',
      pl: 'Wspólnie dobieramy paletę do sukni i bukietu, testujemy trwałość produktów na Twojej cerze i zapisujemy finalny plan.',
      en: 'Together we test shades to match your dress and lighting, check product wear on your skin, and finalize the look.',
    },
    includes: {
      ua: ['Консультація та підбір референсів', 'Повне виконання обраного варіанта', 'Фотофіксація відтінків до дня весілля'],
      pl: ['Konsultacja i analiza inspiracji', 'Pełne wykonanie wybranej wersji', 'Notatka produktów na dzień ślubu'],
      en: ['Consultation & reference review', 'Full application of your chosen look', 'Product notes saved for wedding day'],
    },
  },
  {
    id: 7,
    category: 'bridal',
    durationMin: 120,
    pricePln: 350,
    previewImage: SERVICE_PREVIEW_IMAGES[7],
    title: {
      ua: 'Макіяж з виїздом — Катовіце та околиці',
      pl: 'Makijaż z dojazdem — Katowice i okolice',
      en: 'On-Location Makeup — Katowice & Surroundings',
    },
    subtitle: {
      ua: 'Виїзд візажиста додому, у готель або на локацію зйомки',
      pl: 'Dojazd wizażystki do domu, hotelu lub na miejsce sesji',
      en: 'Makeup artist traveling to your home, hotel, or venue',
    },
    description: {
      ua: 'Комфортні збори без дороги до салону: привожу повний кейс косметики, професійне освітлення та все необхідне для ідеального результату на місці.',
      pl: 'Komfortowe przygotowania bez dojazdu do salonu: przywożę pełny kufer kosmetyków, oświetlenie i wszystkie niezbędne akcesoria.',
      en: 'Calm getting-ready experience wherever you are — I arrive with my full kit, lighting, and everything needed on site.',
    },
    includes: {
      ua: ['Виїзд по Катовіце та околицях', 'Повний професійний кейс і світло', 'Індивідуальний образ із пучковими віями'],
      pl: ['Dojazd na terenie Katowic i okolic', 'Pełny kufer i oświetlenie wizażowe', 'Makijaż z kępkami rzęs w cenie'],
      en: ['Travel within Katowice & surroundings', 'Full pro kit & portable lighting', 'Custom makeup with lash clusters'],
    },
  },
];

/* 6 curated, 100% genuine photoshoots from Anna's real Katowice portfolio (3 unique frames per series) */
export const LOOKBOOK: LookItem[] = [
  {
    id: 'series-wet-glow',
    code: '01',
    image: '/images/works/work-17.webp',
    frames: ['/images/works/work-17.webp', '/images/works/work-16.webp', '/images/works/work-18.webp'],
    category: 'evening',
    serviceId: 3,
    featured: true,
    mood: {
      ua: 'Вечірній · Glow Skin',
      pl: 'Wieczorowy · Glow Skin',
      en: 'Evening · Glow Skin',
    },
    title: {
      ua: 'Сяюча шкіра та рожевий нюд',
      pl: 'Świetlista cera i różowy nude',
      en: 'Glass-Skin Glow & Rose Nude',
    },
    details: {
      ua: 'Інтенсивне дзеркальне підсвічення вилиць, рожево-бронзовий рум’янець і глянцеві губи в тон шкіри.',
      pl: 'Wyraźne rozświetlenie kości policzkowych, różowo-brązowy róż i lśniące usta w naturalnym odcieniu.',
      en: 'Luminous highlighted cheekbones, soft rosy-bronze blush, and plush rose-nude gloss calibrated for evening light.',
    },
    palette: ['#D7A18C', '#A96B5C', '#B69B87', '#292522'],
  },
  {
    id: 'series-red-lips',
    code: '02',
    image: '/images/works/work-08.webp',
    frames: ['/images/works/work-08.webp', '/images/works/work-07.webp', '/images/works/work-09.webp'],
    category: 'classic',
    serviceId: 2,
    featured: true,
    mood: {
      ua: 'Класика · Акцент на губи',
      pl: 'Klasyka · Akcent na usta',
      en: 'Classic · Statement Red',
    },
    title: {
      ua: 'Червоні губи та свіжий тон',
      pl: 'Czerwone usta i świetlista cera',
      en: 'Signature Red Lips & Flush',
    },
    details: {
      ua: 'Чистий макіяж очей, скульптурний теплий рум’янець і насичена класична червона помада з чітким контуром.',
      pl: 'Czyste spojrzenie, ciepły modelujący róż i nasycona klasyczna czerwień z precyzyjnym konturem.',
      en: 'Restrained fresh eye look paired with draped blush and bold, sharply contoured classic red lipstick.',
    },
    palette: ['#C5162C', '#C47D72', '#DCCBBE', '#292522'],
  },
  {
    id: 'series-bronze-leather',
    code: '03',
    image: '/images/works/work-11.webp',
    frames: ['/images/works/work-11.webp', '/images/works/work-10.webp', '/images/works/work-12.webp'],
    category: 'evening',
    serviceId: 3,
    mood: {
      ua: 'Зйомка · Бронзовий Smoky',
      pl: 'Sesja · Brązowe smoky',
      en: 'Editorial · Bronze Smoky',
    },
    title: {
      ua: 'Бронзове smoky під спалах',
      pl: 'Brązowe smoky pod flesz',
      en: 'Chiaroscuro Bronze Smoky',
    },
    details: {
      ua: 'Глибока м’яка розтушовка у відтінках какао й бронзи, виразне сяйво шкіри та окреслені карамельні губи.',
      pl: 'Głębokie miękkie cieniowanie w odcieniach kakao i brązu, świetlista cera i konturowane karmelowe usta.',
      en: 'Deep cocoa-bronze smoky eyes, sunlit highlight across cheekbones, and sculpted caramel lips.',
    },
    palette: ['#C58777', '#806B5C', '#B69B87', '#292522'],
  },
  {
    id: 'series-graphic-liner',
    code: '04',
    image: '/images/works/work-06.webp',
    frames: ['/images/works/work-06.webp', '/images/works/work-04.webp', '/images/works/work-05.webp'],
    category: 'classic',
    serviceId: 2,
    mood: {
      ua: 'Стрілки · Матовий нюд',
      pl: 'Kreska · Matowy nude',
      en: 'Liner · Matte Nude',
    },
    title: {
      ua: 'Графічна стрілка та оксамитовий нюд',
      pl: 'Graficzna kreska i aksamitny nude',
      en: 'Winged Liner & Velvet Nude',
    },
    details: {
      ua: 'Тонка витягнута стрілка, персиковий рум’янець і щільний бежевий нюд із м’яким контуром губ.',
      pl: 'Smukła wyciągnięta kreska, brzoskwiniowy róż i beżowy nude z miękkim konturem ust.',
      en: 'Elongated crisp black liner, warm peach cheeks, and velvet beige-nude sculpted lips.',
    },
    palette: ['#D5A58B', '#B67764', '#DCCBBE', '#292522'],
  },
  {
    id: 'series-leopard-editorial',
    code: '05',
    image: '/images/works/work-01.webp',
    frames: ['/images/works/work-01.webp', '/images/works/work-02.webp', '/images/works/work-03.webp'],
    category: 'editorial',
    serviceId: 4,
    mood: {
      ua: 'Фото та комерція',
      pl: 'Foto i komercja',
      en: 'Photo & Commercial',
    },
    title: {
      ua: 'Карамельний шимер і кампейн-світло',
      pl: 'Karmelowy blask pod sesję',
      en: 'Caramel Shimmer Editorial',
    },
    details: {
      ua: 'Комерційний образ для студійної зйомки: сяючі золотисто-бронзові повіки, вологий рум’янець і шоколадний глос.',
      pl: 'Look komercyjny do sesji studyjnej: świetlista powieka, mokry róż i czekoladowy błyszczyk.',
      en: 'Flash-friendly studio campaign makeup with bronzed shimmer lids, dewy blush, and glossy cocoa lips.',
    },
    palette: ['#D7A984', '#7C4B38', '#C98A7A', '#292522'],
  },
  {
    id: 'series-mature-radiance',
    code: '06',
    image: '/images/works/work-14.webp',
    frames: ['/images/works/work-14.webp', '/images/works/work-13.webp', '/images/works/work-15.webp'],
    category: 'day',
    serviceId: 1,
    featured: true,
    mood: {
      ua: 'Ліфтинг · Натуральне сяйво',
      pl: 'Lifting · Naturalny blask',
      en: 'Age-Positive · Luminous Day',
    },
    title: {
      ua: 'Делікатний ліфтинг-макіяж і свіжість',
      pl: 'Delikatny makijaż liftingujący',
      en: 'Soft Lifting & Natural Glow',
    },
    details: {
      ua: 'Невагомий тон без підкреслення текстури, свіжий рожевий рум’янець, м’які вії та сатиновий рожевий відтінок губ.',
      pl: 'Lekki podkład niepodkreślający struktury skóry, świeży róż, miękkie rzęsy i satynowe różowe usta.',
      en: 'Weightless complexion that honors natural skin texture, paired with soft lifting blush and satin rose lips.',
    },
    palette: ['#E6BFA8', '#BC8082', '#DCCBBE', '#4F3C34'],
  },
];

export const HERO_SHOWCASE = [
  {
    id: 'wet-glow',
    num: '01',
    image: '/images/works/work-17.webp',
    serviceId: 3,
    label: { ua: 'Glow Skin', pl: 'Glow Skin', en: 'Glow Skin' },
    meta: { ua: '210 zł · 90 хв', pl: '210 zł · 90 min', en: '210 zł · 90 min' },
  },
  {
    id: 'red-lips',
    num: '02',
    image: '/images/works/work-08.webp',
    serviceId: 2,
    label: { ua: 'Red Lips', pl: 'Red Lips', en: 'Red Lips' },
    meta: { ua: '200 zł · 90 хв', pl: '200 zł · 90 min', en: '200 zł · 90 min' },
  },
  {
    id: 'lifting-day',
    num: '03',
    image: '/images/works/work-14.webp',
    serviceId: 1,
    label: { ua: 'Денний', pl: 'Dzienny', en: 'Day Look' },
    meta: { ua: '180 zł · 60 хв', pl: '180 zł · 60 min', en: '180 zł · 60 min' },
  },
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Софія Ковальчук',
    rating: 5,
    text: 'Анна створювала мій весільний образ у Катовіце. Макіяж тримався бездоганно з ранку до пізньої ночі, при цьому шкіра виглядала абсолютно живою та свіжою. Дякую за спокійну атмосферу!',
    serviceTag: {
      ua: 'Макіяж весільний',
      pl: 'Makijaż ślubny',
      en: 'Bridal Makeup',
    },
    date: '2026-11-18',
  },
  {
    id: 'rev-2',
    name: 'Karolina Nowak',
    rating: 5,
    text: 'Najpiękniejszy makijaż wieczorowy, jaki kiedykolwiek miałam. Anna idealnie dobrała odcień podkładu do mojej cery, a makijaż wytrzymał całą noc bez najmniejszych poprawek.',
    serviceTag: {
      ua: 'Вечірній макіяж',
      pl: 'Makijaż okolicznościowy',
      en: 'Evening Makeup',
    },
    date: '2026-12-02',
  },
  {
    id: 'rev-3',
    name: 'Victoria Bennett',
    rating: 5,
    text: 'Booked a photo makeup session before a shoot in Katowice. Spotless hygiene, thoughtful skin prep, and natural finish that looked incredible straight out of camera.',
    serviceTag: {
      ua: 'Фото-макіяж',
      pl: 'Makijaż fotograficzny',
      en: 'Photo Makeup',
    },
    date: '2026-12-10',
  },
];
