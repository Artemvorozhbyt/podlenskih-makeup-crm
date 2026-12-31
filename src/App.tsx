import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BookingRecord, HealthInfo, Language, ReviewItem, ServiceItem, Theme } from './types';
import { INITIAL_REVIEWS, SERVICES as FALLBACK_SERVICES } from './data/atelierData';
import { translations } from './data/i18n';
import { atelierApi } from './api/atelierApi';
import { useScrollReveal } from './hooks/useReveal';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LuxuryMarquee } from './components/LuxuryMarquee';
import { About } from './components/About';
import { CertificateSection } from './components/CertificateSection';
import { ProcessSection } from './components/ProcessSection';
import { Services } from './components/Services';
import { Lookbook } from './components/Lookbook';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { BookingsDrawer } from './components/BookingsDrawer';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';

const AdminConsoleModal = lazy(() =>
  import('./components/AdminConsoleModal').then((m) => ({ default: m.AdminConsoleModal }))
);

function normalizePath(path: string): string {
  const trimmed = path.trim().replace(/\/+$/, '');
  if (!trimmed) return '/';
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

const RAW_ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH?.trim() ?? '';
const ADMIN_SECRET_PATH = RAW_ADMIN_PATH ? normalizePath(RAW_ADMIN_PATH) : null;

function isAdminRoute(pathname: string): boolean {
  if (!ADMIN_SECRET_PATH || ADMIN_SECRET_PATH === '/') return false;
  return normalizePath(pathname) === ADMIN_SECRET_PATH;
}

const STORAGE_BOOKINGS_KEY = 'podlenskih_bookings_v3';
const STORAGE_REVIEWS_KEY = 'podlenskih_reviews_v3';
const STORAGE_LANG_KEY = 'podlenskih_lang_v1';
const STORAGE_THEME_KEY = 'podlenskih_theme_v2';

function detectInitialLang(): Language {
  const saved = localStorage.getItem(STORAGE_LANG_KEY) as Language | null;
  if (saved && ['ua', 'pl', 'en'].includes(saved)) return saved;
  const nav = navigator.language.toLowerCase();
  if (nav.includes('pl')) return 'pl';
  if (nav.includes('en')) return 'en';
  return 'ua';
}

function detectInitialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_THEME_KEY) as Theme | null;
  if (saved === 'light' || saved === 'dark') return saved;
  return 'light'; // Luxury Nude (#F5F0EA) default
}

