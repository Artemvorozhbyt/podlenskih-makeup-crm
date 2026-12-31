export type Language = 'ua' | 'pl' | 'en';
export type Theme = 'dark' | 'light';
export type LookCategory = 'all' | 'classic' | 'evening' | 'editorial' | 'day';

export interface ServiceItem {
  id: number;
  category: Exclude<LookCategory, 'all'> | 'bridal';
  durationMin: number;
  pricePln: number;
  featured?: boolean;
  previewImage?: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  includes: Record<Language, string[]>;
}

export interface LookItem {
  id: string;
  code: string;
  image: string;
  frames: string[];
  category: Exclude<LookCategory, 'all'>;
  serviceId: number;
  featured?: boolean;
  title: Record<Language, string>;
  details: Record<Language, string>;
  mood: Record<Language, string>;
  palette: string[];
}

export interface SlotStatus {
  time: string;
  endTime: string;
  available: boolean;
  reason: 'available' | 'booked' | 'past' | string;
}

export interface DayAvailability {
  date: string;
  serviceId: number;
  durationMinutes: number;
  workStart: string;
  workEnd: string;
  availableCount: number;
  slots: SlotStatus[];
  availableTimes: string[];
}

export interface MonthDaySummary {
  availableCount: number;
  status: 'available' | 'few' | 'full' | 'past' | string;
}

export interface MonthAvailability {
  year: number;
  month: number;
  serviceId: number;
  durationMinutes: number;
  days: Record<string, MonthDaySummary>;
}

export interface BookingRecord {
  id: string;
  serverId?: number;
  clientId?: number | null;
  code: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
  serviceId: number;
  serviceTitle?: Record<Language, string>;
  date: string;
  time: string;
  endTime?: string;
  durationMin?: number;
  totalPricePln?: number;
  status?: string;
  createdAt: string;
  updatedAt?: string | null;
}

export interface ReviewItem {
  id: string;
  serverId?: number;
  name: string;
  rating: number;
  text: string;
  serviceTag: Record<Language, string>;
  date: string;
  isApproved?: boolean;
}

export interface ClientNote {
  id: number;
  clientId: number;
  authorUsername: string;
  content: string;
  createdAtUtc: string;
  updatedAtUtc?: string | null;
}

export interface ClientSummary {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  skinType?: string | null;
  allergies?: string | null;
  preferences?: string | null;
  tags?: string | null;
  source: string;
  totalVisits: number;
  completedVisits: number;
  cancelledVisits: number;
  totalSpentPln: number;
  notesCount: number;
  lastVisitDate?: string | null;
  nextVisitDate?: string | null;
  createdAtUtc: string;
}

export interface ClientDetail {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  skinType?: string | null;
  allergies?: string | null;
  preferences?: string | null;
  tags?: string | null;
  source: string;
  totalVisits: number;
  completedVisits: number;
  cancelledVisits: number;
  totalSpentPln: number;
  lastVisitDate?: string | null;
  nextVisitDate?: string | null;
  createdAtUtc: string;
  updatedAtUtc?: string | null;
  bookings: BookingRecord[];
  notes: ClientNote[];
}

export interface ServiceStatItem {
  serviceId: number;
  title: Record<Language, string>;
  bookingsCount: number;
  revenuePln: number;
}

export interface CrmOverview {
  totalClients: number;
  repeatClients: number;
  totalBookings: number;
  upcomingBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  revenueCompletedPln: number;
  revenueExpectedPln: number;
  totalReviews: number;
  pendingReviews: number;
  averageRating: number;
  topServices: ServiceStatItem[];
  upcomingList: BookingRecord[];
}

export interface HealthInfo {
  status: string;
  studio: string;
  databaseProvider: string;
  databaseConnected: boolean;
  workHours: string;
  defaultDurationMinutes: number;
  slotStepMinutes: number;
  totalBookings: number;
  totalClients: number;
  totalReviews: number;
}
