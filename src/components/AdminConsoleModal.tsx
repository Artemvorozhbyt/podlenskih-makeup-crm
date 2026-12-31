import React, { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  Calendar,
  Check,
  Database,
  Edit3,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  BookingRecord,
  ClientDetail,
  ClientNote,
  ClientSummary,
  CrmOverview,
  HealthInfo,
  Language,
  ReviewItem,
  ServiceItem,
} from '../types';
import { atelierApi } from '../api/atelierApi';
import './AdminConsoleModal.css';

interface AdminConsoleModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  health: HealthInfo | null;
  services: ServiceItem[];
  onShowToast: (msg: string, type?: 'success' | 'error') => void;
  onBookingsMutated: () => void;
  onReviewsMutated: () => void;
}

type CrmTab = 'overview' | 'bookings' | 'clients' | 'reviews';

const ADMIN_TOKEN_KEY = 'podlenskih_crm_jwt';

const CRM_COPY: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    dbConnected: string;
    dbOffline: string;
    logout: string;
    close: string;
    loginIntro: string;
    loginLabel: string;
    passwordLabel: string;
    loginBtn: string;
    loginOk: string;
    loginErr: string;
    sessionExp: string;
    tabs: Record<CrmTab, string>;
    refresh: string;
    searchBookings: string;
    searchClients: string;
    all: string;
    confirmed: string;
    completed: string;
    cancelled: string;
    kpiClients: string;
    kpiRepeat: string;
    kpiUpcoming: string;
    kpiRevenueDone: string;
    kpiRevenueExp: string;
    kpiRating: string;
    topServices: string;
    upcomingTitle: string;
    noUpcoming: string;
    noBookings: string;
    noClients: string;
    noReviews: string;
    addClient: string;
    save: string;
    cancel: string;
    edit: string;
    del: string;
    done: string;
    show: string;
    hide: string;
    hiddenBadge: string;
    publishedBadge: string;
    confirmDeleteBooking: string;
    confirmDeleteClient: string;
    confirmDeleteReview: string;
    confirmDeleteNote: string;
    profileTitle: string;
    fullName: string;
    phone: string;
    email: string;
    skinType: string;
    allergies: string;
    preferences: string;
    tags: string;
    source: string;
    notesTitle: string;
    notePlaceholder: string;
    addNote: string;
    noNotes: string;
    visitsHistory: string;
    visitsCount: string;
    totalSpent: string;
    lastVisit: string;
    nextVisit: string;
    backToList: string;
    editBookingTitle: string;
    serviceLabel: string;
    dateLabel: string;
    timeLabel: string;
    statusLabel: string;
    bookingNotesLabel: string;
    reviewAuthor: string;
    reviewText: string;
    reviewTag: string;
    reviewVisible: string;
    saved: string;
    deleted: string;
    errGeneric: string;
  }
