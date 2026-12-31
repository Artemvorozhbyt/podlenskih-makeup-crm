import React, { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { Language } from '../types';
import './PrivacyPolicyModal.css';

interface PrivacyPolicyModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

interface PolicySection {
  heading: string;
  body: string[];
}

const POLICY_COPY: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    updated: string;
    closeAria: string;
    closeBtn: string;
    sections: PolicySection[];
    note: string;
  }
> = {
  ua: {
    eyebrow: 'RODO · GDPR · ОСТАННЄ ОНОВЛЕННЯ 30.12.2026',
    title: 'Політика конфіденційності',
    updated: 'Регламент Європейського Парламенту і Ради (ЄС) 2016/679 (RODO)',
    closeAria: 'Закрити політику конфіденційності',
    closeBtn: 'Зрозуміло',
    sections: [
      {
        heading: '1. Адміністратор персональних даних',
        body: [
          'Адміністратором персональних даних є PODLENSKIH — Anna Podlenskih (візажист), яка приймає клієнтів за адресою: STUDIO048 (Barbershop & Hair Studio), ul. Mikołowska 9, 40-067 Katowice, Poland.',
          'Контакт із питань захисту даних: podlenskih440@gmail.com · +48 795 869 071.',
        ],
      },
      {
        heading: '2. Які дані ми збираємо',
        body: [
          'Під час онлайн-запису: ім’я (та прізвище за бажанням), адреса email, номер телефону, обрана послуга, дата/час візиту та необов’язковий коментар до запису.',
          'Під час залишення відгуку: ім’я, оцінка та текст відгуку.',
          'Під час ведення CRM (внутрішні нотатки майстра): добровільно надані клієнткою вподобання щодо макіяжу, особливості шкіри або чутливість до косметичних засобів — виключно для якісного та безпечного виконання послуги.',
        ],
      },
      {
        heading: '3. Мета та правові підстави обробки (ст. 6 RODO)',
        body: [
          'Оформлення, підтвердження та виконання запису на макіяж — ст. 6(1)(b) RODO (виконання договору / дії до його укладення).',
          'Контакт із клієнткою щодо деталей візиту, перенесення або скасування — ст. 6(1)(b) та (f) RODO.',
          'Публікація відгуків на сайті — ст. 6(1)(a) RODO (добровільна згода).',
          'Захист сервісу від спаму та несанкціонованого доступу (обмеження частоти запитів) — ст. 6(1)(f) RODO (законний інтерес адміністратора).',
          'Виконання податкових/бухгалтерських обов’язків (у передбачених законом випадках) — ст. 6(1)(c) RODO.',
        ],
      },
      {
        heading: '4. Строк зберігання даних',
        body: [
          'Дані записів та картки клієнтів зберігаються протягом періоду, необхідного для надання послуги, комунікації щодо повторних візитів і захисту від можливих претензій, або до моменту відкликання згоди / запиту на видалення.',
          'Опубліковані відгуки зберігаються до моменту їх видалення адміністратором або за запитом авторки.',
        ],
      },
      {
        heading: '5. Передача даних третім особам',
        body: [
          'Ми НЕ продаємо персональні дані і НЕ використовуємо рекламні трекери.',
          'Дані можуть оброблятися виключно технічними провайдерами, які забезпечують роботу сайту: хостинг фронтенду (Netlify), сервер API (Google Cloud Run — регіон ЄС europe-west1), хмарна база даних PostgreSQL (Neon — регіон ЄС eu-central-1) та, за наявності налаштованих сповіщень, захищений канал доставки заявки майстру (Telegram Bot API / SMTP Email).',
          'При переході за зовнішніми посиланнями (Google Maps, Instagram, WhatsApp, Telegram) діють політики конфіденційності відповідних платформ.',
        ],
      },
      {
        heading: '6. Ваші права згідно з RODO (ст. 15–21)',
        body: [
          'Ви маєте право на: доступ до своїх даних, їх виправлення, видалення («право бути забутим»), обмеження обробки, перенесення даних, заперечення проти обробки та відкликання згоди у будь-який момент.',
          'Щоб скористатися будь-яким із цих прав, напишіть на podlenskih440@gmail.com або зателефонуйте +48 795 869 071.',
          'Ви також маєте право подати скаргу до наглядового органу Польщі: Prezes Urzędu Ochrony Danych Osobowych (UODO), ul. Stawki 2, 00-193 Warszawa, https://uodo.gov.pl.',
        ],
      },
      {
        heading: '7. Cookies та LocalStorage',
        body: [
          'Сайт не використовує маркетингових або аналітичних cookie-файлів. Застосовується лише технічне сховище браузера (localStorage) для збереження обраної мови, теми оформлення (світла/темна) та вашого локального списку активних записів.',
        ],
      },
      {
        heading: '8. Захист даних',
        body: [
          'З’єднання захищені шифруванням HTTPS/TLS, паролі доступу до CRM зберігаються у вигляді PBKDF2-хешів, адмін-панель захищена JWT-авторизацією, а публічні форми — механізмом обмеження частоти запитів (Rate Limiting).',
        ],
      },
    ],
    note: 'Інформація носить довідковий характер відповідно до вимог RODO/GDPR. У разі реєстрації окремої господарської діяльності (JDG / NIP) реквізити адміністратора слід доповнити.',
  },
  pl: {
    eyebrow: 'RODO · GDPR · OSTATNIA AKTUALIZACJA 30.12.2026',
    title: 'Polityka prywatności',
    updated: 'Rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO)',
    closeAria: 'Zamknij politykę prywatności',
    closeBtn: 'Rozumiem',
    sections: [
      {
        heading: '1. Administrator danych osobowych',
        body: [
          'Administratorem danych osobowych jest PODLENSKIH — Anna Podlenskih (wizażystka), przyjmująca klientki pod adresem: STUDIO048 (Barbershop & Hair Studio), ul. Mikołowska 9, 40-067 Katowice, Polska.',
          'Kontakt w sprawach ochrony danych: podlenskih440@gmail.com · +48 795 869 071.',
        ],
      },
      {
        heading: '2. Zakres przetwarzanych danych',
        body: [
          'W ramach rezerwacji online: imię (opcjonalnie nazwisko), adres e-mail, numer telefonu, wybrana usługa, data/godzina wizyty oraz dobrowolna notatka do rezerwacji.',
          'W ramach opinii: imię, ocena oraz treść opinii.',
          'W ramach wewnętrznego CRM: informacje dobrowolnie przekazane przez klientkę (np. preferencje makijażowe, typ cery lub wrażliwość na kosmetyki) wyłącznie w celu bezpiecznego i dopasowanego wykonania usługi.',
        ],
      },
      {
        heading: '3. Cele i podstawy prawne przetwarzania (art. 6 RODO)',
        body: [
          'Realizacja i potwierdzenie rezerwacji wizyty — art. 6 ust. 1 lit. b RODO (niezbędność do wykonania umowy lub podjęcia działań przed jej zawarciem).',
          'Kontakt w sprawie szczegółów, zmiany lub odwołania wizyty — art. 6 ust. 1 lit. b oraz lit. f RODO.',
          'Publikacja opinii na stronie — art. 6 ust. 1 lit. a RODO (dobrowolna zgoda).',
          'Ochrona przed spamem i nadużyciami (ograniczanie liczby żądań) — art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora).',
          'Wypełnienie ewentualnych obowiązków podatkowych lub księgowych — art. 6 ust. 1 lit. c RODO.',
        ],
      },
      {
        heading: '4. Okres przechowywania danych',
        body: [
          'Dane z rezerwacji i kart klientek przechowywane są przez czas niezbędny do wykonania usługi, obsługi kolejnych wizyt oraz ochrony przed ewentualnymi roszczeniami, albo do momentu żądania ich usunięcia / wycofania zgody.',
          'Opinie opublikowane na stronie widnieją do czasu ich usunięcia przez administratora lub na wniosek autorki.',
        ],
      },
      {
        heading: '5. Odbiorcy danych',
        body: [
          'NIE sprzedajemy danych osobowych i NIE stosujemy zewnętrznych trackerów reklamowych.',
          'Dane mogą być powierzane wyłącznie dostawcom infrastruktury niezbędnej do działania serwisu: hosting strony (Netlify), serwer API (Google Cloud Run — region UE europe-west1), baza danych PostgreSQL (Neon — region UE eu-central-1) oraz opcjonalny kanał powiadomień o nowej rezerwacji dla wizażystki (Telegram Bot API / SMTP).',
          'Po kliknięciu linków zewnętrznych (Google Maps, Instagram, WhatsApp, Telegram) obowiązują polityki prywatności tych platform.',
        ],
      },
      {
        heading: '6. Prawa osoby, której dane dotyczą (art. 15–21 RODO)',
        body: [
          'Przysługuje Ci prawo do: dostępu do swoich danych, ich sprostowania, usunięcia („prawo do bycia zapomnianym”), ograniczenia przetwarzania, przenoszenia danych, wniesienia sprzeciwu oraz cofnięcia zgody w dowolnym momencie.',
          'Aby skorzystać z tych praw, napisz na podlenskih440@gmail.com lub zadzwoń pod +48 795 869 071.',
          'Przysługuje Ci także prawo wniesienia skargi do organu nadzorczego: Prezes Urzędu Ochrony Danych Osobowych (UODO), ul. Stawki 2, 00-193 Warszawa, https://uodo.gov.pl.',
        ],
      },
      {
        heading: '7. Pliki cookies i localStorage',
        body: [
          'Strona nie wykorzystuje reklamowych ani analitycznych plików cookies. Stosowane jest wyłącznie niezbędne techniczne localStorage przeglądarki do zapamiętania wybranego języka, motywu (jasny/ciemny) oraz Twojej lokalnej listy aktywnych rezerwacji.',
        ],
      },
      {
        heading: '8. Bezpieczeństwo danych',
        body: [
          'Połączenia są szyfrowane za pomocą HTTPS/TLS, hasła do panelu CRM przechowywane są w formie skrótów PBKDF2, dostęp do CRM zabezpiecza autoryzacja JWT, a formularze publiczne chroni limitowanie żądań (Rate Limiting).',
        ],
      },
    ],
    note: 'Dokument ma charakter informacyjny zgodny z RODO/GDPR. W przypadku prowadzenia zarejestrowanej działalności gospodarczej (JDG) należy dopisać dane rejestrowe (np. NIP).',
  },
  en: {
    eyebrow: 'GDPR · RODO · LAST UPDATED 30.12.2026',
    title: 'Privacy Policy',
    updated: 'EU General Data Protection Regulation (EU) 2016/679 (GDPR / RODO)',
    closeAria: 'Close privacy policy',
    closeBtn: 'Understood',
    sections: [
      {
        heading: '1. Data Controller',
        body: [
          'The Data Controller is PODLENSKIH — Anna Podlenskih (Makeup Artist), located at STUDIO048 (Barbershop & Hair Studio), ul. Mikołowska 9, 40-067 Katowice, Poland.',
          'Data protection contact: podlenskih440@gmail.com · +48 795 869 071.',
        ],
      },
      {
        heading: '2. Data We Collect',
        body: [
          'Online bookings: name (surname optional), email address, phone number, selected service, appointment date/time, and optional booking notes.',
          'Reviews: name, rating, and review text.',
          'Internal CRM notes: preferences, skin type, or cosmetic sensitivities voluntarily shared by the client solely to deliver a safe, tailored makeup service.',
        ],
      },
      {
        heading: '3. Purposes & Legal Basis (Art. 6 GDPR)',
        body: [
          'Scheduling and fulfilling your makeup booking — Art. 6(1)(b) GDPR (performance of a contract / pre-contractual steps).',
          'Communicating appointment details, rescheduling, or cancellations — Art. 6(1)(b) and (f) GDPR.',
          'Publishing client reviews on the website — Art. 6(1)(a) GDPR (consent).',
          'Security and anti-spam protection (rate limiting) — Art. 6(1)(f) GDPR (legitimate interest).',
          'Compliance with statutory tax/accounting obligations where applicable — Art. 6(1)(c) GDPR.',
        ],
      },
      {
        heading: '4. Data Retention',
        body: [
          'Booking and client CRM records are kept only for as long as needed to deliver services, handle future appointments or claims, or until deletion/consent withdrawal is requested.',
          'Published reviews remain visible until removed by the controller or upon the author’s request.',
        ],
      },
      {
        heading: '5. Data Recipients',
        body: [
          'We DO NOT sell personal data and DO NOT run advertising trackers.',
          'Data may be processed solely by infrastructure providers necessary to operate the site: frontend hosting (Netlify), API hosting (Google Cloud Run — EU region europe-west1), PostgreSQL database (Neon — EU region eu-central-1), and optional instant booking alerts for the artist (Telegram Bot API / SMTP).',
          'External links (Google Maps, Instagram, WhatsApp, Telegram) are governed by their respective privacy policies.',
        ],
      },
      {
        heading: '6. Your Rights Under GDPR / RODO (Art. 15–21)',
        body: [
          'You have the right to access, rectify, erase (“right to be forgotten”), restrict processing, port your data, object, and withdraw consent at any time.',
          'To exercise these rights, email podlenskih440@gmail.com or call +48 795 869 071.',
          'You may also lodge a complaint with the Polish supervisory authority: President of the Personal Data Protection Office (UODO), ul. Stawki 2, 00-193 Warsaw, https://uodo.gov.pl.',
        ],
      },
      {
        heading: '7. Cookies & LocalStorage',
        body: [
          'This website uses no marketing or analytics cookies. Strictly functional browser localStorage is used only to remember your language, theme (light/dark), and your own active bookings list.',
        ],
      },
      {
        heading: '8. Security',
        body: [
          'Connections use HTTPS/TLS encryption, CRM passwords are stored as PBKDF2 hashes, the admin panel requires JWT authentication, and public endpoints are protected by rate limiting.',
        ],
      },
    ],
    note: 'This notice is provided for GDPR/RODO compliance. If operating as a registered Polish business (JDG), add your business registration details (e.g., NIP).',
  },
};

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  open,
  lang,
  onClose,
}) => {
  const copy = POLICY_COPY[lang];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="rodo-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      onClick={onClose}
    >
      <div className="rodo-modal" onClick={(e) => e.stopPropagation()}>
        <div className="rodo-sticky-top">
          <div className="rodo-head">
            <div>
              <span className="section-eyebrow">
                <ShieldCheck size={12} strokeWidth={1.6} /> {copy.eyebrow}
              </span>
              <h3>{copy.title}</h3>
              <p className="rodo-sub">{copy.updated}</p>
            </div>
            <button
              type="button"
              className="icon-frame-btn"
              onClick={onClose}
              aria-label={copy.closeAria}
            >
              <X size={17} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div className="rodo-content">
          {copy.sections.map((section) => (
            <section key={section.heading} className="rodo-section">
              <h4>{section.heading}</h4>
              {section.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </section>
          ))}

          <p className="rodo-note">{copy.note}</p>

          <div className="rodo-actions">
            <button type="button" className="btn-primary" onClick={onClose}>
              {copy.closeBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
