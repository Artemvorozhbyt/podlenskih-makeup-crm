import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { BookingRecord, Language, MonthDaySummary, ServiceItem, SlotStatus } from '../types';
import { atelierApi, ApiConflictError } from '../api/atelierApi';
import { translations } from '../data/i18n';
import {
  buildBookingMessage,
  copyToClipboardSafe,
  getTelegramUrl,
  getWhatsAppUrl,
  INSTAGRAM_DM_URL,
} from '../utils/messengerLinks';
import './BookingSection.css';

interface BookingSectionProps {
  lang: Language;
  services: ServiceItem[];
  selectedServiceId: number;
  onSelectService: (id: number) => void;
  bookings: BookingRecord[];
  apiConnected: boolean;
  refreshSignal: number;
  onBookingCreated: (booking: BookingRecord) => void;
  onShowToast: (msg: string, type?: 'success' | 'error') => void;
  onOpenPrivacy: () => void;
}

const WORK_START_MIN = 8 * 60; // 08:00
const WORK_END_MIN = 20 * 60; // 20:00
const SLOT_STEP_MIN = 30;

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseHm(hm: string): number {
  const [h, m] = hm.split(':').map(Number);
  return h * 60 + m;
}

function formatHm(min: number): string {
  return `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
}

function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && aEnd > bStart;
}

function buildLocalDaySlots(
  isoDate: string,
  durationMin: number,
  localBookings: BookingRecord[]
): SlotStatus[] {
  const now = new Date();
  const todayIso = toIsoDate(now);
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const busy = localBookings
    .filter((b) => b.date === isoDate && b.status !== 'Cancelled')
    .map((b) => {
      const start = parseHm(b.time);
      const end = b.endTime ? parseHm(b.endTime) : start + (b.durationMin || 90);
      return { start, end };
    });

  const slots: SlotStatus[] = [];
  for (let start = WORK_START_MIN; start + durationMin <= WORK_END_MIN; start += SLOT_STEP_MIN) {
    const end = start + durationMin;
    let available = true;
    let reason: SlotStatus['reason'] = 'available';

    if (isoDate < todayIso || (isoDate === todayIso && start <= nowMin + 15)) {
      available = false;
      reason = 'past';
    } else if (busy.some((b) => overlaps(start, end, b.start, b.end))) {
      available = false;
      reason = 'booked';
    }

    slots.push({ time: formatHm(start), endTime: formatHm(end), available, reason });
  }
  return slots;
}

function downloadIcsInvitation(booking: BookingRecord, serviceName: string) {
  const dateCompact = booking.date.replace(/-/g, '');
  const startCompact = `${booking.time.replace(':', '')}00`;
  const endHm = booking.endTime || formatHm(parseHm(booking.time) + (booking.durationMin || 90));
  const endCompact = `${endHm.replace(':', '')}00`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//PODLENSKIH Makeup Artist//Booking//EN',
    'BEGIN:VEVENT',
    `UID:${booking.code}@podlenskih.beauty`,
    `SUMMARY:PODLENSKIH — ${serviceName}`,
    `DTSTART:${dateCompact}T${startCompact}`,
    `DTEND:${dateCompact}T${endCompact}`,
    'LOCATION:STUDIO048 (Barbershop & Hair Studio)\\, Mikołowska 9\\, 40-067 Katowice\\, Poland',
    `DESCRIPTION:Booking Code: ${booking.code} | Client: ${booking.name}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `PODLENSKIH-${booking.code}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  lang,
  services,
  selectedServiceId,
  onSelectService,
  bookings,
  apiConnected,
  refreshSignal,
  onBookingCreated,
  onShowToast,
  onOpenPrivacy,
}) => {
  const t = translations[lang].booking;
  const tServices = translations[lang].services;
  const months = translations[lang].months;
  const weekdays = translations[lang].weekdays;

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string>(toIsoDate(today));
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [slots, setSlots] = useState<SlotStatus[]>([]);
  const [monthMap, setMonthMap] = useState<Record<string, MonthDaySummary>>({});
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [rodoAccepted, setRodoAccepted] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) || services[0],
    [services, selectedServiceId]
  );

  // Fetch month availability
  useEffect(() => {
    if (!selectedService) return;
    let cancelled = false;

    const loadMonth = async () => {
      if (apiConnected) {
        try {
          const data = await atelierApi.getMonthAvailability(
            viewYear,
            viewMonth + 1,
            selectedService.id
          );
          if (!cancelled) setMonthMap(data.days);
          return;
        } catch {
          // fallback below
        }
      }

      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      const localMap: Record<string, MonthDaySummary> = {};
      for (let d = 1; d <= daysInMonth; d++) {
        const dt = new Date(viewYear, viewMonth, d);
        const iso = toIsoDate(dt);
        if (dt < today) {
          localMap[iso] = { availableCount: 0, status: 'past' };
        } else {
          const avail = buildLocalDaySlots(iso, selectedService.durationMin, bookings).filter(
            (s) => s.available
          ).length;
          localMap[iso] = {
            availableCount: avail,
            status: avail === 0 ? 'full' : avail <= 4 ? 'few' : 'available',
          };
        }
      }
      if (!cancelled) setMonthMap(localMap);
    };

    loadMonth();
    return () => {
      cancelled = true;
    };
  }, [apiConnected, viewYear, viewMonth, selectedService, bookings, refreshSignal, today]);

  // Fetch day slots (08:00 - 20:00, duration-aware)
  useEffect(() => {
    if (!selectedService || !selectedDate) return;
    let cancelled = false;

    const loadDay = async () => {
      setLoadingSlots(true);
      if (apiConnected) {
        try {
          const data = await atelierApi.getDayAvailability(selectedDate, selectedService.id);
          if (!cancelled) {
            setSlots(data.slots);
            setLoadingSlots(false);
          }
          return;
        } catch {
          // fallback below
        }
      }
      if (!cancelled) {
        setSlots(buildLocalDaySlots(selectedDate, selectedService.durationMin, bookings));
        setLoadingSlots(false);
      }
    };

    loadDay();
    return () => {
      cancelled = true;
    };
  }, [apiConnected, selectedDate, selectedService, bookings, refreshSignal]);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells: {
      day: number | null;
      iso?: string;
      status?: string;
      isPast?: boolean;
    }[] = [];

    for (let i = 0; i < startOffset; i++) cells.push({ day: null });
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(viewYear, viewMonth, d);
      const iso = toIsoDate(dt);
      const isPast = dt < today;
      const status = monthMap[iso]?.status ?? (isPast ? 'past' : 'available');
      cells.push({ day: d, iso, isPast, status });
    }
    return cells;
  }, [viewYear, viewMonth, today, monthMap]);

  const canGoPrevMonth =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else setViewMonth((m) => m - 1);
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else setViewMonth((m) => m + 1);
  };

  const pickedSlot = slots.find((s) => s.time === selectedTime);
  const availableCount = slots.filter((s) => s.available).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !selectedService) {
      onShowToast(t.validationSlot, 'error');
      return;
    }
    if (name.trim().length < 2) {
      onShowToast(t.validationName, 'error');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email.trim())) {
      onShowToast(t.validationEmail, 'error');
      return;
    }
    if (phone.trim().length < 7) {
      onShowToast(t.validationPhone, 'error');
      return;
    }
    if (!rodoAccepted) {
      onShowToast(
        lang === 'pl'
          ? 'Proszę zaakceptować Politykę prywatności (RODO)'
          : lang === 'en'
            ? 'Please accept the Privacy Policy (GDPR / RODO)'
            : 'Будь ласка, погодьтеся з Політикою конфіденційності (RODO)',
        'error'
      );
      return;
    }

    setSubmitting(true);
    try {
      let created: BookingRecord;
      if (apiConnected) {
        created = await atelierApi.createBooking({
          serviceId: selectedService.id,
          date: selectedDate,
          time: selectedTime,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          notes: notes.trim() || undefined,
        });
      } else {
        const endTime = formatHm(parseHm(selectedTime) + selectedService.durationMin);
        created = {
          id: `${Date.now()}`,
          code: `AP-${Math.floor(1000 + Math.random() * 9000)}`,
          serviceId: selectedService.id,
          serviceTitle: selectedService.title,
          date: selectedDate,
          time: selectedTime,
          endTime,
          durationMin: selectedService.durationMin,
          totalPricePln: selectedService.pricePln,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          notes: notes.trim() || undefined,
          status: 'Confirmed',
          createdAt: new Date().toISOString(),
        };
      }

      onBookingCreated(created);
      setConfirmedBooking(created);
      setSelectedTime(null);
      setName('');
      setEmail('');
      setPhone('');
      setNotes('');
      setRodoAccepted(false);
      onShowToast(t.createdToast, 'success');
    } catch (err) {
      if (err instanceof ApiConflictError) {
        onShowToast(err.message, 'error');
        setSelectedTime(null);
      } else {
        onShowToast(err instanceof Error ? err.message : t.bookingError, 'error');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const confirmedService = confirmedBooking
    ? services.find((s) => s.id === confirmedBooking.serviceId)
    : null;

  return (
    <section id="booking" className="section-pad booking-section">
      <div className="container">
        <div className="booking-head">
          <div>
            <div className="section-eyebrow">{t.sectionLabel}</div>
            <h2 className="section-title">{t.title}</h2>
            <p className="section-subtitle">{t.subtitle}</p>
          </div>
          <div className="booking-hours-note">
            <Clock size={14} strokeWidth={1.6} />
            <span>
              {t.hoursPrefix} 08:00 — 20:00 · {selectedService?.durationMin ?? 90}{' '}
              {tServices.min}
              {apiConnected ? ` · ${t.liveLabel}` : ''}
            </span>
          </div>
        </div>

        {confirmedBooking ? (
          <div className="booking-confirmation animate-fade-up">
            <div className="booking-confirmation__crest">
              <CheckCircle2 size={28} strokeWidth={1.5} />
            </div>
            <h3 className="booking-confirmation__title">{t.successTitle}</h3>
            <p className="booking-confirmation__sub">{t.successSubtitle}</p>

            <div className="invitation-card">
              <div className="invitation-card__top">
                <span className="invitation-card__brand">{t.inviteBrand}</span>
                <span className="invitation-card__code">
                  {t.bookingCode}: <strong>{confirmedBooking.code}</strong>
                </span>
              </div>

              <div className="invitation-card__grid">
                <div>
                  <span className="inv-label">{t.summaryService}</span>
                  <span className="inv-value">
                    {confirmedBooking.serviceTitle?.[lang] ?? confirmedService?.title[lang]}
                  </span>
                </div>
                <div>
                  <span className="inv-label">{t.summaryDate}</span>
                  <span className="inv-value">{confirmedBooking.date}</span>
                </div>
                <div>
                  <span className="inv-label">{t.summaryTime}</span>
                  <span className="inv-value">
                    {confirmedBooking.time}–{confirmedBooking.endTime}
                  </span>
                </div>
                <div>
                  <span className="inv-label">{t.summaryTotal}</span>
                  <span className="inv-value accent">
                    {confirmedBooking.totalPricePln ?? confirmedService?.pricePln} zł
                  </span>
                </div>
              </div>

              <div className="invitation-card__address">
                <MapPin size={14} strokeWidth={1.6} />
                <span>{t.studioAddress}</span>
              </div>
            </div>

            <div className="confirmation-actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() =>
                  downloadIcsInvitation(
                    confirmedBooking,
                    confirmedBooking.serviceTitle?.[lang] ?? confirmedService?.title[lang] ?? 'Makeup'
                  )
                }
              >
                <CalendarPlus size={15} strokeWidth={1.6} />
                <span>{t.addToCalendar}</span>
              </button>

              <button
                type="button"
                className="btn-primary"
                onClick={() => setConfirmedBooking(null)}
              >
                <span>{t.bookAnother}</span>
              </button>
            </div>

            {(() => {
              const tContact = translations[lang].contact;
              const confirmedTitle =
                confirmedBooking.serviceTitle?.[lang] ?? confirmedService?.title[lang] ?? 'Makeup';
              const msg = buildBookingMessage(lang, confirmedBooking, confirmedTitle);
              const handleIg = async (e: React.MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault();
                const copied = await copyToClipboardSafe(msg);
                onShowToast(
                  copied ? tContact.instagramCopiedToast : tContact.instagramCopyFallbackToast,
                  'success'
                );
                window.open(INSTAGRAM_DM_URL, '_blank', 'noopener,noreferrer');
              };
              return (
                <div className="confirmation-messenger-box">
                  <span className="confirmation-messenger-box__label">
                    {tContact.notifyArtistLabel}
                  </span>
                  <div className="confirmation-messenger-box__links">
                    <a
                      href={INSTAGRAM_DM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-messenger"
                      onClick={handleIg}
                    >
                      <Instagram size={14} strokeWidth={1.6} />
                      <span>{tContact.sendToInstagram}</span>
                    </a>
                    <a
                      href={getWhatsAppUrl(msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-messenger"
                    >
                      <MessageCircle size={14} strokeWidth={1.6} />
                      <span>{tContact.sendToWhatsapp}</span>
                    </a>
                    <a
                      href={getTelegramUrl(msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-messenger"
                    >
                      <Send size={14} strokeWidth={1.6} />
                      <span>{tContact.sendToTelegram}</span>
                    </a>
                  </div>
                </div>
              );
            })()}
          </div>
        ) : (
          <form className="booking-grid" onSubmit={handleSubmit} noValidate>
            <div className="booking-main">
              <div className="booking-panel">
                <h3 className="booking-step-title">{t.stepService}</h3>
                <div className="booking-services-chips">
                  {services.map((srv) => {
                    const active = srv.id === selectedServiceId;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        className={`booking-srv-item ${active ? 'is-active' : ''}`}
                        onClick={() => {
                          onSelectService(srv.id);
                          setSelectedTime(null);
                        }}
                      >
                        <span className="booking-srv-item__name">{srv.title[lang]}</span>
                        <span className="booking-srv-item__meta">
                          {srv.durationMin} {tServices.min} · {srv.pricePln} zł
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="booking-panel">
                <h3 className="booking-step-title">{t.stepDateTime}</h3>

                <div className="editorial-calendar">
                  <div className="editorial-calendar__header">
                    <button
                      type="button"
                      className="cal-nav-btn"
                      onClick={handlePrevMonth}
                      disabled={!canGoPrevMonth}
                      aria-label={t.prevMonth}
                    >
                      <ChevronLeft size={16} strokeWidth={1.6} />
                    </button>
                    <span className="editorial-calendar__month">
                      {months[viewMonth]} {viewYear}
                    </span>
                    <button
                      type="button"
                      className="cal-nav-btn"
                      onClick={handleNextMonth}
                      aria-label={t.nextMonth}
                    >
                      <ChevronRight size={16} strokeWidth={1.6} />
                    </button>
                  </div>

                  <div className="editorial-calendar__weekdays">
                    {weekdays.map((wd) => (
                      <span key={wd}>{wd}</span>
                    ))}
                  </div>

                  <div className="editorial-calendar__days">
                    {calendarCells.map((cell, idx) => {
                      if (!cell.day || !cell.iso) {
                        return <span key={`empty-${idx}`} className="cal-day is-empty" />;
                      }
                      const isSelected = cell.iso === selectedDate;
                      const isFull = !cell.isPast && cell.status === 'full';
                      const isFew = !cell.isPast && cell.status === 'few';
                      const isAvail = !cell.isPast && cell.status === 'available';

                      return (
                        <button
                          key={cell.iso}
                          type="button"
                          disabled={cell.isPast || isFull}
                          className={`cal-day ${isSelected ? 'is-selected' : ''} ${
                            cell.isPast ? 'is-past' : ''
                          } ${isFull ? 'is-full' : ''} ${isFew ? 'is-few' : ''} ${
                            isAvail ? 'is-avail' : ''
                          }`}
                          onClick={() => {
                            setSelectedDate(cell.iso!);
                            setSelectedTime(null);
                          }}
                        >
                          <span>{cell.day}</span>
                          {!cell.isPast && <i className="cal-dot" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="editorial-calendar__legend">
                    <span>
                      <i className="legend-dot avail" />
                      {t.legendAvailable}
                    </span>
                    <span>
                      <i className="legend-dot few" />
                      {t.legendFew}
                    </span>
                    <span>
                      <i className="legend-dot full" />
                      {t.legendFull}
                    </span>
                  </div>
                </div>

                <div className="slots-wrap">
                  <div className="slots-label">
                    <Clock size={13} strokeWidth={1.6} />
                    <span>
                      {t.availableSlots} <strong>{selectedDate}</strong>
                      {loadingSlots ? ' ...' : ` (${availableCount})`}
                    </span>
                  </div>

                  {!loadingSlots && availableCount === 0 ? (
                    <p className="slots-empty">{t.noSlots}</p>
                  ) : (
                    <div className="slots-grid slots-grid--detailed">
                      {slots.map((slot) => {
                        const isPicked = selectedTime === slot.time;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!slot.available}
                            title={`${slot.time}–${slot.endTime}`}
                            className={`time-slot-cell ${isPicked ? 'is-active' : ''} ${
                              !slot.available ? 'is-disabled' : ''
                            }`}
                            onClick={() => setSelectedTime(slot.time)}
                          >
                            <span className="slot-start">{slot.time}</span>
                            <span className="slot-end">–{slot.endTime}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="booking-sidebar">
              <div className="booking-panel booking-summary-panel">
                <h3 className="booking-step-title">{t.stepDetails}</h3>

                <div className="booking-fields">
                  <input
                    type="text"
                    placeholder={t.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    placeholder={t.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <input
                    type="tel"
                    placeholder={t.phonePlaceholder}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                  <textarea
                    placeholder={t.notesPlaceholder}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="booking-summary-box">
                  <div className="booking-summary-box__title">
                    <Calendar size={14} strokeWidth={1.6} />
                    <span>{t.summaryTitle}</span>
                  </div>

                  <div className="summary-row">
                    <span>{t.summaryService}</span>
                    <strong>{selectedService?.title[lang]}</strong>
                  </div>
                  <div className="summary-row">
                    <span>{t.summaryDate}</span>
                    <strong>{selectedDate || t.notSelected}</strong>
                  </div>
                  <div className="summary-row">
                    <span>{t.summaryTime}</span>
                    <strong>
                      {pickedSlot
                        ? `${pickedSlot.time}–${pickedSlot.endTime}`
                        : selectedTime || t.notSelected}
                    </strong>
                  </div>
                  <div className="summary-row">
                    <span>{t.summaryDuration}</span>
                    <strong>
                      {selectedService?.durationMin} {tServices.min}
                    </strong>
                  </div>
                  <div className="summary-row summary-row--total">
                    <span>{t.summaryTotal}</span>
                    <strong>{selectedService?.pricePln} zł</strong>
                  </div>
                </div>

                <label className="booking-rodo">
                  <input
                    type="checkbox"
                    checked={rodoAccepted}
                    onChange={(e) => setRodoAccepted(e.target.checked)}
                    required
                  />
                  <span>
                    {lang === 'pl' ? (
                      <>
                        Akceptuję{' '}
                        <button type="button" className="booking-rodo__link" onClick={onOpenPrivacy}>
                          Politykę prywatności (RODO)
                        </button>{' '}
                        i wyrażam zgodę na przetwarzanie danych w celu realizacji rezerwacji.
                      </>
                    ) : lang === 'en' ? (
                      <>
                        I accept the{' '}
                        <button type="button" className="booking-rodo__link" onClick={onOpenPrivacy}>
                          Privacy Policy (GDPR / RODO)
                        </button>{' '}
                        and consent to data processing to fulfill my booking.
                      </>
                    ) : (
                      <>
                        Погоджуюся з{' '}
                        <button type="button" className="booking-rodo__link" onClick={onOpenPrivacy}>
                          Політикою конфіденційності (RODO)
                        </button>{' '}
                        та даю згоду на обробку даних для виконання запису.
                      </>
                    )}
                  </span>
                </label>

                <button
                  type="submit"
                  className="btn-primary booking-submit-btn"
                  disabled={submitting}
                >
                  <span>{submitting ? '...' : t.submitBtn}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
