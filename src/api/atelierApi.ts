import {
  BookingRecord,
  ClientDetail,
  ClientNote,
  ClientSummary,
  CrmOverview,
  DayAvailability,
  HealthInfo,
  MonthAvailability,
  ReviewItem,
  ServiceItem,
} from '../types';

const DEFAULT_API_BASE = import.meta.env.PROD
  ? 'https://podlenskih-crm-api-571817753069.europe-west1.run.app/api'
  : '/api';
const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || DEFAULT_API_BASE;

interface ApiBookingDto {
  id: number;
  code: string;
  serviceId: number;
  clientId?: number | null;
  serviceTitle: { ua: string; pl: string; en: string };
  date: string;
  time: string;
  endTime: string;
  durationMin: number;
  totalPricePln: number;
  name: string;
  email: string;
  phone: string;
  notes?: string | null;
  status: string;
  createdAtUtc: string;
  updatedAtUtc?: string | null;
}

interface ApiReviewDto {
  id: number;
  name: string;
  rating: number;
  text: string;
  serviceTag: { ua: string; pl: string; en: string };
  date: string;
  isApproved: boolean;
}

interface ApiReviewsSummaryDto {
  averageRating: number;
  totalCount: number;
  reviews: ApiReviewDto[];
}

interface ApiClientDetailDto extends Omit<ClientDetail, 'bookings'> {
  bookings: ApiBookingDto[];
}

interface ApiOverviewDto extends Omit<CrmOverview, 'upcomingList'> {
  upcomingList: ApiBookingDto[];
}

function mapBooking(dto: ApiBookingDto): BookingRecord {
  return {
    id: String(dto.id),
    serverId: dto.id,
    clientId: dto.clientId ?? null,
    code: dto.code,
    serviceId: dto.serviceId,
    serviceTitle: dto.serviceTitle,
    date: dto.date,
    time: dto.time,
    endTime: dto.endTime,
    durationMin: dto.durationMin,
    totalPricePln: dto.totalPricePln,
    name: dto.name,
    email: dto.email,
    phone: dto.phone,
    notes: dto.notes ?? undefined,
    status: dto.status,
    createdAt: dto.createdAtUtc,
    updatedAt: dto.updatedAtUtc ?? null,
  };
}

function mapReview(r: ApiReviewDto): ReviewItem {
  return {
    id: String(r.id),
    serverId: r.id,
    name: r.name,
    rating: r.rating,
    text: r.text,
    serviceTag: r.serviceTag,
    date: r.date,
    isApproved: r.isApproved,
  };
}

export class ApiConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiConflictError';
  }
}

