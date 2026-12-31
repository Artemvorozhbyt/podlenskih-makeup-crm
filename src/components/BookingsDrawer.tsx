import React from 'react';
import { Calendar, Clock, Trash2, X } from 'lucide-react';
import { BookingRecord, Language, ServiceItem } from '../types';
import { translations } from '../data/i18n';
import './BookingsDrawer.css';

interface BookingsDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  services: ServiceItem[];
  bookings: BookingRecord[];
  onCancelBooking: (booking: BookingRecord) => void;
}

export const BookingsDrawer: React.FC<BookingsDrawerProps> = ({
  open,
  onClose,
  lang,
  services,
  bookings,
  onCancelBooking,
}) => {
  const t = translations[lang].booking;

  return (
    <div className={`visits-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="visits-drawer__backdrop" onClick={onClose} />
      <aside className="visits-drawer__panel">
        <div className="visits-drawer__head">
          <div>
            <span className="section-eyebrow">PODLENSKIH</span>
            <h3>{t.myBookingsTitle}</h3>
          </div>
          <button
            type="button"
            className="icon-frame-btn"
            onClick={onClose}
            aria-label={t.closeDrawerAria}
          >
            <X size={17} strokeWidth={1.6} />
          </button>
        </div>

        <div className="visits-drawer__body">
          {bookings.length === 0 ? (
            <div className="visits-empty">{t.myBookingsEmpty}</div>
          ) : (
            bookings.map((b) => {
              const service = services.find((s) => s.id === b.serviceId);
              const price = b.totalPricePln ?? service?.pricePln;
              const title = b.serviceTitle?.[lang] ?? service?.title[lang];
              return (
                <div key={b.id} className="visit-item">
                  <div className="visit-item__top">
                    <span className="visit-item__code">{b.code}</span>
                    <span className="visit-item__price">{price} zł</span>
                  </div>
                  <h4 className="visit-item__title">{title}</h4>
                  <div className="visit-item__meta">
                    <span>
                      <Calendar size={13} strokeWidth={1.6} /> {b.date}
                    </span>
                    <span>
                      <Clock size={13} strokeWidth={1.6} /> {b.time}
                      {b.endTime ? `–${b.endTime}` : ''}
                    </span>
                  </div>
                  <div className="visit-item__client">
                    {b.name} · {b.phone}
                  </div>
                  <button
                    type="button"
                    className="visit-item__cancel"
                    onClick={() => onCancelBooking(b)}
                  >
                    <Trash2 size={13} strokeWidth={1.6} />
                    <span>{t.cancelBooking}</span>
                  </button>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};
