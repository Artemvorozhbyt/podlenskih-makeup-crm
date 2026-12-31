import { Language } from '../types';

export const translations: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      services: string;
      gallery: string;
      booking: string;
      reviews: string;
      contact: string;
      myBookings: string;
      admin: string;
      primaryAria: string;
      languageAria: string;
      toggleThemeAria: string;
      openMenuAria: string;
      closeMenuAria: string;
      logoAria: string;
    };
    hero: {
      eyebrow: string;
      kicker: string;
      script: string;
      tagline: string;
      bookBtn: string;
      galleryBtn: string;
      hoursLabel: string;
      durationLabel: string;
      statusOnline: string;
      statusLocal: string;
      cardKicker: string;
      cardSub: string;
      floatingLabel: string;
      pickLookCta: string;
      tags: string[];
    };
    process: {
      sectionLabel: string;
      title: string;
      manifesto: string;
      steps: { num: string; title: string; desc: string }[];
    };
    about: {
      sectionLabel: string;
      title: string;
      p1: string;
      p2: string;
      p3: string;
      script: string;
      cta: string;
      badgeTitle: string;
      badgeSub: string;
      portraitAlt: string;
      stats: { value: string; label: string }[];
    };
    certificate: {
      sectionLabel: string;
      title: string;
      subtitle: string;
      courseTitle: string;
      labelAwarded: string;
      labelAuthor: string;
      labelDate: string;
      viewBtn: string;
      colorTab: string;
      bwTab: string;
      closeAria: string;
      altColor: string;
      altBw: string;
      hoverHint: string;
    };
    seo: {
      title: string;
      description: string;
    };
    services: {
      sectionLabel: string;
      title: string;
      subtitle: string;
      min: string;
      selectBtn: string;
      selectedBtn: string;
      featuredBadge: string;
      onLocationBadge: string;
      previewLabel: string;
    };
    gallery: {
      sectionLabel: string;
      title: string;
      subtitle: string;
      filtersAria: string;
      filters: {
        all: string;
        classic: string;
        evening: string;
        editorial: string;
        day: string;
      };
      bookLook: string;
      close: string;
      prevLook: string;
      nextLook: string;
      paletteLabel: string;
      framesWord: string;
      copiedToast: string;
      hoverHint: string;
      seriesLabel: string;
    };
    booking: {
      sectionLabel: string;
      title: string;
      subtitle: string;
      hoursPrefix: string;
      liveLabel: string;
      stepService: string;
      stepDateTime: string;
      stepDetails: string;
      prevMonth: string;
      nextMonth: string;
      availableSlots: string;
      legendAvailable: string;
      legendFew: string;
      legendFull: string;
      noSlots: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      phonePlaceholder: string;
      notesPlaceholder: string;
      summaryTitle: string;
      summaryService: string;
      summaryDate: string;
      summaryTime: string;
      summaryDuration: string;
      summaryTotal: string;
      notSelected: string;
      submitBtn: string;
      validationName: string;
      validationEmail: string;
      validationPhone: string;
      validationSlot: string;
      bookingError: string;
      successTitle: string;
      successSubtitle: string;
      inviteBrand: string;
      bookingCode: string;
      studioAddress: string;
      addToCalendar: string;
      bookAnother: string;
      myBookingsTitle: string;
      myBookingsEmpty: string;
      cancelBooking: string;
      cancelledToast: string;
      createdToast: string;
      closeDrawerAria: string;
    };
    reviews: {
      sectionLabel: string;
      title: string;
      basedOn: string;
      reviewsWord: string;
      formTitle: string;
      ratingAria: string;
      starWord: string;
      namePlaceholder: string;
      textPlaceholder: string;
      submitBtn: string;
      validationError: string;
      addedToast: string;
      defaultTag: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      salonTitle: string;
      salonAddressLine1: string;
      salonAddressLine2: string;
      salonNote: string;
      hours: string;
      scriptNote: string;
      smallNote1: string;
      smallNote2: string;
      mapBadgeTitle: string;
      mapBadgeSub: string;
      openMaps: string;
      iframeTitle: string;
      footerLine: string;
      messengerHint: string;
      instagramCopiedToast: string;
      instagramCopyFallbackToast: string;
      sendToInstagram: string;
      sendToWhatsapp: string;
      sendToTelegram: string;
      notifyArtistLabel: string;
    };
    faq: {
      sectionLabel: string;
      title: string;
      subtitle: string;
      items: { q: string; a: string }[];
    };
    quickBook: {
      label: string;
      cta: string;
    };
    marquee: string[];
    months: string[];
    weekdays: string[];
  }