export const atelierApi = {
  async checkHealth(): Promise<HealthInfo> {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) throw new Error('API unreachable');
    return res.json() as Promise<HealthInfo>;
  },

  async getServices(): Promise<ServiceItem[]> {
    const res = await fetch(`${API_BASE}/services`);
    if (!res.ok) throw new Error('Failed to load services');
    return res.json() as Promise<ServiceItem[]>;
  },

  async getDayAvailability(date: string, serviceId: number): Promise<DayAvailability> {
    const res = await fetch(
      `${API_BASE}/booking/available?date=${encodeURIComponent(date)}&serviceId=${serviceId}`
    );
    if (!res.ok) throw new Error('Failed to load available slots');
    return res.json() as Promise<DayAvailability>;
  },

  async getMonthAvailability(
    year: number,
    month: number,
    serviceId: number
  ): Promise<MonthAvailability> {
    const res = await fetch(
      `${API_BASE}/booking/month?year=${year}&month=${month}&serviceId=${serviceId}`
    );
    if (!res.ok) throw new Error('Failed to load monthly availability');
    return res.json() as Promise<MonthAvailability>;
  },

  async createBooking(payload: {
    serviceId: number;
    date: string;
    time: string;
    name: string;
    email: string;
    phone: string;
    notes?: string;
  }): Promise<BookingRecord> {
    const res = await fetch(`${API_BASE}/booking`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.status === 409) {
      const err = await res.json().catch(() => ({}));
      throw new ApiConflictError(err.error || 'Selected time slot is already booked.');
    }
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || err.title || 'Booking request failed');
    }
    return mapBooking((await res.json()) as ApiBookingDto);
  },

  async cancelByCode(code: string): Promise<void> {
    const res = await fetch(`${API_BASE}/booking/by-code/${encodeURIComponent(code)}`, {
      method: 'DELETE',
    });
    if (!res.ok && res.status !== 404) throw new Error('Cancellation failed');
  },

  async getReviews(): Promise<ReviewItem[]> {
    const res = await fetch(`${API_BASE}/reviews`);
    if (!res.ok) throw new Error('Failed to load reviews');
    const summary = (await res.json()) as ApiReviewsSummaryDto;
    return summary.reviews.map(mapReview);
  },

  async createReview(name: string, text: string, rating: number): Promise<ReviewItem> {
    const res = await fetch(`${API_BASE}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, text, rating }),
    });
    if (!res.ok) throw new Error('Failed to submit review');
    return mapReview((await res.json()) as ApiReviewDto);
  },

  /* ---------- ADMIN CRM ---------- */
  async adminLogin(
    username: string,
    password: string
  ): Promise<{ token: string; username: string; role: string }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error('Invalid credentials');
    return res.json();
  },

  async getCrmOverview(token: string): Promise<CrmOverview> {
    const res = await fetch(`${API_BASE}/clients/overview`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Unauthorized');
    const data = (await res.json()) as ApiOverviewDto;
    return {
      ...data,
      upcomingList: data.upcomingList.map(mapBooking),
    };
  },

  async getAdminBookings(
    token: string,
    params?: { status?: string; date?: string; search?: string }
  ): Promise<BookingRecord[]> {
    const q = new URLSearchParams();
    if (params?.status) q.set('status', params.status);
    if (params?.date) q.set('date', params.date);
    if (params?.search) q.set('search', params.search);
    const qs = q.toString();
    const res = await fetch(`${API_BASE}/booking${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Unauthorized');
    return ((await res.json()) as ApiBookingDto[]).map(mapBooking);
  },

  async updateBookingStatus(
    token: string,
    id: number,
    status: 'Confirmed' | 'Completed' | 'Cancelled'
  ): Promise<BookingRecord> {
    const res = await fetch(`${API_BASE}/booking/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error('Failed to update status');
    return mapBooking((await res.json()) as ApiBookingDto);
  },

  async updateBooking(
    token: string,
    id: number,
    payload: {
      date?: string;
      time?: string;
      notes?: string;
      status?: string;
      serviceId?: number;
    }
  ): Promise<BookingRecord> {
    const res = await fetch(`${API_BASE}/booking/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to update booking');
    return mapBooking((await res.json()) as ApiBookingDto);
  },

  async deleteBookingPermanent(token: string, id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/booking/${id}/permanent`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Failed to delete booking');
  },

  /* Clients CRM */
  async getClients(token: string, search?: string): Promise<ClientSummary[]> {
    const qs = search ? `?search=${encodeURIComponent(search)}` : '';
    const res = await fetch(`${API_BASE}/clients${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Unauthorized');
    return res.json() as Promise<ClientSummary[]>;
  },

  async getClientDetail(token: string, id: number): Promise<ClientDetail> {
    const res = await fetch(`${API_BASE}/clients/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Failed to load client');
    const data = (await res.json()) as ApiClientDetailDto;
    return {
      ...data,
      bookings: data.bookings.map(mapBooking),
    };
  },

  async createClient(
    token: string,
    payload: {
      fullName: string;
      phone: string;
      email: string;
      skinType?: string;
      allergies?: string;
      preferences?: string;
      tags?: string;
      source?: string;
    }
  ): Promise<ClientDetail> {
    const res = await fetch(`${API_BASE}/clients`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to create client');
    const data = (await res.json()) as ApiClientDetailDto;
    return { ...data, bookings: data.bookings.map(mapBooking) };
  },

  async updateClient(
    token: string,
    id: number,
    payload: {
      fullName: string;
      phone: string;
      email: string;
      skinType?: string;
      allergies?: string;
      preferences?: string;
      tags?: string;
      source?: string;
    }
  ): Promise<ClientDetail> {
    const res = await fetch(`${API_BASE}/clients/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to update client');
    const data = (await res.json()) as ApiClientDetailDto;
    return { ...data, bookings: data.bookings.map(mapBooking) };
  },

  async deleteClient(token: string, id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/clients/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Failed to delete client');
  },

  async addClientNote(token: string, clientId: number, content: string): Promise<ClientNote> {
    const res = await fetch(`${API_BASE}/clients/${clientId}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content }),
    });
    if (!res.ok) throw new Error('Failed to add note');
    return res.json() as Promise<ClientNote>;
  },

  async updateClientNote(
    token: string,
    clientId: number,
    noteId: number,
    content: string
  ): Promise<ClientNote> {
    const res = await fetch(`${API_BASE}/clients/${clientId}/notes/${noteId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content }),
    });
    if (!res.ok) throw new Error('Failed to update note');
    return res.json() as Promise<ClientNote>;
  },

  async deleteClientNote(token: string, clientId: number, noteId: number): Promise<void> {
    const res = await fetch(`${API_BASE}/clients/${clientId}/notes/${noteId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Failed to delete note');
  },

  /* Reviews moderation */
  async getAdminReviews(token: string): Promise<ReviewItem[]> {
    const res = await fetch(`${API_BASE}/reviews/admin`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Unauthorized');
    return ((await res.json()) as ApiReviewDto[]).map(mapReview);
  },

  async updateReview(
    token: string,
    id: number,
    payload: {
      name: string;
      rating: number;
      text: string;
      serviceTagUa?: string;
      serviceTagPl?: string;
      serviceTagEn?: string;
      isApproved: boolean;
    }
  ): Promise<ReviewItem> {
    const res = await fetch(`${API_BASE}/reviews/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to update review');
    return mapReview((await res.json()) as ApiReviewDto);
  },

  async deleteReview(token: string, id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/reviews/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Failed to delete review');
  },
};