> = {
  ua: {
    eyebrow: 'PODLENSKIH CRM',
    title: 'Панель управління клієнтами',
    dbConnected: 'PostgreSQL · Підключено',
    dbOffline: 'PostgreSQL · Немає з’єднання',
    logout: 'Вийти',
    close: 'Закрити',
    loginIntro: 'Увійдіть у CRM-систему для перегляду записів, карток клієнток та керування відгуками.',
    loginLabel: 'Логін',
    passwordLabel: 'Пароль',
    loginBtn: 'Увійти в CRM',
    loginOk: 'Успішний вхід у CRM',
    loginErr: 'Невірний логін або пароль',
    sessionExp: 'Сесія завершилась — увійдіть знову',
    tabs: {
      overview: 'Огляд',
      bookings: 'Записи',
      clients: 'Клієнти CRM',
      reviews: 'Відгуки',
    },
    refresh: 'Оновити',
    searchBookings: 'Пошук за кодом, ім’ям, телефоном...',
    searchClients: 'Пошук клієнтки (ім’я, телефон, теги, шкіра)...',
    all: 'Усі',
    confirmed: 'Підтверджено',
    completed: 'Завершено',
    cancelled: 'Скасовано',
    kpiClients: 'Усього клієнток',
    kpiRepeat: 'Повторні',
    kpiUpcoming: 'Майбутні візити',
    kpiRevenueDone: 'Виконано (PLN)',
    kpiRevenueExp: 'Очікується (PLN)',
    kpiRating: 'Рейтинг',
    topServices: 'Популярні послуги',
    upcomingTitle: 'Найближчі записи',
    noUpcoming: 'Немає запланованих візитів.',
    noBookings: 'Записів за цим фільтром немає.',
    noClients: 'Клієнток ще немає. Вони автоматично створюються з кожного онлайн-запису.',
    noReviews: 'Відгуків поки немає.',
    addClient: 'Нова клієнтка',
    save: 'Зберегти',
    cancel: 'Скасувати',
    edit: 'Редагувати',
    del: 'Видалити',
    done: 'Виконано',
    show: 'Показати',
    hide: 'Сховати',
    hiddenBadge: 'Приховано',
    publishedBadge: 'На сайті',
    confirmDeleteBooking: 'Видалити цей запис назавжди з PostgreSQL?',
    confirmDeleteClient: 'Видалити картку клієнтки та її CRM-нотатки? Історія записів залишиться.',
    confirmDeleteReview: 'Видалити цей відгук назавжди?',
    confirmDeleteNote: 'Видалити цю нотатку?',
    profileTitle: 'Профіль клієнтки',
    fullName: "Ім'я та прізвище",
    phone: 'Телефон',
    email: 'Email',
    skinType: 'Тип шкіри',
    allergies: 'Алергії / чутливість',
    preferences: 'Вподобання / відтінки',
    tags: 'Теги (через кому)',
    source: 'Джерело',
    notesTitle: 'Внутрішні CRM-коментарі майстра',
    notePlaceholder: 'Запишіть формулу тону, відтінок помади, побажання...',
    addNote: 'Додати коментар',
    noNotes: 'Нотаток про цю клієнтку ще немає.',
    visitsHistory: 'Історія візитів',
    visitsCount: 'Візитів',
    totalSpent: 'Витрачено',
    lastVisit: 'Останній',
    nextVisit: 'Наступний',
    backToList: 'До списку клієнток',
    editBookingTitle: 'Редагування запису',
    serviceLabel: 'Послуга',
    dateLabel: 'Дата',
    timeLabel: 'Час',
    statusLabel: 'Статус',
    bookingNotesLabel: 'Коментар до запису',
    reviewAuthor: 'Авторка',
    reviewText: 'Текст відгуку',
    reviewTag: 'Тег послуги',
    reviewVisible: 'Показувати на сайті',
    saved: 'Збережено в PostgreSQL',
    deleted: 'Видалено з PostgreSQL',
    errGeneric: 'Помилка виконання операції',
  },
  pl: {
    eyebrow: 'PODLENSKIH CRM',
    title: 'Panel zarządzania klientkami',
    dbConnected: 'PostgreSQL · Połączono',
    dbOffline: 'PostgreSQL · Brak połączenia',
    logout: 'Wyloguj',
    close: 'Zamknij',
    loginIntro: 'Zaloguj się do CRM, aby zarządzać rezerwacjami, kartami klientek i opiniami.',
    loginLabel: 'Login',
    passwordLabel: 'Hasło',
    loginBtn: 'Zaloguj do CRM',
    loginOk: 'Zalogowano do CRM',
    loginErr: 'Nieprawidłowy login lub hasło',
    sessionExp: 'Sesja wygasła — zaloguj się ponownie',
    tabs: {
      overview: 'Przegląd',
      bookings: 'Rezerwacje',
      clients: 'Klientki CRM',
      reviews: 'Opinie',
    },
    refresh: 'Odśwież',
    searchBookings: 'Szukaj po kodzie, imieniu, telefonie...',
    searchClients: 'Szukaj klientki (imię, tel., tagi, cera)...',
    all: 'Wszystkie',
    confirmed: 'Potwierdzona',
    completed: 'Zakończona',
    cancelled: 'Anulowana',
    kpiClients: 'Wszystkie klientki',
    kpiRepeat: 'Stałe klientki',
    kpiUpcoming: 'Nadchodzące',
    kpiRevenueDone: 'Zrealizowane (PLN)',
    kpiRevenueExp: 'Planowane (PLN)',
    kpiRating: 'Ocena',
    topServices: 'Najpopularniejsze usługi',
    upcomingTitle: 'Najbliższe wizyty',
    noUpcoming: 'Brak zaplanowanych wizyt.',
    noBookings: 'Brak rezerwacji dla tego filtra.',
    noClients: 'Brak klientek. Tworzą się automatycznie przy rezerwacji online.',
    noReviews: 'Brak opinii.',
    addClient: 'Nowa klientka',
    save: 'Zapisz',
    cancel: 'Anuluj',
    edit: 'Edytuj',
    del: 'Usuń',
    done: 'Zakończ',
    show: 'Pokaż',
    hide: 'Ukryj',
    hiddenBadge: 'Ukryta',
    publishedBadge: 'Opublikowana',
    confirmDeleteBooking: 'Usunąć tę rezerwację na stałe z PostgreSQL?',
    confirmDeleteClient: 'Usunąć kartę klientki i jej notatki? Historia wizyt pozostanie.',
    confirmDeleteReview: 'Usunąć tę opinię na stałe?',
    confirmDeleteNote: 'Usunąć tę notatkę?',
    profileTitle: 'Profil klientki',
    fullName: 'Imię i nazwisko',
    phone: 'Telefon',
    email: 'Email',
    skinType: 'Typ cery',
    allergies: 'Alergie / wrażliwość',
    preferences: 'Preferencje / odcienie',
    tags: 'Tagi (po przecinku)',
    source: 'Źródło',
    notesTitle: 'Wewnętrzne notatki CRM',
    notePlaceholder: 'Zapisz odcień podkładu, szminki, uwagi...',
    addNote: 'Dodaj notatkę',
    noNotes: 'Brak notatek dla tej klientki.',
    visitsHistory: 'Historia wizyt',
    visitsCount: 'Wizyt',
    totalSpent: 'Łącznie',
    lastVisit: 'Ostatnia',
    nextVisit: 'Następna',
    backToList: 'Powrót do listy',
    editBookingTitle: 'Edycja rezerwacji',
    serviceLabel: 'Usługa',
    dateLabel: 'Data',
    timeLabel: 'Godzina',
    statusLabel: 'Status',
    bookingNotesLabel: 'Notatka do wizyty',
    reviewAuthor: 'Autorka',
    reviewText: 'Treść opinii',
    reviewTag: 'Tag usługi',
    reviewVisible: 'Widoczna na stronie',
    saved: 'Zapisano w PostgreSQL',
    deleted: 'Usunięto z PostgreSQL',
    errGeneric: 'Wystąpił błąd',
  },
  en: {
    eyebrow: 'PODLENSKIH CRM',
    title: 'Client & Booking Console',
    dbConnected: 'PostgreSQL · Connected',
    dbOffline: 'PostgreSQL · Disconnected',
    logout: 'Sign Out',
    close: 'Close',
    loginIntro: 'Sign in to manage bookings, client dossiers, CRM notes, and review moderation.',
    loginLabel: 'Login',
    passwordLabel: 'Password',
    loginBtn: 'Sign In to CRM',
    loginOk: 'Signed in to CRM',
    loginErr: 'Invalid login or password',
    sessionExp: 'Session expired — please sign in again',
    tabs: {
      overview: 'Overview',
      bookings: 'Bookings',
      clients: 'Clients CRM',
      reviews: 'Reviews',
    },
    refresh: 'Refresh',
    searchBookings: 'Search code, name, phone...',
    searchClients: 'Search client (name, phone, tags, skin)...',
    all: 'All',
    confirmed: 'Confirmed',
    completed: 'Completed',
    cancelled: 'Cancelled',
    kpiClients: 'Total Clients',
    kpiRepeat: 'Repeat Clients',
    kpiUpcoming: 'Upcoming Visits',
    kpiRevenueDone: 'Completed (PLN)',
    kpiRevenueExp: 'Expected (PLN)',
    kpiRating: 'Rating',
    topServices: 'Popular Services',
    upcomingTitle: 'Upcoming Appointments',
    noUpcoming: 'No upcoming appointments.',
    noBookings: 'No bookings match this filter.',
    noClients: 'No clients yet. They are auto-created from every online booking.',
    noReviews: 'No reviews yet.',
    addClient: 'New Client',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    del: 'Delete',
    done: 'Complete',
    show: 'Publish',
    hide: 'Hide',
    hiddenBadge: 'Hidden',
    publishedBadge: 'Published',
    confirmDeleteBooking: 'Permanently delete this booking from PostgreSQL?',
    confirmDeleteClient: 'Delete this client profile and notes? Booking history will remain.',
    confirmDeleteReview: 'Permanently delete this review?',
    confirmDeleteNote: 'Delete this note?',
    profileTitle: 'Client Profile',
    fullName: 'Full Name',
    phone: 'Phone',
    email: 'Email',
    skinType: 'Skin Type',
    allergies: 'Allergies / Sensitivities',
    preferences: 'Preferences / Shades',
    tags: 'Tags (comma-separated)',
    source: 'Source',
    notesTitle: 'Private CRM Notes',
    notePlaceholder: 'Record foundation shade, lip tone, preferences...',
    addNote: 'Add Note',
    noNotes: 'No private notes yet.',
    visitsHistory: 'Visit History',
    visitsCount: 'Visits',
    totalSpent: 'Total Spent',
    lastVisit: 'Last',
    nextVisit: 'Next',
    backToList: 'Back to clients',
    editBookingTitle: 'Edit Booking',
    serviceLabel: 'Service',
    dateLabel: 'Date',
    timeLabel: 'Time',
    statusLabel: 'Status',
    bookingNotesLabel: 'Booking Notes',
    reviewAuthor: 'Author',
    reviewText: 'Review Text',
    reviewTag: 'Service Tag',
    reviewVisible: 'Visible on site',
    saved: 'Saved to PostgreSQL',
    deleted: 'Deleted from PostgreSQL',
    errGeneric: 'Operation failed',
  },
};