> = {
  ua: {
    nav: {
      home: 'Головна',
      about: 'Про мене',
      services: 'Послуги',
      gallery: 'Портфоліо',
      booking: 'Запис',
      reviews: 'Відгуки',
      contact: 'Контакти',
      myBookings: 'Мої записи',
      admin: 'Кабінет майстра',
      primaryAria: 'Основна навігація',
      languageAria: 'Вибір мови',
      toggleThemeAria: 'Змінити тему оформлення',
      openMenuAria: 'Відкрити меню',
      closeMenuAria: 'Закрити меню',
      logoAria: 'PODLENSKIH — Візажист Anna Podlenskih',
    },
    hero: {
      eyebrow: 'КАТОВІЦЕ · STUDIO048 · MIKOŁOWSKA 9',
      kicker: 'ВІЗАЖИСТ',
      script: 'Підкреслюю вашу природну красу',
      tagline:
        'Макіяж від Анни у центрі Катовіце. Продумана підготовка шкіри, стійкі люксові текстури та індивідуальний підбір образу — від ніжного денного до весільного.',
      bookBtn: 'Записатися онлайн',
      galleryBtn: 'Дивитись роботи',
      hoursLabel: 'Щодня 08:00 — 20:00',
      durationLabel: '60–120 хв',
      statusOnline: 'Онлайн-запис відкрито',
      statusLocal: 'За попереднім записом',
      cardKicker: 'МЕЙКАП АРТИСТ',
      cardSub: '450+ задоволених клієнток',
      floatingLabel: 'ПОРТФОЛІО 2026',
      pickLookCta: 'Обрати цей образ',
      tags: ['Денний і вечірній', 'Весільний макіяж', 'Зйомки та комерція', 'Виїзд по Катовіце'],
    },
    process: {
      sectionLabel: 'ЯК ПРОХОДИТЬ ВІЗИТ',
      title: 'Чотири кроки до бездоганного образу',
      manifesto:
        'Гарний макіяж починається не з тонального крему, а з тихої підготовки шкіри й розуміння вашого світла.',
      steps: [
        {
          num: '01',
          title: 'Підготовка шкіри',
          desc: 'Очищення, зволоження та балансування текстури під ваш тип шкіри — щоб тон тримався без перевантаження.',
        },
        {
          num: '02',
          title: 'Підбір палітри',
          desc: 'Узгоджуємо референси, відтінок сукні, освітлення події та комфортну для вас інтенсивність акцентів.',
        },
        {
          num: '03',
          title: 'Точне нанесення',
          desc: 'Пошарова робота з кремовими й сухими текстурами, корекція рис та пучкові вії за бажанням.',
        },
        {
          num: '04',
          title: 'Фіксація і контроль',
          desc: 'Перевіряємо макіяж у денному та теплому світлі, фіксуємо стійкість і даємо прості поради на день.',
        },
      ],
    },
    about: {
      sectionLabel: '01 / ПРО ВІЗАЖИСТА',
      title: 'Про мене',
      p1: 'Я — Anna Podlenskih, візажист у Катовіце. Для мене макіяж — це не маска, а точна робота зі світлом, текстурою шкіри та пропорціями обличчя.',
      p2: 'Працюю з денними, класичними, вечірніми, весільними та комерційними образами. Перед кожним макіяжем я готую шкіру так, щоб тон залишався живим і стійким протягом усього дня чи вечора.',
      p3: 'Приймаю у сучасному салоні STUDIO048 (Barbershop & Hair Studio) на вул. Mikołowska 9 у центрі Катовіце, а також виїжджаю до клієнток по місту та околицях.',
      script: 'Жива шкіра, чисті лінії та стійкість без ефекту маски',
      cta: 'Обрати послугу та дату',
      badgeTitle: 'Anna Podlenskih',
      badgeSub: 'Візажист',
      portraitAlt: 'Anna Podlenskih — візажист у Катовіце',
      stats: [
        { value: '2', label: 'роки досвіду' },
        { value: '7', label: 'форматів макіяжу' },
        { value: '100%', label: 'перевірена косметика' },
      ],
    },
    certificate: {
      sectionLabel: 'СЕРТИФІКАЦІЯ ТА НАВЧАННЯ',
      title: 'Підтверджена кваліфікація',
      subtitle: 'Постійне підвищення майстерності — запорука чистих технік і стійкого результату на будь-якому типі шкіри.',
      courseTitle: 'Professional Makeup Course',
      labelAwarded: 'Видано',
      labelAuthor: 'Авторка курсу',
      labelDate: 'Дата видачі',
      viewBtn: 'Переглянути у повному розмірі',
      colorTab: 'Кольорове фото',
      bwTab: 'Ч/Б версія',
      closeAria: 'Закрити перегляд сертифіката',
      altColor: 'Сертифікат Anna Podlenskih — Professional Makeup Course (Kots Anastasiia, 10.04.2026)',
      altBw: 'Сертифікат Anna Podlenskih — чорно-біле фото',
      hoverHint: 'Збільшити',
    },
    seo: {
      title: 'PODLENSKIH — Anna Podlenskih | Візажист у Катовіце (STUDIO048)',
      description: 'Візажист у центрі Катовіце — STUDIO048, вул. Mikołowska 9. Денний макіяж 180 zł, класичний Red Lips 200 zł, вечірній 210 zł, фото-макіяж 210 zł, весільний 220 zł, з виїздом 350 zł.',
    },
    services: {
      sectionLabel: '02 / ПРАЙС-ЛИСТ',
      title: 'Послуги та ціни',
      subtitle:
        'Чіткі ціни без прихованих доплат. Підготовка шкіри та індивідуальний підбір відтінків входять у вартість кожного макіяжу.',
      min: 'хв',
      selectBtn: 'Обрати послугу',
      selectedBtn: 'Обрано для запису',
      featuredBadge: 'Популярно',
      onLocationBadge: 'Виїзд',
      previewLabel: 'Референс образу',
    },
    gallery: {
      sectionLabel: '03 / ПОРТФОЛІО',
      title: 'Реальні серії робіт',
      subtitle:
        'Шість реальних студійних зйомок без важкої ретуші. Наведіть на картку, щоб побачити другий кадр, або відкрийте серію повністю.',
      filtersAria: 'Фільтри портфоліо',
      filters: {
        all: 'Усі серії',
        classic: 'Класика і стрілки',
        evening: 'Вечірні',
        editorial: 'Фото та комерція',
        day: 'Денний і ліфтинг',
      },
      bookLook: 'Записатися на цей образ',
      close: 'Закрити',
      prevLook: 'Попередній кадр',
      nextLook: 'Наступний кадр',
      paletteLabel: 'Палітра (натисніть, щоб скопіювати HEX)',
      framesWord: 'кадри',
      copiedToast: 'Колір скопійовано:',
      hoverHint: 'Відкрити серію',
      seriesLabel: 'Серія',
    },
    booking: {
      sectionLabel: '04 / ОНЛАЙН-ЗАПИС',
      title: 'Записатися на візит',
      subtitle:
        'Оберіть послугу, дату та зручну годину. Прийом у STUDIO048, вул. Mikołowska 9, Катовіце (або виїзд на вашу локацію).',
      hoursPrefix: 'Графік роботи:',
      liveLabel: 'Актуальні вікна',
      stepService: '1. Оберіть послугу',
      stepDateTime: '2. Дата та час',
      stepDetails: '3. Контактні дані',
      prevMonth: 'Попередній місяць',
      nextMonth: 'Наступний місяць',
      availableSlots: 'Вільний час на',
      legendAvailable: 'Вільно',
      legendFew: 'Мало місць',
      legendFull: 'Зайнято',
      noSlots: 'На цей день вільного часу немає. Оберіть іншу дату.',
      namePlaceholder: "Ім'я та прізвище",
      emailPlaceholder: 'Email для підтвердження',
      phonePlaceholder: 'Телефон (+48...)',
      notesPlaceholder: 'Побажання, тип шкіри або адреса для виїзду (необов’язково)',
      summaryTitle: 'Деталі запису',
      summaryService: 'Послуга',
      summaryDate: 'Дата',
      summaryTime: 'Час',
      summaryDuration: 'Тривалість',
      summaryTotal: 'Вартість',
      notSelected: 'Не обрано',
      submitBtn: 'Підтвердити запис',
      validationName: "Будь ласка, введіть ваше ім'я",
      validationEmail: 'Введіть коректну email-адресу',
      validationPhone: 'Введіть коректний номер телефону',
      validationSlot: 'Оберіть дату та вільний час',
      bookingError: 'Не вдалося створити запис. Спробуйте ще раз.',
      successTitle: 'Ваш запис підтверджено',
      successSubtitle: 'Збережіть код бронювання — усі деталі вашого візиту нижче:',
      inviteBrand: 'PODLENSKIH · ВІЗАЖИСТ',
      bookingCode: 'Код запису',
      studioAddress: 'STUDIO048 (Barbershop & Hair Studio), Mikołowska 9, 40-067 Katowice',
      addToCalendar: 'Додати в календар (.ics)',
      bookAnother: 'Записатися ще раз',
      myBookingsTitle: 'Ваші активні записи',
      myBookingsEmpty: 'У вас поки що немає активних записів.',
      cancelBooking: 'Скасувати запис',
      cancelledToast: 'Запис скасовано, час знову вільний',
      createdToast: 'Запис успішно створено!',
      closeDrawerAria: 'Закрити список записів',
    },
    reviews: {
      sectionLabel: '05 / ВІДГУКИ',
      title: 'Відгуки клієнток',
      basedOn: 'на основі',
      reviewsWord: 'відгуків',
      formTitle: 'Залишити відгук',
      ratingAria: 'Оцінка від 1 до 5',
      starWord: 'зірок',
      namePlaceholder: "Ваше ім'я",
      textPlaceholder: 'Поділіться враженнями від макіяжу...',
      submitBtn: 'Опублікувати відгук',
      validationError: "Будь ласка, заповніть ім'я та текст відгуку",
      addedToast: 'Дякуємо! Ваш відгук додано',
      defaultTag: 'Клієнтка візажиста',
    },
    contact: {
      eyebrow: 'МЕЙКАП АРТИСТ · КАТОВІЦЕ',
      title: 'Контакти',
      subtitle: 'Анна — візажист у центрі Катовіце',
      salonTitle: 'STUDIO048 (Barbershop & Hair Studio)',
      salonAddressLine1: 'STUDIO048, вул. Mikołowska 9',
      salonAddressLine2: '40-067 Katowice, Poland',
      salonNote: 'Сучасний барбершоп і перукарський салон у центрі Катовіце.',
      hours: 'Пн–Нд · 08:00 — 20:00',
      scriptNote: 'Лише за попереднім записом',
      smallNote1: 'Прийом ведеться за бронюванням.',
      smallNote2: 'Можливий виїзд по Катовіце та околицях.',
      mapBadgeTitle: 'STUDIO048',
      mapBadgeSub: 'Mikołowska 9 · За записом',
      openMaps: 'Відкрити в Google Maps',
      iframeTitle: 'PODLENSKIH — STUDIO048, Mikołowska 9, Katowice',
      footerLine: 'PODLENSKIH · ВІЗАЖИСТ · КАТОВІЦЕ',
      messengerHint: 'WhatsApp і Telegram відкриються з готовим текстом, а для Instagram повідомлення автоматично скопіюється.',
      instagramCopiedToast: 'Текст для Instagram скопійовано — просто вставте (Ctrl+V) у чат!',
      instagramCopyFallbackToast: 'Відкриваю Instagram Direct для @a.podlenskih.mua',
      sendToInstagram: 'Написати в Instagram',
      sendToWhatsapp: 'WhatsApp',
      sendToTelegram: 'Telegram',
      notifyArtistLabel: 'Надіслати деталі запису Анні:',
    },
    faq: {
      sectionLabel: 'ПІДГОТОВКА ТА ПИТАННЯ',
      title: 'Важливо перед візитом',
      subtitle: 'Короткі відповіді на найчастіші питання клієнток у Катовіце.',
      items: [
        {
          q: 'Як підготувати шкіру перед макіяжем?',
          a: 'Приходьте з чистою шкірою без щільного крему з SPF чи залишків макіяжу. Увечері напередодні достатньо легкого зволоження — усю підготовку перед тоном я зроблю на місці.',
        },
        {
          q: 'Скільки тримається макіяж і чи входять вії?',
          a: 'Професійна підготовка шкіри та пошарова фіксація тримають образ до 16–18 годин. Пучкові вії під форму ваших очей включені у вартість класичного, вечірнього, фотографічного, весільного та виїзного макіяжу.',
        },
        {
          q: 'Коли краще робити пробний весільний макіяж?',
          a: 'Оптимально — за 3–6 тижнів до весілля. Так ми спокійно протестуємо відтінки під сукню, перевіримо стійкість протягом дня й за потреби скоригуємо деталі.',
        },
        {
          q: 'Як працює макіяж з виїздом (350 zł)?',
          a: 'Я приїжджаю з повним професійним кейсом і світлом у межах Катовіце та найближчих околиць. Вкажіть адресу й бажаний час у полі коментаря під час запису — я підтверджу деталі логістики.',
        },
        {
          q: 'Де саме проходить прийом у центрі Катовіце?',
          a: 'У сучасному салоні STUDIO048 (Barbershop & Hair Studio) за адресою ul. Mikołowska 9, 40-067 Katowice — за 5–7 хвилин пішки від вокзалу Dworzec PKP та Galeria Katowicka.',
        },
      ],
    },
    quickBook: {
      label: 'Обрана послуга',
      cta: 'Обрати час',
    },
    marquee: [
      'ВІЗАЖИСТ ANNA PODLENSKIH',
      'ДЕННИЙ МАКІЯЖ · 180 ZŁ',
      'RED LIPS & EYELINER · 200 ZŁ',
      'ВЕЧІРНІЙ МАКІЯЖ · 210 ZŁ',
      'ФОТО / КОМЕРЦІЯ · 210 ZŁ',
      'ВЕСІЛЬНИЙ МАКІЯЖ · 220 ZŁ',
      'ПРОБНИЙ ВЕСІЛЬНИЙ · 200 ZŁ',
      'З ВИЇЗДОМ · 350 ZŁ',
      'STUDIO048 · MIKOŁOWSKA 9',
    ],
    months: [
      'Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень',
      'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень',
    ],
    weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'],
  },
  pl: {
    nav: {
      home: 'Start',
      about: 'O mnie',
      services: 'Usługi',
      gallery: 'Portfolio',
      booking: 'Rezerwacja',
      reviews: 'Opinie',
      contact: 'Kontakt',
      myBookings: 'Moje wizyty',
      admin: 'Panel wizażystki',
      primaryAria: 'Nawigacja główna',
      languageAria: 'Wybór języka',
      toggleThemeAria: 'Zmień motyw',
      openMenuAria: 'Otwórz menu',
      closeMenuAria: 'Zamknij menu',
      logoAria: 'PODLENSKIH — Wizażystka Anna Podlenskih',
    },
    hero: {
      eyebrow: 'KATOWICE · STUDIO048 · MIKOŁOWSKA 9',
      kicker: 'WIZAŻYSTKA',
      script: 'Podkreślam Twoje naturalne piękno',
      tagline:
        'Makijaż Anny w centrum Katowic. Świadome przygotowanie cery, trwałe formuły i dopasowanie do Twoich rysów — od subtelnego makijażu dziennego po ślubny.',
      bookBtn: 'Zarezerwuj wizytę',
      galleryBtn: 'Zobacz prace',
      hoursLabel: 'Codziennie 08:00 — 20:00',
      durationLabel: '60–120 min',
      statusOnline: 'Rezerwacje online otwarte',
      statusLocal: 'Wyłącznie na zapisy',
      cardKicker: 'MAKEUP ARTIST',
      cardSub: '450+ zadowolonych klientek',
      floatingLabel: 'PORTFOLIO 2026',
      pickLookCta: 'Wybierz ten look',
      tags: ['Makijaż dzienny i wieczorowy', 'Makijaż ślubny', 'Sesje i komercja', 'Dojazd Katowice'],
    },
    process: {
      sectionLabel: 'PRZEBIEG WIZYTY',
      title: 'Cztery kroki do trwałego efektu',
      manifesto:
        'Dobry makijaż nie zaczyna się od podkładu, lecz od świadomego przygotowania skóry i zrozumienia światła.',
      steps: [
        {
          num: '01',
          title: 'Przygotowanie cery',
          desc: 'Oczyszczenie, nawilżenie i wyrównanie struktury skóry dopasowane do Twojego typu cery — bez ciężkiego efektu.',
        },
        {
          num: '02',
          title: 'Dobór palety',
          desc: 'Ustalamy inspiracje, odcień kreacji, rodzaj światła i intensywność makijażu, w której czujesz się najlepiej.',
        },
        {
          num: '03',
          title: 'Precyzyjna aplikacja',
          desc: 'Warstwowa praca kremowymi i suchymi formułami, miękkie modelowanie oraz kępki rzęs według życzenia.',
        },
        {
          num: '04',
          title: 'Utrwalenie i kontrola',
          desc: 'Sprawdzamy efekt w świetle dziennym i ciepłym, utrwalamy całość i przekazuję wskazówki na cały dzień.',
        },
      ],
    },
    about: {
      sectionLabel: '01 / O WIZAŻYSTCE',
      title: 'O mnie',
      p1: 'Jestem Anna Podlenskih — wizażystka w Katowicach. Makijaż nie ma Cię zmieniać, tylko podkreślać proporcje, świeżość skóry i naturalną pewność siebie.',
      p2: 'Wykonuję makijaż dzienny, klasyczny, okolicznościowy, ślubny oraz do sesji zdjęciowych i kampanii. Każdy zabieg zaczynam od pielęgnacyjnego przygotowania cery.',
      p3: 'Przyjmuję w nowoczesnym salonie STUDIO048 (Barbershop & Hair Studio) przy ul. Mikołowskiej 9 w centrum Katowic. Oferuję także dojazd na terenie Katowic i okolic.',
      script: 'Świeża cera, czyste linie i trwałość bez efektu maski',
      cta: 'Wybierz usługę i termin',
      badgeTitle: 'Anna Podlenskih',
      badgeSub: 'Wizażystka',
      portraitAlt: 'Anna Podlenskih — wizażystka w Katowicach',
      stats: [
        { value: '2', label: 'lata doświadczenia' },
        { value: '7', label: 'rodzajów makijażu' },
        { value: '100%', label: 'sprawdzone formuły' },
      ],
    },
    certificate: {
      sectionLabel: 'KWALIFIKACJE I SZKOLENIA',
      title: 'Potwierdzone umiejętności',
      subtitle: 'Regularne doskonalenie warsztatu gwarantuje precyzyjne techniki i trwały efekt na każdym typie cery.',
      courseTitle: 'Professional Makeup Course',
      labelAwarded: 'Wydano dla',
      labelAuthor: 'Autorka kursu',
      labelDate: 'Data wydania',
      viewBtn: 'Zobacz certyfikat w pełnym rozmiarze',
      colorTab: 'Zdjęcie kolorowe',
      bwTab: 'Wersja czarno-biała',
      closeAria: 'Zamknij podgląd certyfikatu',
      altColor: 'Certyfikat Anna Podlenskih — Professional Makeup Course (Kots Anastasiia, 10.04.2026)',
      altBw: 'Certyfikat Anna Podlenskih — zdjęcie czarno-białe',
      hoverHint: 'Powiększ',
    },
    seo: {
      title: 'PODLENSKIH — Anna Podlenskih | Wizażystka Katowice (STUDIO048)',
      description: 'Wizażystka w centrum Katowic — STUDIO048, ul. Mikołowska 9. Makijaż dzienny 180 zł, Red Lips 200 zł, okolicznościowy 210 zł, fotograficzny 210 zł, ślubny 220 zł, z dojazdem 350 zł.',
    },
    services: {
      sectionLabel: '02 / CENNIK',
      title: 'Usługi i cennik',
      subtitle:
        'Przejrzyste ceny bez ukrytych dopłat. Przygotowanie cery oraz indywidualny dobór odcieni są wliczone w każdy makijaż.',
      min: 'min',
      selectBtn: 'Wybierz usługę',
      selectedBtn: 'Wybrano do rezerwacji',
      featuredBadge: 'Bestseller',
      onLocationBadge: 'Z dojazdem',
      previewLabel: 'Podgląd stylu',
    },
    gallery: {
      sectionLabel: '03 / PORTFOLIO',
      title: 'Prawdziwe serie zdjęć',
      subtitle:
        'Sześć rzeczywistych sesji studyjnych bez ciężkiego retuszu. Najedź na kartę, aby zobaczyć drugi kadr, lub otwórz pełną serię.',
      filtersAria: 'Filtry portfolio',
      filters: {
        all: 'Wszystkie serie',
        classic: 'Klasyka i kreska',
        evening: 'Wieczorowe',
        editorial: 'Foto i komercja',
        day: 'Dzienny i lifting',
      },
      bookLook: 'Zarezerwuj ten makijaż',
      close: 'Zamknij',
      prevLook: 'Poprzedni kadr',
      nextLook: 'Następny kadr',
      paletteLabel: 'Paleta (kliknij, aby skopiować HEX)',
      framesWord: 'kadry',
      copiedToast: 'Skopiowano kolor:',
      hoverHint: 'Otwórz serię',
      seriesLabel: 'Seria',
    },
    booking: {
      sectionLabel: '04 / REZERWACJA ONLINE',
      title: 'Zarezerwuj wizytę',
      subtitle:
        'Wybierz usługę, termin oraz dogodną godzinę. Wizyty odbywają się w STUDIO048, ul. Mikołowska 9, Katowice (lub z dojazdem).',
      hoursPrefix: 'Godziny pracy:',
      liveLabel: 'Aktualne terminy',
      stepService: '1. Wybierz usługę',
      stepDateTime: '2. Data i godzina',
      stepDetails: '3. Twoje dane',
      prevMonth: 'Poprzedni miesiąc',
      nextMonth: 'Następny miesiąc',
      availableSlots: 'Wolne godziny na',
      legendAvailable: 'Wolne',
      legendFew: 'Mało miejsc',
      legendFull: 'Zajęte',
      noSlots: 'Brak wolnych terminów tego dnia. Wybierz inną datę.',
      namePlaceholder: 'Imię i nazwisko',
      emailPlaceholder: 'Adres email do potwierdzenia',
      phonePlaceholder: 'Numer telefonu (+48...)',
      notesPlaceholder: 'Uwagi, typ cery lub adres dojazdu (opcjonalnie)',
      summaryTitle: 'Podsumowanie wizyty',
      summaryService: 'Usługa',
      summaryDate: 'Data',
      summaryTime: 'Godzina',
      summaryDuration: 'Czas trwania',
      summaryTotal: 'Cena',
      notSelected: 'Nie wybrano',
      submitBtn: 'Potwierdź rezerwację',
      validationName: 'Proszę podać imię i nazwisko',
      validationEmail: 'Podaj poprawny adres email',
      validationPhone: 'Podaj poprawny numer telefonu',
      validationSlot: 'Wybierz datę i wolną godzinę',
      bookingError: 'Nie udało się utworzyć rezerwacji. Spróbuj ponownie.',
      successTitle: 'Twoja wizyta została potwierdzona',
      successSubtitle: 'Zachowaj kod rezerwacji — szczegóły wizyty znajdują się poniżej:',
      inviteBrand: 'PODLENSKIH · WIZAŻYSTKA',
      bookingCode: 'Kod rezerwacji',
      studioAddress: 'STUDIO048 (Barbershop & Hair Studio), Mikołowska 9, 40-067 Katowice',
      addToCalendar: 'Dodaj do kalendarza (.ics)',
      bookAnother: 'Zarezerwuj kolejną wizytę',
      myBookingsTitle: 'Twoje aktywne rezerwacje',
      myBookingsEmpty: 'Nie masz jeszcze aktywnych rezerwacji.',
      cancelBooking: 'Anuluj wizytę',
      cancelledToast: 'Rezerwacja anulowana, termin jest znów dostępny',
      createdToast: 'Rezerwacja została utworzona!',
      closeDrawerAria: 'Zamknij listę wizyt',
    },
    reviews: {
      sectionLabel: '05 / OPINIE',
      title: 'Opinie klientek',
      basedOn: 'na podstawie',
      reviewsWord: 'opinii',
      formTitle: 'Dodaj opinię',
      ratingAria: 'Ocena od 1 do 5',
      starWord: 'gwiazdek',
      namePlaceholder: 'Twoje imię',
      textPlaceholder: 'Opisz swoje wrażenia z wizyty...',
      submitBtn: 'Opublikuj opinię',
      validationError: 'Wypełnij imię oraz treść opinii',
      addedToast: 'Dziękujemy! Twoja opinia została dodana',
      defaultTag: 'Klientka wizażystki',
    },
    contact: {
      eyebrow: 'WIZAŻYSTKA · KATOWICE',
      title: 'Kontakt',
      subtitle: 'Anna — makijaż w centrum Katowic',
      salonTitle: 'STUDIO048 (Barbershop & Hair Studio)',
      salonAddressLine1: 'STUDIO048, ul. Mikołowska 9',
      salonAddressLine2: '40-067 Katowice, Polska',
      salonNote: 'Nowoczesny barbershop i salon fryzjerski w centrum Katowic.',
      hours: 'Pon–Nd · 08:00 — 20:00',
      scriptNote: 'Wyłącznie po wcześniejszej rezerwacji',
      smallNote1: 'Wizyty odbywają się na zapisy.',
      smallNote2: 'Możliwy dojazd na terenie Katowic i okolic.',
      mapBadgeTitle: 'STUDIO048',
      mapBadgeSub: 'Mikołowska 9 · Na zapisy',
      openMaps: 'Otwórz w Google Maps',
      iframeTitle: 'PODLENSKIH — STUDIO048, Mikołowska 9, Katowice',
      footerLine: 'PODLENSKIH · WIZAŻYSTKA · KATOWICE',
      messengerHint: 'WhatsApp i Telegram otworzą się z gotową wiadomością, a dla Instagrama tekst zostanie automatycznie skopiowany.',
      instagramCopiedToast: 'Tekst dla Instagrama skopiowany — po prostu wklej go w czacie!',
      instagramCopyFallbackToast: 'Otwieram Instagram Direct do @a.podlenskih.mua',
      sendToInstagram: 'Napisz na Instagramie',
      sendToWhatsapp: 'WhatsApp',
      sendToTelegram: 'Telegram',
      notifyArtistLabel: 'Wyślij szczegóły wizyty do Anny:',
    },
    faq: {
      sectionLabel: 'PRZYGOTOWANIE I PYTANIA',
      title: 'Warto wiedzieć przed wizytą',
      subtitle: 'Krótkie odpowiedzi na najczęstsze pytania klientek w Katowicach.',
      items: [
        {
          q: 'Jak przygotować skórę przed makijażem?',
          a: 'Przyjdź z oczyszczoną cerą bez ciężkiego kremu z SPF ani resztek makijażu. Wieczorem dzień wcześniej wystarczy lekkie nawilżenie — pełne przygotowanie wykonuję na miejscu.',
        },
        {
          q: 'Ile utrzymuje się makijaż i czy kępki rzęs są w cenie?',
          a: 'Pielęgnacja wstępna i warstwowe utrwalenie zapewniają trwałość do 16–18 godzin. Kępki rzęs dopasowane do oka są wliczone w makijaż klasyczny, okolicznościowy, fotograficzny, ślubny i z dojazdem.',
        },
        {
          q: 'Kiedy najlepiej zaplanować makijaż próbny ślubny?',
          a: 'Najlepiej 3–6 tygodni przed ślubem. Spokojnie przetestujemy odcienie pod suknię, sprawdzimy trwałość w ciągu dnia i dopracujemy każdy szczegół.',
        },
        {
          q: 'Jak wygląda makijaż z dojazdem (350 zł)?',
          a: 'Dojeżdżam z pełnym kufrem kosmetyków i oświetleniem na terenie Katowic i okolic. Wpisz adres oraz preferowaną godzinę w uwagach przy rezerwacji.',
        },
        {
          q: 'Gdzie dokładnie odbywają się wizyty w Katowicach?',
          a: 'W nowoczesnym salonie STUDIO048 (Barbershop & Hair Studio) przy ul. Mikołowskiej 9, 40-067 Katowice — 5–7 minut pieszo od Dworca PKP i Galerii Katowickiej.',
        },
      ],
    },
    quickBook: {
      label: 'Wybrana usługa',
      cta: 'Wybierz termin',
    },
    marquee: [
      'WIZAŻYSTKA ANNA PODLENSKIH',
      'MAKIJAŻ DZIENNY · 180 ZŁ',
      'RED LIPS & EYELINER · 200 ZŁ',
      'MAKIJAŻ OKOLICZNOŚCIOWY · 210 ZŁ',
      'FOTOGRAFICZNY / KOMERCYJNY · 210 ZŁ',
      'MAKIJAŻ ŚLUBNY · 220 ZŁ',
      'PRÓBNY ŚLUBNY · 200 ZŁ',
      'Z DOJAZDEM · 350 ZŁ',
      'STUDIO048 · MIKOŁOWSKA 9',
    ],
    months: [
      'Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec',
      'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień',
    ],
    weekdays: ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'],
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      gallery: 'Portfolio',
      booking: 'Booking',
      reviews: 'Reviews',
      contact: 'Contact',
      myBookings: 'My Visits',
      admin: 'Artist Admin',
      primaryAria: 'Primary navigation',
      languageAria: 'Language selector',
      toggleThemeAria: 'Toggle color theme',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
      logoAria: 'PODLENSKIH — Makeup Artist Anna Podlenskih',
    },
    hero: {
      eyebrow: 'KATOWICE · STUDIO048 · MIKOŁOWSKA 9',
      kicker: 'MAKEUP ARTIST',
      script: 'Enhancing your natural beauty',
      tagline:
        'Makeup by Anna in central Katowice. Thoughtful skin prep, long-wear textures, and looks tailored to your features — from soft daytime finishes to bridal glam.',
      bookBtn: 'Book Online',
      galleryBtn: 'View Portfolio',
      hoursLabel: 'Daily 08:00 — 20:00',
      durationLabel: '60–120 min',
      statusOnline: 'Online booking open',
      statusLocal: 'By appointment only',
      cardKicker: 'MAKEUP ARTIST',
      cardSub: '450+ happy clients',
      floatingLabel: 'PORTFOLIO 2026',
      pickLookCta: 'Choose this look',
      tags: ['Day & Evening', 'Bridal Makeup', 'Photo & Commercial', 'Katowice On-Location'],
    },
    process: {
      sectionLabel: 'THE SESSION',
      title: 'Four steps to a lasting look',
      manifesto:
        'Great makeup never starts with foundation — it starts with calm skin prep and understanding your light.',
      steps: [
        {
          num: '01',
          title: 'Skin Preparation',
          desc: 'Cleansing, targeted hydration, and balancing texture for your skin type so foundation stays seamless.',
        },
        {
          num: '02',
          title: 'Shade Direction',
          desc: 'Aligning on references, outfit tones, lighting, and the exact intensity where you feel most yourself.',
        },
        {
          num: '03',
          title: 'Layered Application',
          desc: 'Controlled layering of cream and powder textures, soft sculpting, and custom lash clusters if desired.',
        },
        {
          num: '04',
          title: 'Setting & Light Check',
          desc: 'Checking finish across daylight and warm light, locking longevity, and sharing simple touch-up notes.',
        },
      ],
    },
    about: {
      sectionLabel: '01 / ABOUT THE ARTIST',
      title: 'About Me',
      p1: 'I am Anna Podlenskih, a makeup artist based in Katowice. Makeup is never about masking your face — it is precise work with light, skin texture, and natural proportions.',
      p2: 'I specialize in daytime, classic, occasion, bridal, and commercial makeup. Every session begins with skin prep so your complexion stays fresh and luminous all day.',
      p3: 'Appointments take place inside STUDIO048 (Barbershop & Hair Studio) on Mikołowska 9 in central Katowice, with mobile service available across Katowice and nearby towns.',
      script: 'Real skin, clean lines, and all-day wear without heaviness',
      cta: 'Choose a service & date',
      badgeTitle: 'Anna Podlenskih',
      badgeSub: 'Makeup Artist',
      portraitAlt: 'Anna Podlenskih — Makeup Artist in Katowice',
      stats: [
        { value: '2', label: 'years of experience' },
        { value: '7', label: 'makeup services' },
        { value: '100%', label: 'curated pro kit' },
      ],
    },
    certificate: {
      sectionLabel: 'CREDENTIALS & EDUCATION',
      title: 'Certified Artistry',
      subtitle: 'Ongoing training ensures refined techniques, modern textures, and dependable wear across every skin type.',
      courseTitle: 'Professional Makeup Course',
      labelAwarded: 'Awarded to',
      labelAuthor: 'Course author',
      labelDate: 'Issue date',
      viewBtn: 'View full-size certificate',
      colorTab: 'Color photo',
      bwTab: 'B&W edition',
      closeAria: 'Close certificate viewer',
      altColor: 'Certificate awarded to Anna Podlenskih — Professional Makeup Course (Kots Anastasiia, 10.04.2026)',
      altBw: 'Certificate awarded to Anna Podlenskih — black and white photo',
      hoverHint: 'Enlarge',
    },
    seo: {
      title: 'PODLENSKIH — Anna Podlenskih | Makeup Artist Katowice (STUDIO048)',
      description: 'Makeup artist in central Katowice — STUDIO048, Mikołowska 9. Day 180 zł, Classic Red Lips 200 zł, Evening 210 zł, Photo 210 zł, Bridal 220 zł, On-Location 350 zł.',
    },
    services: {
      sectionLabel: '02 / MENU',
      title: 'Services & Pricing',
      subtitle:
        'Clear, upfront pricing with no hidden extras. Skin preparation and custom shade matching are included in every appointment.',
      min: 'min',
      selectBtn: 'Select Service',
      selectedBtn: 'Selected',
      featuredBadge: 'Most Requested',
      onLocationBadge: 'On-Location',
      previewLabel: 'Style Reference',
    },
    gallery: {
      sectionLabel: '03 / PORTFOLIO',
      title: 'Curated Photo Series',
      subtitle:
        'Six authentic studio shoots with zero heavy retouching. Hover any card to peek at frame two, or open the complete 3-frame series.',
      filtersAria: 'Portfolio filters',
      filters: {
        all: 'All Series',
        classic: 'Classic & Liner',
        evening: 'Evening',
        editorial: 'Photo & Commercial',
        day: 'Day & Lifting',
      },
      bookLook: 'Book This Look',
      close: 'Close',
      prevLook: 'Previous frame',
      nextLook: 'Next frame',
      paletteLabel: 'Palette (click to copy HEX)',
      framesWord: 'frames',
      copiedToast: 'Copied color:',
      hoverHint: 'Open series',
      seriesLabel: 'Series',
    },
    booking: {
      sectionLabel: '04 / ONLINE BOOKING',
      title: 'Book an Appointment',
      subtitle:
        'Select your service, preferred date, and time slot. Sessions take place at STUDIO048, Mikołowska 9, Katowice (or on location).',
      hoursPrefix: 'Working hours:',
      liveLabel: 'Live availability',
      stepService: '1. Select Service',
      stepDateTime: '2. Date & Time',
      stepDetails: '3. Your Details',
      prevMonth: 'Previous month',
      nextMonth: 'Next month',
      availableSlots: 'Available times for',
      legendAvailable: 'Available',
      legendFew: 'Limited',
      legendFull: 'Full',
      noSlots: 'No slots left on this date. Please pick another day.',
      namePlaceholder: 'Full name',
      emailPlaceholder: 'Confirmation email',
      phonePlaceholder: 'Phone number (+48...)',
      notesPlaceholder: 'Preferences, skin notes, or mobile address (optional)',
      summaryTitle: 'Booking Summary',
      summaryService: 'Service',
      summaryDate: 'Date',
      summaryTime: 'Time',
      summaryDuration: 'Duration',
      summaryTotal: 'Total',
      notSelected: 'Not selected',
      submitBtn: 'Confirm Booking',
      validationName: 'Please enter your full name',
      validationEmail: 'Please enter a valid email address',
      validationPhone: 'Please enter a valid phone number',
      validationSlot: 'Please select a date and time slot',
      bookingError: 'Could not complete your booking. Please try again.',
      successTitle: 'Your Booking is Confirmed',
      successSubtitle: 'Keep your booking code handy — appointment details are below:',
      inviteBrand: 'PODLENSKIH · MAKEUP ARTIST',
      bookingCode: 'Booking Code',
      studioAddress: 'STUDIO048 (Barbershop & Hair Studio), Mikołowska 9, 40-067 Katowice',
      addToCalendar: 'Add to Calendar (.ics)',
      bookAnother: 'Book Another Visit',
      myBookingsTitle: 'Your Active Bookings',
      myBookingsEmpty: 'You have no active bookings yet.',
      cancelBooking: 'Cancel Booking',
      cancelledToast: 'Booking cancelled, time slot released',
      createdToast: 'Booking confirmed!',
      closeDrawerAria: 'Close bookings drawer',
    },
    reviews: {
      sectionLabel: '05 / REVIEWS',
      title: 'Client Reviews',
      basedOn: 'based on',
      reviewsWord: 'reviews',
      formTitle: 'Leave a Review',
      ratingAria: 'Rating from 1 to 5',
      starWord: 'stars',
      namePlaceholder: 'Your name',
      textPlaceholder: 'Share your experience with Anna...',
      submitBtn: 'Publish Review',
      validationError: 'Please enter your name and review',
      addedToast: 'Thank you! Your review has been posted',
      defaultTag: 'Makeup Client',
    },
    contact: {
      eyebrow: 'MAKEUP ARTIST · KATOWICE',
      title: 'Contact',
      subtitle: 'Anna — Makeup Artist in central Katowice',
      salonTitle: 'STUDIO048 (Barbershop & Hair Studio)',
      salonAddressLine1: 'STUDIO048, Mikołowska 9',
      salonAddressLine2: '40-067 Katowice, Poland',
      salonNote: 'Modern barbershop and hair studio in the center of Katowice.',
      hours: 'Mon–Sun · 08:00 — 20:00',
      scriptNote: 'By appointment only',
      smallNote1: 'Advance booking required.',
      smallNote2: 'Mobile service available in Katowice and surroundings.',
      mapBadgeTitle: 'STUDIO048',
      mapBadgeSub: 'Mikołowska 9 · By Appointment',
      openMaps: 'Open in Google Maps',
      iframeTitle: 'PODLENSKIH — STUDIO048, Mikołowska 9, Katowice',
      footerLine: 'PODLENSKIH · MAKEUP ARTIST · KATOWICE',
      messengerHint: 'WhatsApp & Telegram open pre-filled; for Instagram the message is automatically copied to paste into DM.',
      instagramCopiedToast: 'Instagram message copied — just paste it into the chat!',
      instagramCopyFallbackToast: 'Opening Instagram Direct for @a.podlenskih.mua',
      sendToInstagram: 'Message on Instagram',
      sendToWhatsapp: 'WhatsApp',
      sendToTelegram: 'Telegram',
      notifyArtistLabel: 'Send booking details to Anna:',
    },
    faq: {
      sectionLabel: 'PREP & FAQ',
      title: 'Before Your Appointment',
      subtitle: 'Quick answers to the questions clients in Katowice ask most often.',
      items: [
        {
          q: 'How should I prep my skin beforehand?',
          a: 'Arrive with freshly cleansed skin free from heavy SPF or leftover makeup. A light moisturizer the night before is plenty — I handle all skin prep in the chair.',
        },
        {
          q: 'How long does the makeup last, and are lashes included?',
          a: 'Targeted prep and layered setting keep your look fresh for 16–18 hours. Custom lash clusters are included with Classic, Evening, Photo, Bridal, and On-Location appointments.',
        },
        {
          q: 'When should I schedule my bridal trial?',
          a: 'Ideally 3–6 weeks before your wedding day so we can test shades alongside your dress and lighting and adjust any fine details calmly.',
        },
        {
          q: 'How does On-Location Makeup (350 zł) work?',
          a: 'I travel with my complete pro kit and portable lighting across Katowice and surrounding towns. Add your venue address and target time in the booking notes.',
        },
        {
          q: 'Where in central Katowice are appointments held?',
          a: 'Inside STUDIO048 (Barbershop & Hair Studio) at Mikołowska 9, 40-067 Katowice — a 5–7 minute walk from Katowice Main Station and Galeria Katowicka.',
        },
      ],
    },
    quickBook: {
      label: 'Selected Service',
      cta: 'Pick a time',
    },
    marquee: [
      'MAKEUP ARTIST ANNA PODLENSKIH',
      'DAY MAKEUP · 180 ZŁ',
      'RED LIPS & EYELINER · 200 ZŁ',
      'EVENING / OCCASION · 210 ZŁ',
      'PHOTO / COMMERCIAL · 210 ZŁ',
      'BRIDAL MAKEUP · 220 ZŁ',
      'BRIDAL TRIAL · 200 ZŁ',
      'ON-LOCATION · 350 ZŁ',
      'STUDIO048 · MIKOŁOWSKA 9',
    ],
    months: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ],
    weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
  },
};
