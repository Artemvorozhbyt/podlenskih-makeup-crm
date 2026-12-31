import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Clock, MapPin } from 'lucide-react';
import { Language, ServiceItem } from '../types';
import { SERVICE_PREVIEW_IMAGES } from '../data/atelierData';
import { translations } from '../data/i18n';
import './Services.css';

interface ServicesProps {
  lang: Language;
  services: ServiceItem[];
  selectedServiceId: number;
  onSelectService: (id: number) => void;
}

export const Services: React.FC<ServicesProps> = ({
  lang,
  services,
  selectedServiceId,
  onSelectService,
}) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const t = translations[lang].services;

  const activePreviewId = hoveredId ?? selectedServiceId;
  const activePreviewService = useMemo(
    () => services.find((s) => s.id === activePreviewId) ?? services[0],
    [services, activePreviewId]
  );

  const handleChoose = (id: number) => {
    onSelectService(id);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="section-pad services-section">
      <div className="container">
        <div className="services-header reveal">
          <div>
            <div className="section-eyebrow">{t.sectionLabel}</div>
            <h2 className="section-title">{t.title}</h2>
          </div>
          <p className="section-subtitle services-header__sub">{t.subtitle}</p>
        </div>

        <div className="services-layout">
          {/* Interactive Hairline Editorial Menu */}
          <div className="services-list" onMouseLeave={() => setHoveredId(null)}>
            {services.map((service, index) => {
              const isSelected = service.id === selectedServiceId;
              const isHovered = service.id === hoveredId;
              const isMobile = service.id === 7;
              const num = String(index + 1).padStart(2, '0');

              return (
                <article
                  key={service.id}
                  className={`service-row ${isSelected ? 'is-selected' : ''} ${
                    isHovered ? 'is-hovered' : ''
                  }`}
                  onMouseEnter={() => setHoveredId(service.id)}
                  onClick={() => handleChoose(service.id)}
                >
                  <div className="service-row__index">{num}</div>

                  <div className="service-row__body">
                    <div className="service-row__title-wrap">
                      <h3 className="service-row__title">{service.title[lang]}</h3>
                      {service.featured && (
                        <span className="service-row__badge">{t.featuredBadge}</span>
                      )}
                      {isMobile && (
                        <span className="service-row__badge is-outline">
                          <MapPin size={11} strokeWidth={1.6} />
                          {t.onLocationBadge}
                        </span>
                      )}
                    </div>

                    <p className="service-row__subtitle">{service.subtitle[lang]}</p>
                    <p className="service-row__desc">{service.description[lang]}</p>

                    <ul className="service-row__includes">
                      {service.includes[lang].map((item) => (
                        <li key={item}>
                          <Check size={12} strokeWidth={1.8} className="service-check" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-row__aside">
                    <div className="service-row__price">{service.pricePln} zł</div>
                    <div className="service-row__duration">
                      <Clock size={12} strokeWidth={1.6} />
                      <span>
                        {service.durationMin} {t.min}
                      </span>
                    </div>

                    <button
                      type="button"
                      className={`service-row__btn ${isSelected ? 'is-selected' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleChoose(service.id);
                      }}
                    >
                      <span>{isSelected ? t.selectedBtn : t.selectBtn}</span>
                      <ArrowRight size={13} strokeWidth={1.6} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Editorial Portrait Preview (Desktop) */}
          {activePreviewService && (
            <aside className="services-preview" aria-hidden="true">
              <div className="services-preview__frame">
                {services.map((srv) => {
                  const src = srv.previewImage ?? SERVICE_PREVIEW_IMAGES[srv.id] ?? SERVICE_PREVIEW_IMAGES[1];
                  return (
                    <img
                      key={srv.id}
                      src={src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`services-preview__img ${
                        srv.id === activePreviewService.id ? 'is-active' : ''
                      }`}
                    />
                  );
                })}
              </div>
              <div className="services-preview__caption">
                <span className="services-preview__kicker">{t.previewLabel}</span>
                <strong>{activePreviewService.title[lang]}</strong>
                <div className="services-preview__meta">
                  <span>{activePreviewService.pricePln} zł</span>
                  <span>·</span>
                  <span>
                    {activePreviewService.durationMin} {t.min}
                  </span>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
};