export const AdminConsoleModal: React.FC<AdminConsoleModalProps> = ({
  open,
  onClose,
  lang,
  health,
  services,
  onShowToast,
  onBookingsMutated,
  onReviewsMutated,
}) => {
  const t = CRM_COPY[lang];
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(ADMIN_TOKEN_KEY));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [tab, setTab] = useState<CrmTab>('overview');
  const [loading, setLoading] = useState(false);

  const [overview, setOverview] = useState<CrmOverview | null>(null);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState('');
  const [editingBooking, setEditingBooking] = useState<BookingRecord | null>(null);
  const [bookingForm, setBookingForm] = useState({
    serviceId: 1,
    date: '',
    time: '',
    status: 'Confirmed',
    notes: '',
  });

  const [clients, setClients] = useState<ClientSummary[]>([]);
  const [clientSearch, setClientSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState<ClientDetail | null>(null);
  const [creatingClient, setCreatingClient] = useState(false);
  const [clientForm, setClientForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    skinType: '',
    allergies: '',
    preferences: '',
    tags: '',
    source: '',
  });
  const [newNoteText, setNewNoteText] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [editingNoteText, setEditingNoteText] = useState('');

  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [editingReview, setEditingReview] = useState<ReviewItem | null>(null);
  const [reviewForm, setReviewForm] = useState({
    name: '',
    rating: 5,
    text: '',
    serviceTag: '',
    isApproved: true,
  });

  const formatStatus = (status?: string) => {
    const key = (status || '').toLowerCase();
    if (key === 'confirmed') return t.confirmed;
    if (key === 'completed') return t.completed;
    if (key === 'cancelled') return t.cancelled;
    return status || '';
  };

  const handleAuthFail = useCallback(() => {
    setToken(null);
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    onShowToast(t.sessionExp, 'error');
  }, [onShowToast, t.sessionExp]);

  const loadAllData = useCallback(
    async (jwt: string) => {
      setLoading(true);
      try {
        const [ov, bk, cl, rv] = await Promise.all([
          atelierApi.getCrmOverview(jwt),
          atelierApi.getAdminBookings(jwt, {
            status: bookingStatusFilter || undefined,
            search: bookingSearch || undefined,
          }),
          atelierApi.getClients(jwt, clientSearch || undefined),
          atelierApi.getAdminReviews(jwt),
        ]);
        setOverview(ov);
        setBookings(bk);
        setClients(cl);
        setReviews(rv);
      } catch (err) {
        if (err instanceof Error && err.message === 'Unauthorized') {
          handleAuthFail();
        } else {
          onShowToast(t.errGeneric, 'error');
        }
      } finally {
        setLoading(false);
      }
    },
    [bookingStatusFilter, bookingSearch, clientSearch, handleAuthFail, onShowToast, t.errGeneric]
  );

  useEffect(() => {
    if (open && token) {
      loadAllData(token);
    }
  }, [open, token, bookingStatusFilter]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await atelierApi.adminLogin(username, password);
      localStorage.setItem(ADMIN_TOKEN_KEY, res.token);
      setToken(res.token);
      setPassword('');
      onShowToast(t.loginOk, 'success');
    } catch {
      onShowToast(t.loginErr, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    setToken(null);
    setOverview(null);
    setBookings([]);
    setClients([]);
    setSelectedClient(null);
    setReviews([]);
  };

  const openClientDossier = async (id: number) => {
    if (!token) return;
    try {
      const detail = await atelierApi.getClientDetail(token, id);
      setSelectedClient(detail);
      setCreatingClient(false);
      setClientForm({
        fullName: detail.fullName,
        phone: detail.phone,
        email: detail.email,
        skinType: detail.skinType || '',
        allergies: detail.allergies || '',
        preferences: detail.preferences || '',
        tags: detail.tags || '',
        source: detail.source || '',
      });
      setTab('clients');
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const startCreateClient = () => {
    setSelectedClient(null);
    setCreatingClient(true);
    setClientForm({
      fullName: '',
      phone: '',
      email: '',
      skinType: '',
      allergies: '',
      preferences: '',
      tags: '',
      source: 'Instagram',
    });
  };

  const handleSaveClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      if (creatingClient) {
        const created = await atelierApi.createClient(token, clientForm);
        setCreatingClient(false);
        setSelectedClient(created);
      } else if (selectedClient) {
        const updated = await atelierApi.updateClient(token, selectedClient.id, clientForm);
        setSelectedClient(updated);
      }
      onShowToast(t.saved, 'success');
      await loadAllData(token);
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const handleDeleteClient = async (id: number) => {
    if (!token || !window.confirm(t.confirmDeleteClient)) return;
    try {
      await atelierApi.deleteClient(token, id);
      setSelectedClient(null);
      onShowToast(t.deleted, 'success');
      await loadAllData(token);
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !selectedClient || !newNoteText.trim()) return;
    try {
      const added = await atelierApi.addClientNote(token, selectedClient.id, newNoteText.trim());
      setSelectedClient((prev) => (prev ? { ...prev, notes: [added, ...prev.notes] } : prev));
      setNewNoteText('');
      onShowToast(t.saved, 'success');
      const cl = await atelierApi.getClients(token, clientSearch || undefined);
      setClients(cl);
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const handleSaveNote = async (note: ClientNote) => {
    if (!token || !selectedClient || !editingNoteText.trim()) return;
    try {
      const updated = await atelierApi.updateClientNote(
        token,
        selectedClient.id,
        note.id,
        editingNoteText.trim()
      );
      setSelectedClient((prev) =>
        prev
          ? { ...prev, notes: prev.notes.map((n) => (n.id === updated.id ? updated : n)) }
          : prev
      );
      setEditingNoteId(null);
      onShowToast(t.saved, 'success');
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const handleDeleteNote = async (noteId: number) => {
    if (!token || !selectedClient || !window.confirm(t.confirmDeleteNote)) return;
    try {
      await atelierApi.deleteClientNote(token, selectedClient.id, noteId);
      setSelectedClient((prev) =>
        prev ? { ...prev, notes: prev.notes.filter((n) => n.id !== noteId) } : prev
      );
      onShowToast(t.deleted, 'success');
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const startEditBooking = (b: BookingRecord) => {
    setEditingBooking(b);
    setBookingForm({
      serviceId: b.serviceId,
      date: b.date,
      time: b.time,
      status: b.status || 'Confirmed',
      notes: b.notes || '',
    });
  };

  const handleSaveBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !editingBooking?.serverId) return;
    try {
      await atelierApi.updateBooking(token, editingBooking.serverId, bookingForm);
      setEditingBooking(null);
      onShowToast(t.saved, 'success');
      await loadAllData(token);
      onBookingsMutated();
      if (selectedClient) {
        const fresh = await atelierApi.getClientDetail(token, selectedClient.id);
        setSelectedClient(fresh);
      }
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const handleQuickBookingStatus = async (
    b: BookingRecord,
    status: 'Confirmed' | 'Completed' | 'Cancelled'
  ) => {
    if (!token || !b.serverId) return;
    try {
      await atelierApi.updateBookingStatus(token, b.serverId, status);
      onShowToast(`${b.code}: ${formatStatus(status)}`, 'success');
      await loadAllData(token);
      onBookingsMutated();
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const handleDeleteBooking = async (b: BookingRecord) => {
    if (!token || !b.serverId || !window.confirm(t.confirmDeleteBooking)) return;
    try {
      await atelierApi.deleteBookingPermanent(token, b.serverId);
      onShowToast(t.deleted, 'success');
      await loadAllData(token);
      onBookingsMutated();
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const startEditReview = (r: ReviewItem) => {
    setEditingReview(r);
    setReviewForm({
      name: r.name,
      rating: r.rating,
      text: r.text,
      serviceTag: r.serviceTag[lang] || '',
      isApproved: r.isApproved !== false,
    });
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !editingReview?.serverId) return;
    try {
      await atelierApi.updateReview(token, editingReview.serverId, {
        name: reviewForm.name,
        rating: reviewForm.rating,
        text: reviewForm.text,
        serviceTagUa: lang === 'ua' ? reviewForm.serviceTag : editingReview.serviceTag.ua,
        serviceTagPl: lang === 'pl' ? reviewForm.serviceTag : editingReview.serviceTag.pl,
        serviceTagEn: lang === 'en' ? reviewForm.serviceTag : editingReview.serviceTag.en,
        isApproved: reviewForm.isApproved,
      });
      setEditingReview(null);
      onShowToast(t.saved, 'success');
      await loadAllData(token);
      onReviewsMutated();
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const handleToggleReviewVisibility = async (r: ReviewItem) => {
    if (!token || !r.serverId) return;
    try {
      await atelierApi.updateReview(token, r.serverId, {
        name: r.name,
        rating: r.rating,
        text: r.text,
        serviceTagUa: r.serviceTag.ua,
        serviceTagPl: r.serviceTag.pl,
        serviceTagEn: r.serviceTag.en,
        isApproved: !(r.isApproved !== false),
      });
      onShowToast(t.saved, 'success');
      await loadAllData(token);
      onReviewsMutated();
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  const handleDeleteReview = async (r: ReviewItem) => {
    if (!token || !r.serverId || !window.confirm(t.confirmDeleteReview)) return;
    try {
      await atelierApi.deleteReview(token, r.serverId);
      onShowToast(t.deleted, 'success');
      await loadAllData(token);
      onReviewsMutated();
    } catch {
      onShowToast(t.errGeneric, 'error');
    }
  };

  return (
    <div className="crm-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="crm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="crm-sticky-top">
          <header className="crm-head">
            <div>
              <span className="section-eyebrow">{t.eyebrow}</span>
              <h3>{t.title}</h3>
            </div>

            <div className="crm-head__actions">
              <span className={`crm-db-badge ${health?.databaseConnected ? 'is-ok' : 'is-off'}`}>
                <Database size={13} strokeWidth={1.6} />
                <span>{health?.databaseConnected ? t.dbConnected : t.dbOffline}</span>
              </span>

              {token && (
                <>
                  <button
                    type="button"
                    className="crm-btn"
                    onClick={() => loadAllData(token)}
                    disabled={loading}
                  >
                    <RefreshCw size={13} strokeWidth={1.6} />
                    <span>{t.refresh}</span>
                  </button>
                  <button type="button" className="crm-btn" onClick={handleLogout}>
                    <LogOut size={13} strokeWidth={1.6} />
                    <span>{t.logout}</span>
                  </button>
                </>
              )}

              <button type="button" className="icon-frame-btn" onClick={onClose} aria-label={t.close}>
                <X size={17} strokeWidth={1.6} />
              </button>
            </div>
          </header>

          {token && (
            <nav className="crm-tabs" role="tablist">
              {(
                [
                  { id: 'overview', icon: BarChart3, count: null },
                  { id: 'bookings', icon: Calendar, count: bookings.length },
                  { id: 'clients', icon: Users, count: clients.length },
                  { id: 'reviews', icon: MessageSquare, count: reviews.length },
                ] as const
              ).map(({ id, icon: Icon, count }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  className={`crm-tab ${tab === id ? 'is-active' : ''}`}
                  onClick={() => setTab(id)}
                >
                  <Icon size={14} strokeWidth={1.6} />
                  <span>{t.tabs[id]}</span>
                  {count !== null && <em className="crm-tab__count">{count}</em>}
                </button>
              ))}
            </nav>
          )}
        </div>

        {!token ? (
          <form className="crm-login" onSubmit={handleLogin}>
            <div className="crm-login__icon">
              <Lock size={22} strokeWidth={1.5} />
            </div>
            <p>{t.loginIntro}</p>
            <label>
              <span>{t.loginLabel}</span>
              <input
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </label>
            <label>
              <span>{t.passwordLabel}</span>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? '...' : t.loginBtn}
            </button>
          </form>
        ) : (
          <div className="crm-body">

            {/* ---------- OVERVIEW TAB ---------- */}
            {tab === 'overview' && overview && (
              <div className="crm-overview">
                <div className="crm-kpis">
                  <div className="crm-kpi">
                    <span>{t.kpiClients}</span>
                    <strong>{overview.totalClients}</strong>
                    <small>
                      {t.kpiRepeat}: {overview.repeatClients}
                    </small>
                  </div>
                  <div className="crm-kpi">
                    <span>{t.kpiUpcoming}</span>
                    <strong>{overview.upcomingBookings}</strong>
                    <small>
                      {t.completed}: {overview.completedBookings}
                    </small>
                  </div>
                  <div className="crm-kpi">
                    <span>{t.kpiRevenueDone}</span>
                    <strong>{overview.revenueCompletedPln} zł</strong>
                    <small>
                      {t.kpiRevenueExp}: {overview.revenueExpectedPln} zł
                    </small>
                  </div>
                  <div className="crm-kpi">
                    <span>{t.kpiRating}</span>
                    <strong>{overview.averageRating.toFixed(1)} ★</strong>
                    <small>
                      {overview.totalReviews} {t.tabs.reviews.toLowerCase()}
                    </small>
                  </div>
                </div>

                <div className="crm-overview-grid">
                  <div className="crm-panel">
                    <h4>{t.upcomingTitle}</h4>
                    {overview.upcomingList.length === 0 ? (
                      <p className="crm-empty">{t.noUpcoming}</p>
                    ) : (
                      <div className="crm-upcoming-list">
                        {overview.upcomingList.map((b) => (
                          <div key={b.id} className="crm-upcoming-item">
                            <div>
                              <strong>
                                {b.date} · {b.time}–{b.endTime}
                              </strong>
                              <div className="muted-sub">
                                {b.serviceTitle?.[lang]} · {b.totalPricePln} zł
                              </div>
                            </div>
                            <button
                              type="button"
                              className="crm-link-btn"
                              onClick={() => b.clientId && openClientDossier(b.clientId)}
                            >
                              {b.name} →
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="crm-panel">
                    <h4>{t.topServices}</h4>
                    {overview.topServices.length === 0 ? (
                      <p className="crm-empty">{t.noBookings}</p>
                    ) : (
                      <div className="crm-bars">
                        {overview.topServices.map((s) => {
                          const max = Math.max(...overview.topServices.map((x) => x.bookingsCount), 1);
                          return (
                            <div key={s.serviceId} className="crm-bar-row">
                              <div className="crm-bar-row__head">
                                <span>{s.title[lang]}</span>
                                <strong>
                                  {s.bookingsCount} · {s.revenuePln} zł
                                </strong>
                              </div>
                              <div className="crm-bar-track">
                                <div
                                  className="crm-bar-fill"
                                  style={{ width: `${(s.bookingsCount / max) * 100}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ---------- BOOKINGS TAB ---------- */}
            {tab === 'bookings' && (
              <div className="crm-section">
                <div className="crm-toolbar">
                  <div className="crm-search">
                    <Search size={14} strokeWidth={1.6} />
                    <input
                      type="text"
                      placeholder={t.searchBookings}
                      value={bookingSearch}
                      onChange={(e) => setBookingSearch(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && token && loadAllData(token)}
                    />
                  </div>
                  <div className="crm-filter-pills">
                    {[
                      { val: '', label: t.all },
                      { val: 'Confirmed', label: t.confirmed },
                      { val: 'Completed', label: t.completed },
                      { val: 'Cancelled', label: t.cancelled },
                    ].map((f) => (
                      <button
                        key={f.val}
                        type="button"
                        className={`crm-chip ${bookingStatusFilter === f.val ? 'is-active' : ''}`}
                        onClick={() => setBookingStatusFilter(f.val)}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {editingBooking && (
                  <form className="crm-editor" onSubmit={handleSaveBooking}>
                    <div className="crm-editor__head">
                      <h4>
                        {t.editBookingTitle}: {editingBooking.code} ({editingBooking.name})
                      </h4>
                      <button
                        type="button"
                        className="crm-btn"
                        onClick={() => setEditingBooking(null)}
                      >
                        {t.cancel}
                      </button>
                    </div>
                    <div className="crm-form-grid">
                      <label>
                        <span>{t.serviceLabel}</span>
                        <select
                          value={bookingForm.serviceId}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, serviceId: Number(e.target.value) })
                          }
                        >
                          {services.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.title[lang]} ({s.pricePln} zł)
                            </option>
                          ))}
                        </select>
                      </label>
                      <label>
                        <span>{t.dateLabel}</span>
                        <input
                          type="date"
                          value={bookingForm.date}
                          onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>{t.timeLabel}</span>
                        <input
                          type="time"
                          value={bookingForm.time}
                          onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>{t.statusLabel}</span>
                        <select
                          value={bookingForm.status}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, status: e.target.value })
                          }
                        >
                          <option value="Confirmed">{t.confirmed}</option>
                          <option value="Completed">{t.completed}</option>
                          <option value="Cancelled">{t.cancelled}</option>
                        </select>
                      </label>
                    </div>
                    <label className="crm-full-field">
                      <span>{t.bookingNotesLabel}</span>
                      <textarea
                        rows={2}
                        value={bookingForm.notes}
                        onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                      />
                    </label>
                    <button type="submit" className="btn-primary">
                      {t.save}
                    </button>
                  </form>
                )}

                <div className="crm-table-wrap">
                  {bookings.length === 0 ? (
                    <p className="crm-empty">{t.noBookings}</p>
                  ) : (
                    <table className="crm-table">
                      <thead>
                        <tr>
                          <th>Код</th>
                          <th>{t.dateLabel}</th>
                          <th>{t.serviceLabel}</th>
                          <th>{t.fullName}</th>
                          <th>{t.bookingNotesLabel}</th>
                          <th>{t.statusLabel}</th>
                          <th>Дії</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((b) => (
                          <tr key={b.id}>
                            <td className="crm-code">{b.code}</td>
                            <td>
                              <strong>{b.date}</strong>
                              <div className="muted-sub">
                                {b.time}–{b.endTime}
                              </div>
                            </td>
                            <td>
                              {b.serviceTitle?.[lang] ?? `#${b.serviceId}`}
                              <div className="muted-sub">{b.totalPricePln} zł</div>
                            </td>
                            <td>
                              {b.clientId ? (
                                <button
                                  type="button"
                                  className="crm-link-btn"
                                  onClick={() => openClientDossier(b.clientId!)}
                                >
                                  {b.name}
                                </button>
                              ) : (
                                <strong>{b.name}</strong>
                              )}
                              <div className="muted-sub">
                                {b.phone} · {b.email}
                              </div>
                            </td>
                            <td className="crm-notes-cell">{b.notes || '—'}</td>
                            <td>
                              <span className={`crm-status is-${(b.status || '').toLowerCase()}`}>
                                {formatStatus(b.status)}
                              </span>
                            </td>
                            <td>
                              <div className="crm-row-actions">
                                <button
                                  type="button"
                                  title={t.edit}
                                  onClick={() => startEditBooking(b)}
                                >
                                  <Edit3 size={13} />
                                </button>
                                {b.status !== 'Completed' && (
                                  <button
                                    type="button"
                                    title={t.done}
                                    onClick={() => handleQuickBookingStatus(b, 'Completed')}
                                  >
                                    <Check size={13} />
                                  </button>
                                )}
                                <button
                                  type="button"
                                  className="danger"
                                  title={t.del}
                                  onClick={() => handleDeleteBooking(b)}
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

            {/* ---------- CLIENTS CRM TAB ---------- */}
            {tab === 'clients' && (
              <div className="crm-section">
                {selectedClient || creatingClient ? (
                  <div className="crm-dossier">
                    <div className="crm-toolbar">
                      <button
                        type="button"
                        className="crm-btn"
                        onClick={() => {
                          setSelectedClient(null);
                          setCreatingClient(false);
                        }}
                      >
                        ← {t.backToList}
                      </button>
                      {selectedClient && (
                        <button
                          type="button"
                          className="crm-btn danger"
                          onClick={() => handleDeleteClient(selectedClient.id)}
                        >
                          <Trash2 size={13} />
                          <span>{t.del}</span>
                        </button>
                      )}
                    </div>

                    {selectedClient && (
                      <div className="crm-kpis crm-kpis--compact">
                        <div className="crm-kpi">
                          <span>{t.visitsCount}</span>
                          <strong>{selectedClient.totalVisits}</strong>
                        </div>
                        <div className="crm-kpi">
                          <span>{t.totalSpent}</span>
                          <strong>{selectedClient.totalSpentPln} zł</strong>
                        </div>
                        <div className="crm-kpi">
                          <span>{t.lastVisit}</span>
                          <strong>{selectedClient.lastVisitDate || '—'}</strong>
                        </div>
                        <div className="crm-kpi">
                          <span>{t.nextVisit}</span>
                          <strong>{selectedClient.nextVisitDate || '—'}</strong>
                        </div>
                      </div>
                    )}

                    <div className="crm-dossier-grid">
                      <form className="crm-panel" onSubmit={handleSaveClient}>
                        <h4>{creatingClient ? t.addClient : t.profileTitle}</h4>
                        <div className="crm-form-stack">
                          <label>
                            <span>{t.fullName}</span>
                            <input
                              type="text"
                              required
                              value={clientForm.fullName}
                              onChange={(e) =>
                                setClientForm({ ...clientForm, fullName: e.target.value })
                              }
                            />
                          </label>
                          <label>
                            <span>{t.phone}</span>
                            <input
                              type="tel"
                              required
                              value={clientForm.phone}
                              onChange={(e) =>
                                setClientForm({ ...clientForm, phone: e.target.value })
                              }
                            />
                          </label>
                          <label>
                            <span>{t.email}</span>
                            <input
                              type="email"
                              required
                              value={clientForm.email}
                              onChange={(e) =>
                                setClientForm({ ...clientForm, email: e.target.value })
                              }
                            />
                          </label>
                          <label>
                            <span>{t.skinType}</span>
                            <input
                              type="text"
                              placeholder="Комбінована, суха, чутлива..."
                              value={clientForm.skinType}
                              onChange={(e) =>
                                setClientForm({ ...clientForm, skinType: e.target.value })
                              }
                            />
                          </label>
                          <label>
                            <span>{t.allergies}</span>
                            <input
                              type="text"
                              value={clientForm.allergies}
                              onChange={(e) =>
                                setClientForm({ ...clientForm, allergies: e.target.value })
                              }
                            />
                          </label>
                          <label>
                            <span>{t.preferences}</span>
                            <textarea
                              rows={2}
                              value={clientForm.preferences}
                              onChange={(e) =>
                                setClientForm({ ...clientForm, preferences: e.target.value })
                              }
                            />
                          </label>
                          <div className="crm-form-two">
                            <label>
                              <span>{t.tags}</span>
                              <input
                                type="text"
                                placeholder="VIP, Наречена"
                                value={clientForm.tags}
                                onChange={(e) =>
                                  setClientForm({ ...clientForm, tags: e.target.value })
                                }
                              />
                            </label>
                            <label>
                              <span>{t.source}</span>
                              <input
                                type="text"
                                value={clientForm.source}
                                onChange={(e) =>
                                  setClientForm({ ...clientForm, source: e.target.value })
                                }
                              />
                            </label>
                          </div>
                          <button type="submit" className="btn-primary">
                            {t.save}
                          </button>
                        </div>
                      </form>

                      {selectedClient && (
                        <div className="crm-dossier-side">
                          {/* Private CRM Notes */}
                          <div className="crm-panel">
                            <h4>{t.notesTitle}</h4>
                            <form className="crm-note-add" onSubmit={handleAddNote}>
                              <textarea
                                rows={2}
                                placeholder={t.notePlaceholder}
                                value={newNoteText}
                                onChange={(e) => setNewNoteText(e.target.value)}
                              />
                              <button type="submit" className="btn-outline">
                                <Plus size={13} />
                                <span>{t.addNote}</span>
                              </button>
                            </form>

                            {selectedClient.notes.length === 0 ? (
                              <p className="crm-empty">{t.noNotes}</p>
                            ) : (
                              <div className="crm-notes-list">
                                {selectedClient.notes.map((n) => (
                                  <div key={n.id} className="crm-note-item">
                                    {editingNoteId === n.id ? (
                                      <div className="crm-note-edit">
                                        <textarea
                                          rows={2}
                                          value={editingNoteText}
                                          onChange={(e) => setEditingNoteText(e.target.value)}
                                        />
                                        <div className="crm-row-actions">
                                          <button
                                            type="button"
                                            onClick={() => handleSaveNote(n)}
                                          >
                                            {t.save}
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => setEditingNoteId(null)}
                                          >
                                            {t.cancel}
                                          </button>
                                        </div>
                                      </div>
                                    ) : (
                                      <>
                                        <p>{n.content}</p>
                                        <div className="crm-note-meta">
                                          <span>
                                            {n.authorUsername} ·{' '}
                                            {n.createdAtUtc.slice(0, 16).replace('T', ' ')}
                                          </span>
                                          <div className="crm-row-actions">
                                            <button
                                              type="button"
                                              onClick={() => {
                                                setEditingNoteId(n.id);
                                                setEditingNoteText(n.content);
                                              }}
                                            >
                                              <Edit3 size={12} />
                                            </button>
                                            <button
                                              type="button"
                                              className="danger"
                                              onClick={() => handleDeleteNote(n.id)}
                                            >
                                              <Trash2 size={12} />
                                            </button>
                                          </div>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Visit History */}
                          <div className="crm-panel">
                            <h4>{t.visitsHistory}</h4>
                            {selectedClient.bookings.length === 0 ? (
                              <p className="crm-empty">{t.noBookings}</p>
                            ) : (
                              <div className="crm-history-list">
                                {selectedClient.bookings.map((b) => (
                                  <div key={b.id} className="crm-history-item">
                                    <div>
                                      <strong>
                                        {b.date} · {b.time}–{b.endTime}
                                      </strong>
                                      <div className="muted-sub">
                                        {b.serviceTitle?.[lang]} · {b.totalPricePln} zł · {b.code}
                                      </div>
                                      {b.notes && <div className="crm-history-note">{b.notes}</div>}
                                    </div>
                                    <span
                                      className={`crm-status is-${(b.status || '').toLowerCase()}`}
                                    >
                                      {formatStatus(b.status)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="crm-toolbar">
                      <div className="crm-search">
                        <Search size={14} strokeWidth={1.6} />
                        <input
                          type="text"
                          placeholder={t.searchClients}
                          value={clientSearch}
                          onChange={(e) => setClientSearch(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && token && loadAllData(token)}
                        />
                      </div>
                      <button type="button" className="btn-primary crm-sm-btn" onClick={startCreateClient}>
                        <UserPlus size={14} />
                        <span>{t.addClient}</span>
                      </button>
                    </div>

                    <div className="crm-table-wrap">
                      {clients.length === 0 ? (
                        <p className="crm-empty">{t.noClients}</p>
                      ) : (
                        <table className="crm-table">
                          <thead>
                            <tr>
                              <th>{t.fullName}</th>
                              <th>{t.phone} / Email</th>
                              <th>{t.skinType} / {t.tags}</th>
                              <th>{t.visitsCount}</th>
                              <th>{t.totalSpent}</th>
                              <th>{t.nextVisit}</th>
                              <th>Дії</th>
                            </tr>
                          </thead>
                          <tbody>
                            {clients.map((c) => (
                              <tr key={c.id}>
                                <td>
                                  <button
                                    type="button"
                                    className="crm-link-btn"
                                    onClick={() => openClientDossier(c.id)}
                                  >
                                    {c.fullName}
                                  </button>
                                  <div className="muted-sub">
                                    {c.source} · {c.notesCount} нотат.
                                  </div>
                                </td>
                                <td>
                                  <div>{c.phone}</div>
                                  <div className="muted-sub">{c.email}</div>
                                </td>
                                <td>
                                  <div>{c.skinType || '—'}</div>
                                  {c.tags && <div className="crm-tag-line">{c.tags}</div>}
                                </td>
                                <td>
                                  <strong>{c.totalVisits}</strong>
                                  <div className="muted-sub">
                                    {t.completed}: {c.completedVisits}
                                  </div>
                                </td>
                                <td>
                                  <strong>{c.totalSpentPln} zł</strong>
                                </td>
                                <td>{c.nextVisitDate || c.lastVisitDate || '—'}</td>
                                <td>
                                  <div className="crm-row-actions">
                                    <button type="button" onClick={() => openClientDossier(c.id)}>
                                      <Edit3 size={13} />
                                    </button>
                                    <button
                                      type="button"
                                      className="danger"
                                      onClick={() => handleDeleteClient(c.id)}
                                    >
                                      <Trash2 size={13} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* ---------- REVIEWS MODERATION TAB ---------- */}
            {tab === 'reviews' && (
              <div className="crm-section">
                {editingReview && (
                  <form className="crm-editor" onSubmit={handleSaveReview}>
                    <div className="crm-editor__head">
                      <h4>{t.edit} — {editingReview.name}</h4>
                      <button
                        type="button"
                        className="crm-btn"
                        onClick={() => setEditingReview(null)}
                      >
                        {t.cancel}
                      </button>
                    </div>
                    <div className="crm-form-grid">
                      <label>
                        <span>{t.reviewAuthor}</span>
                        <input
                          type="text"
                          required
                          value={reviewForm.name}
                          onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>{t.reviewTag}</span>
                        <input
                          type="text"
                          value={reviewForm.serviceTag}
                          onChange={(e) =>
                            setReviewForm({ ...reviewForm, serviceTag: e.target.value })
                          }
                        />
                      </label>
                      <label>
                        <span>Рейтинг (1–5)</span>
                        <select
                          value={reviewForm.rating}
                          onChange={(e) =>
                            setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
                          }
                        >
                          {[5, 4, 3, 2, 1].map((n) => (
                            <option key={n} value={n}>
                              {n} ★
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="crm-checkbox">
                        <input
                          type="checkbox"
                          checked={reviewForm.isApproved}
                          onChange={(e) =>
                            setReviewForm({ ...reviewForm, isApproved: e.target.checked })
                          }
                        />
                        <span>{t.reviewVisible}</span>
                      </label>
                    </div>
                    <label className="crm-full-field">
                      <span>{t.reviewText}</span>
                      <textarea
                        rows={3}
                        required
                        value={reviewForm.text}
                        onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })}
                      />
                    </label>
                    <button type="submit" className="btn-primary">
                      {t.save}
                    </button>
                  </form>
                )}

                {reviews.length === 0 ? (
                  <p className="crm-empty">{t.noReviews}</p>
                ) : (
                  <div className="crm-reviews-list">
                    {reviews.map((r) => {
                      const visible = r.isApproved !== false;
                      return (
                        <article
                          key={r.id}
                          className={`crm-review-item ${visible ? '' : 'is-hidden'}`}
                        >
                          <div className="crm-review-item__head">
                            <div>
                              <strong>{r.name}</strong>
                              <span className="crm-review-stars">
                                {Array.from({ length: r.rating }).map((_, i) => (
                                  <Star key={i} size={12} fill="currentColor" />
                                ))}
                              </span>
                              <span className="crm-tag-line">{r.serviceTag[lang]}</span>
                            </div>
                            <span className={`crm-status ${visible ? 'is-completed' : 'is-cancelled'}`}>
                              {visible ? t.publishedBadge : t.hiddenBadge}
                            </span>
                          </div>
                          <p>“{r.text}”</p>
                          <div className="crm-review-item__foot">
                            <span className="muted-sub">{r.date}</span>
                            <div className="crm-row-actions">
                              <button type="button" onClick={() => startEditReview(r)}>
                                <Edit3 size={12} /> {t.edit}
                              </button>
                              <button type="button" onClick={() => handleToggleReviewVisibility(r)}>
                                {visible ? <EyeOff size={12} /> : <Eye size={12} />}{' '}
                                {visible ? t.hide : t.show}
                              </button>
                              <button
                                type="button"
                                className="danger"
                                onClick={() => handleDeleteReview(r)}
                              >
                                <Trash2 size={12} /> {t.del}
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
