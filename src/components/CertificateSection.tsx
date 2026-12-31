import React, { useEffect, useState } from 'react';
import { Award, Expand, X } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/i18n';
import './CertificateSection.css';

interface CertificateSectionProps {
  lang: Language;
}

export const CertificateSection: React.FC<CertificateSectionProps> = ({ lang }) => {
  const [variant, setVariant] = useState<'color' | 'bw'>('color');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const t = translations[lang].certificate;

  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen]);

  const activeSrc =
    variant === 'color' ? '/images/certificate-color.webp' : '/images/certificate-bw.webp';
  const activeAlt = variant === 'color' ? t.altColor : t.altBw;

  return (
    <section className="cert-section" aria-label={t.sectionLabel}>
      <div className="container cert-layout">
        <div className="cert-media reveal-mask">
          <button
            type="button"
            className="cert-frame"
            onClick={() => setLightboxOpen(true)}
            aria-label={t.viewBtn}
          >
            <img
              src="/images/certificate-color.webp"
              alt={t.altColor}
              loading="lazy"
              decoding="async"
              className={`cert-img ${variant === 'color' ? 'is-active' : ''}`}
            />
            <img
              src="/images/certificate-bw.webp"
              alt={t.altBw}
              loading="lazy"
              decoding="async"
              className={`cert-img ${variant === 'bw' ? 'is-active' : ''}`}
            />
            <span className="cert-zoom-badge">
              <Expand size={13} strokeWidth={1.6} />
              <span>{t.hoverHint}</span>
            </span>
          </button>

          <div className="cert-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={variant === 'color'}
              className={`cert-tab ${variant === 'color' ? 'is-active' : ''}`}
              onClick={() => setVariant('color')}
            >
              {t.colorTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={variant === 'bw'}
              className={`cert-tab ${variant === 'bw' ? 'is-active' : ''}`}
              onClick={() => setVariant('bw')}
            >
              {t.bwTab}
            </button>
          </div>
        </div>

        <div className="cert-info reveal">
          <div className="section-eyebrow">{t.sectionLabel}</div>
          <h2 className="cert-title">{t.title}</h2>
          <p className="cert-subtitle">{t.subtitle}</p>

          <div className="cert-card">
            <div className="cert-card__head">
              <Award size={18} strokeWidth={1.5} />
              <strong>{t.courseTitle}</strong>
            </div>
            <dl className="cert-meta">
              <div>
                <dt>{t.labelAwarded}</dt>
                <dd>Anna Podlenskih</dd>
              </div>
              <div>
                <dt>{t.labelAuthor}</dt>
                <dd>Kots Anastasiia</dd>
              </div>
              <div>
                <dt>{t.labelDate}</dt>
                <dd>10.04.2026</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            className="btn-outline cert-cta"
            onClick={() => setLightboxOpen(true)}
          >
            <Expand size={14} strokeWidth={1.6} />
            <span>{t.viewBtn}</span>
          </button>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="cert-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="cert-lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cert-lightbox__close"
              onClick={() => setLightboxOpen(false)}
              aria-label={t.closeAria}
            >
              <X size={18} strokeWidth={1.6} />
            </button>
            <img src={activeSrc} alt={activeAlt} className="cert-lightbox__img" />
            <div className="cert-lightbox__bar">
              <span>{t.courseTitle} · 10.04.2026</span>
              <div className="cert-lightbox__switch">
                <button
                  type="button"
                  className={variant === 'color' ? 'is-active' : ''}
                  onClick={() => setVariant('color')}
                >
                  {t.colorTab}
                </button>
                <button
                  type="button"
                  className={variant === 'bw' ? 'is-active' : ''}
                  onClick={() => setVariant('bw')}
                >
                  {t.bwTab}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