export function App() {
  const [lang, setLang] = useState<Language>(detectInitialLang);
  const [theme, setTheme] = useState<Theme>(detectInitialTheme);
  const [services, setServices] = useState<ServiceItem[]>(FALLBACK_SERVICES);
  const [selectedServiceId, setSelectedServiceId] = useState<number>(3);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(() => isAdminRoute(window.location.pathname));
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showQuickBar, setShowQuickBar] = useState(false);
  const [apiConnected, setApiConnected] = useState(false);
  const [health, setHealth] = useState<HealthInfo | null>(null);
  const [refreshSignal, setRefreshSignal] = useState(0);

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(
    null
  );

  useScrollReveal();

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKINGS_KEY);
      return raw ? (JSON.parse(raw) as BookingRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_REVIEWS_KEY);
      return raw ? (JSON.parse(raw) as ReviewItem[]) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) ?? services[0],
    [services, selectedServiceId]
  );

  // Connect to live C# ASP.NET Core API on startup
  useEffect(() => {
    let active = true;
    const initBackend = async () => {
      try {
        const h = await atelierApi.checkHealth();
        if (!active) return;
        setHealth(h);
        setApiConnected(true);

        const [apiServices, apiReviews] = await Promise.all([
          atelierApi.getServices(),
          atelierApi.getReviews(),
        ]);
        if (!active) return;
        if (apiServices.length > 0) setServices(apiServices);
        if (apiReviews.length > 0) setReviews(apiReviews);
      } catch {
        if (active) setApiConnected(false);
      }
    };
    initBackend();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'ua' ? 'uk' : lang;
    localStorage.setItem(STORAGE_LANG_KEY, lang);
    document.title = translations[lang].seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', translations[lang].seo.description);
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME_KEY, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F5F0EA' : '#292522');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, pct)));

      const bookingEl = document.getElementById('booking');
      const contactEl = document.getElementById('contact');
      let inBookingOrContact = false;
      if (bookingEl) {
        const rect = bookingEl.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.72 && rect.bottom > 180) {
          inBookingOrContact = true;
        }
      }
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          inBookingOrContact = true;
        }
      }
      setShowQuickBar(y > 600 && !inBookingOrContact);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hidden admin panel access via private URL path only
  useEffect(() => {
    const syncRoute = () => {
      setAdminOpen(isAdminRoute(window.location.pathname));
    };
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  useEffect(() => {
    const metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) return;
    metaRobots.setAttribute('content', adminOpen ? 'noindex, nofollow' : 'index, follow');
  }, [adminOpen]);

  const handleCloseAdmin = useCallback(() => {
    setAdminOpen(false);
    if (isAdminRoute(window.location.pathname)) {
      window.history.replaceState(null, '', '/');
    }
  }, []);

  const refreshPublicReviews = useCallback(async () => {
    try {
      const apiReviews = await atelierApi.getReviews();
      setReviews(apiReviews);
    } catch {
      // ignore if offline
    }
  }, []);

  const showToast = useCallback(
    (message: string, type: 'success' | 'error' = 'success') => {
      setToast({ message, type });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleBookingCreated = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
    setRefreshSignal((s) => s + 1);
  };

  const handleCancelBooking = async (booking: BookingRecord) => {
    if (apiConnected && booking.code) {
      try {
        await atelierApi.cancelByCode(booking.code);
      } catch {
        // Still update local list cleanly
      }
    }
    setBookings((prev) => prev.filter((b) => b.id !== booking.id));
    setRefreshSignal((s) => s + 1);
    showToast(translations[lang].booking.cancelledToast, 'success');
  };

  const handleAddReview = async (name: string, text: string, rating: number) => {
    if (apiConnected) {
      try {
        const created = await atelierApi.createReview(name, text, rating);
        setReviews((prev) => [created, ...prev]);
        return;
      } catch {
        // Fallback local save below
      }
    }
    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      name,
      rating,
      text,
      serviceTag: {
        ua: translations.ua.reviews.defaultTag,
        pl: translations.pl.reviews.defaultTag,
        en: translations.en.reviews.defaultTag,
      },
      date: new Date().toISOString().split('T')[0],
    };
    setReviews((prev) => [newRev, ...prev]);
  };

  const qb = translations[lang].quickBook;

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        bookingsCount={bookings.length}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main>
        <Hero
          lang={lang}
          apiConnected={apiConnected}
          onSelectService={setSelectedServiceId}
        />
        <LuxuryMarquee lang={lang} />
        <About lang={lang} />
        <CertificateSection lang={lang} />
        <ProcessSection lang={lang} />
        <Services
          lang={lang}
          services={services}
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
        />
        <Lookbook
          lang={lang}
          onBookLook={setSelectedServiceId}
          onShowToast={showToast}
        />
        <BookingSection
          lang={lang}
          services={services}
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          bookings={bookings}
          apiConnected={apiConnected}
          refreshSignal={refreshSignal}
          onBookingCreated={handleBookingCreated}
          onShowToast={showToast}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
        <FaqSection lang={lang} />
        <ReviewsSection
          lang={lang}
          reviews={reviews}
          onAddReview={handleAddReview}
          onShowToast={showToast}
        />
        <ContactSection
          lang={lang}
          selectedService={selectedService}
          onShowToast={showToast}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      {/* Sleek Editorial Quick-Book Bar */}
      <div
        className={`floating-book-bar ${showQuickBar ? 'is-visible' : ''}`}
        aria-hidden={!showQuickBar}
      >
        <div className="floating-book-bar__info">
          <span className="floating-book-bar__label">{qb.label}</span>
          <span className="floating-book-bar__service">
            {selectedService?.title[lang]} · {selectedService?.pricePln} zł
          </span>
        </div>
        <a href="#booking" className="floating-book-bar__cta" tabIndex={showQuickBar ? 0 : -1}>
          <span>{qb.cta}</span>
          <ArrowRight size={13} strokeWidth={1.6} />
        </a>
      </div>

      <BookingsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lang={lang}
        services={services}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
      />

      {adminOpen && (
        <Suspense fallback={null}>
          <AdminConsoleModal
            open={adminOpen}
            onClose={handleCloseAdmin}
            lang={lang}
            health={health}
            services={services}
            onShowToast={showToast}
            onBookingsMutated={() => setRefreshSignal((s) => s + 1)}
            onReviewsMutated={refreshPublicReviews}
          />
        </Suspense>
      )}

      <PrivacyPolicyModal
        open={privacyOpen}
        lang={lang}
        onClose={() => setPrivacyOpen(false)}
      />

      {toast && (
        <div
          className={`atelier-toast ${toast.type === 'error' ? 'is-error' : ''}`}
          role="status"
        >
          {toast.type === 'error' ? (
            <AlertCircle size={16} />
          ) : (
            <CheckCircle2 size={16} />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </>
  );
}

export default App;
